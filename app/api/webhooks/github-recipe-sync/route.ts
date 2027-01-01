import { NextRequest, NextResponse } from "next/server";
import { isValidRecipeGitHubWebhookSignature, matchesRecipeGitHubPullRequest } from "@/lib/recipe-github-webhook.mjs";
import { prisma } from "@/lib/prisma";
import { scheduleRecipeGitHubSync } from "@/lib/schedule-recipe-github-sync";
import { verifyRecipeGitHubSourceOnMain, RecipeGitHubPublishConflict } from "@/lib/recipe-github-publisher.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// GitHub pull_request webhook payloads are normally small. Bound memory use
// before buffering/parsing the raw body used for HMAC verification.
const MAX_WEBHOOK_BODY_BYTES = 1_000_000;

async function readWebhookBody(request: NextRequest): Promise<string | null> {
  const declaredLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_WEBHOOK_BODY_BYTES) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let totalBytes = 0;
  let body = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_WEBHOOK_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return body + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: NextRequest) {
  const secret = process.env.RECIPE_GITHUB_SYNC_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const rawBody = await readWebhookBody(request);
  if (rawBody === null) return NextResponse.json({ error: "Webhook payload exceeds the 1 MB limit." }, { status: 413, headers: { "Cache-Control": "no-store" } });
  if (!isValidRecipeGitHubWebhookSignature(rawBody, request.headers.get("x-hub-signature-256"), secret)) return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  if (request.headers.get("x-github-event") !== "pull_request") return NextResponse.json({ received: true, ignored: true });
  let payload: { repository?: { full_name?: string }; action?: string; pull_request?: { number?: number; merged?: boolean; merge_commit_sha?: string | null; base?: { ref?: string; repo?: { full_name?: string } }; head?: { ref?: string; repo?: { full_name?: string } | null } } };
  try { payload = JSON.parse(rawBody); } catch { return NextResponse.json({ error: "Invalid webhook JSON." }, { status: 400 }); }
  const repository = process.env.RECIPE_GITHUB_SYNC_REPOSITORY;
  if (!repository) return NextResponse.json({ error: "Webhook source repository is not configured." }, { status: 503 });
  if (!matchesRecipeGitHubPullRequest(payload, repository)) {
    return NextResponse.json({ error: "Webhook repository or publishing branch does not match the configured source repository." }, { status: 403 });
  }
  if (payload.action !== "closed" || !Number.isSafeInteger(payload.pull_request?.number)) return NextResponse.json({ received: true, ignored: true });
  if (payload.pull_request?.base?.ref !== "main") return NextResponse.json({ received: true, ignored: true });
  const pullRequestNumber = payload.pull_request!.number!;
  const events = await prisma.recipeGitHubSyncEvent.findMany({
    where: { pullRequestNumber, status: "PR_OPEN", branchName: payload.pull_request?.head?.ref },
  });
  if (!events.length) return NextResponse.json({ received: true, matched: 0 });
  if (!payload.pull_request?.merged) {
    await prisma.recipeGitHubSyncEvent.updateMany({
      where: { pullRequestNumber, branchName: payload.pull_request?.head?.ref, status: "PR_OPEN" },
      data: { status: "CONFLICT", lastError: "The draft pull request was closed without merging." },
    });
    await scheduleRecipeGitHubSync({ useBearerSecret: true });
    return NextResponse.json({ received: true, matched: events.length, merged: false });
  }
  const token = process.env.RECIPE_GITHUB_SYNC_TOKEN;
  if (!token) return NextResponse.json({ error: "GitHub verification token is not configured." }, { status: 503 });
  let verified = 0;
  let retryableFailures = 0;
  for (const event of events) {
    try {
      const payloadData = event.payload as { recipe?: Record<string, unknown> };
      if (!payloadData.recipe) throw new RecipeGitHubPublishConflict("Outbox event has no immutable recipe snapshot.");
      const result = await verifyRecipeGitHubSourceOnMain({ token, repository, snapshot: payloadData.recipe });
      await prisma.$transaction(async (tx) => {
        if (event.recipeId !== null) {
          const linked = await tx.recipe.updateMany({
            where: { id: event.recipeId, githubId: payloadData.recipe!.githubId as number },
            data: { githubSourceCreated: true },
          });
          if (linked.count !== 1) throw new RecipeGitHubPublishConflict("The database source identity changed before merge verification completed.");
        }
        const completed = await tx.recipeGitHubSyncEvent.updateMany({
          where: { id: event.id, pullRequestNumber, branchName: payload.pull_request?.head?.ref, status: "PR_OPEN" },
          data: { status: "MERGED", publishedCommitSha: payload.pull_request?.merge_commit_sha || result.mainSha, lastError: null },
        });
        if (completed.count !== 1) throw new RecipeGitHubPublishConflict("The sync event changed state before merge verification completed.");
      });
      verified += 1;
    } catch (error) {
      const message = (error instanceof Error ? error.message : "Merged source verification failed.").slice(0, 1000);
      if (error instanceof RecipeGitHubPublishConflict) {
        // A source mismatch is deterministic and requires human review.
        await prisma.recipeGitHubSyncEvent.updateMany({
          where: { id: event.id, pullRequestNumber, branchName: payload.pull_request?.head?.ref, status: "PR_OPEN" },
          data: { status: "CONFLICT", lastError: message },
        });
      } else {
        // GitHub/API/database transport failures are retryable. Keep PR_OPEN so
        // this merged event continues to block later saves, and return a
        // non-2xx response so GitHub can redeliver the webhook.
        retryableFailures += 1;
        await prisma.recipeGitHubSyncEvent.updateMany({
          where: { id: event.id, pullRequestNumber, branchName: payload.pull_request?.head?.ref, status: "PR_OPEN" },
          data: { lastError: message },
        });
      }
    }
  }
  await scheduleRecipeGitHubSync({ useBearerSecret: true });
  if (retryableFailures > 0) {
    return NextResponse.json(
      { error: "Merged recipe source verification encountered a retryable failure.", received: true, matched: events.length, verified, retryableFailures },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
  return NextResponse.json({ received: true, matched: events.length, verified });
}
