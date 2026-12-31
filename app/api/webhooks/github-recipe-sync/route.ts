import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { scheduleRecipeGitHubSync } from "@/lib/schedule-recipe-github-sync";
import { verifyRecipeGitHubSourceOnMain, RecipeGitHubPublishConflict } from "@/lib/recipe-github-publisher.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function validSignature(body: string, signature: string | null, secret: string) {
  if (!signature?.startsWith("sha256=")) return false;
  const expected = Buffer.from("sha256=" + createHmac("sha256", secret).update(body).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function POST(request: NextRequest) {
  const secret = process.env.RECIPE_GITHUB_SYNC_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });
  const rawBody = await request.text();
  if (!validSignature(rawBody, request.headers.get("x-hub-signature-256"), secret)) return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  if (request.headers.get("x-github-event") !== "pull_request") return NextResponse.json({ received: true, ignored: true });
  let payload: { repository?: { full_name?: string }; action?: string; pull_request?: { number?: number; merged?: boolean; merge_commit_sha?: string | null; base?: { ref?: string; repo?: { full_name?: string } }; head?: { ref?: string; repo?: { full_name?: string } | null } } };
  try { payload = JSON.parse(rawBody); } catch { return NextResponse.json({ error: "Invalid webhook JSON." }, { status: 400 }); }
  const repository = process.env.RECIPE_GITHUB_SYNC_REPOSITORY;
  if (!repository) return NextResponse.json({ error: "Webhook source repository is not configured." }, { status: 503 });
  if (payload.repository?.full_name !== repository ||
      payload.pull_request?.base?.repo?.full_name !== repository ||
      payload.pull_request?.head?.repo?.full_name !== repository) {
    return NextResponse.json({ error: "Webhook repository does not match the configured source repository." }, { status: 403 });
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
      where: { pullRequestNumber, status: "PR_OPEN" },
      data: { status: "CONFLICT", lastError: "The draft pull request was closed without merging." },
    });
    await scheduleRecipeGitHubSync({ useBearerSecret: true });
    return NextResponse.json({ received: true, matched: events.length, merged: false });
  }
  const token = process.env.RECIPE_GITHUB_SYNC_TOKEN;
  if (!token) return NextResponse.json({ error: "GitHub verification token is not configured." }, { status: 503 });
  let verified = 0;
  for (const event of events) {
    try {
      const payloadData = event.payload as { recipe?: Record<string, unknown> };
      if (!payloadData.recipe) throw new RecipeGitHubPublishConflict("Outbox event has no immutable recipe snapshot.");
      const result = await verifyRecipeGitHubSourceOnMain({ token, repository, snapshot: payloadData.recipe });
      if (event.recipeId !== null) {
        const linked = await prisma.recipe.updateMany({
          where: { id: event.recipeId, githubId: payloadData.recipe.githubId as number },
          data: { githubSourceCreated: true },
        });
        if (linked.count !== 1) throw new RecipeGitHubPublishConflict("The database source identity changed before merge verification completed.");
      }
      await prisma.recipeGitHubSyncEvent.update({
        where: { id: event.id },
        data: { status: "MERGED", publishedCommitSha: payload.pull_request?.merge_commit_sha || result.mainSha, lastError: null },
      });
      verified += 1;
    } catch (error) {
      await prisma.recipeGitHubSyncEvent.update({
        where: { id: event.id },
        data: { status: "CONFLICT", lastError: (error instanceof Error ? error.message : "Merged source verification failed.").slice(0, 1000) },
      });
    }
  }
  await scheduleRecipeGitHubSync({ useBearerSecret: true });
  return NextResponse.json({ received: true, matched: events.length, verified });
}
