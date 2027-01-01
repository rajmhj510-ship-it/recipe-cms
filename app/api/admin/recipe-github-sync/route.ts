import { randomUUID, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { allocateNextRecipeGitHubId } from "@/lib/recipe-github-id-allocator.mjs";
import { createRecipeGitHubPullRequest, RecipeGitHubPublishConflict } from "@/lib/recipe-github-publisher.mjs";
import { scheduleRecipeGitHubSync } from "@/lib/schedule-recipe-github-sync";
import { isRecipeGitHubSyncEnabled } from "@/lib/recipe-github-sync-feature-gate.mjs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

type ClaimedEvent = {
  id: string;
  recipeId: number | null;
  operation: "UPSERT" | "DELETE";
  payload: { version?: number; isNew?: boolean; recipe?: Record<string, unknown> };
  attempts: number;
  createdAt: Date;
  claimError?: string;
  isNew?: boolean;
};

async function authorized(request: NextRequest) {
  const secret = process.env.RECIPE_GITHUB_SYNC_SECRET;
  const supplied = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") || "";
  const suppliedBytes = Buffer.from(supplied);
  const secretBytes = Buffer.from(secret || "");
  if (secret && suppliedBytes.length > 0 && suppliedBytes.length === secretBytes.length && timingSafeEqual(suppliedBytes, secretBytes)) return true;
  const cookieStore = await cookies();
  return verifyAdminSession(cookieStore.get(COOKIE_NAME)?.value);
}

async function claimNextEvent(workerId: string) {
  return prisma.$transaction(async (tx) => {
    const events = await tx.$queryRaw<ClaimedEvent[]>`
      WITH candidate AS (
        SELECT event."id"
        FROM "RecipeGitHubSyncEvent" AS event
        WHERE (
            ("status" IN ('PENDING'::"RecipeGitHubSyncStatus", 'FAILED'::"RecipeGitHubSyncStatus") AND "attempts" < 5)
            OR ("status" = 'PROCESSING'::"RecipeGitHubSyncStatus" AND "lockedAt" < NOW() - INTERVAL '15 minutes')
          )
          AND NOT EXISTS (
            SELECT 1 FROM "RecipeGitHubSyncEvent" AS prior
            WHERE prior."recipeId" = event."recipeId"
              AND prior."id" <> event."id"
              AND (
                prior."createdAt" < event."createdAt"
                OR (prior."createdAt" = event."createdAt" AND prior."id" < event."id")
              )
              AND (
                prior."status" IN ('PROCESSING'::"RecipeGitHubSyncStatus", 'PR_OPEN'::"RecipeGitHubSyncStatus", 'CONFLICT'::"RecipeGitHubSyncStatus")
                OR (
                  prior."attempts" < 5
                  AND prior."status" IN ('PENDING'::"RecipeGitHubSyncStatus", 'FAILED'::"RecipeGitHubSyncStatus")
                )
              )
          )
          AND (
            ("status" IN ('PENDING'::"RecipeGitHubSyncStatus", 'FAILED'::"RecipeGitHubSyncStatus") AND "attempts" < 5 AND "availableAt" <= NOW())
            OR ("status" = 'PROCESSING'::"RecipeGitHubSyncStatus" AND "lockedAt" < NOW() - INTERVAL '15 minutes')
          )
        ORDER BY "createdAt" ASC, "id" ASC
        FOR UPDATE SKIP LOCKED
        LIMIT 1
      )
      UPDATE "RecipeGitHubSyncEvent" AS event
      SET "status" = 'PROCESSING'::"RecipeGitHubSyncStatus",
          "lockedAt" = NOW(), "lockedBy" = ${workerId},
          "attempts" = event."attempts" + 1, "updatedAt" = NOW()
      FROM candidate
      WHERE event."id" = candidate."id"
      RETURNING event."id", event."recipeId", event."operation", event."payload", event."attempts", event."createdAt"
    `;
    const event = events[0];
    if (!event) return null;
    if (event.operation !== "UPSERT") return { ...event, claimError: "Delete publishing is not enabled; manual review is required." };
    if (!event.recipeId || !event.payload || typeof event.payload !== "object" || !event.payload.recipe) return { ...event, claimError: "Outbox event does not contain a valid recipe snapshot." };
    const snapshot = { ...event.payload.recipe };
    const current = await tx.recipe.findUnique({ where: { id: event.recipeId }, select: { githubId: true, githubSourceCreated: true } });
    if (!current) return { ...event, claimError: "The recipe referenced by this outbox event no longer exists." };
    if (current.githubSourceCreated && current.githubId == null) return { ...event, claimError: "Recipe is marked as GitHub-published but has no source ID." };
    const isNew = event.payload.isNew === true && !current.githubSourceCreated;
    if (snapshot.githubId == null) {
      if (current.githubId == null && event.payload.isNew !== true) {
        return { ...event, claimError: "This existing database recipe has no GitHub source ID; manual source reconciliation is required before publishing." };
      }
      const githubId = current.githubId ?? await allocateNextRecipeGitHubId(tx);
      if (current.githubId == null) await tx.recipe.update({ where: { id: event.recipeId }, data: { githubId } });
      snapshot.githubId = githubId;
      const payload = { ...event.payload, recipe: snapshot };
      await tx.recipeGitHubSyncEvent.update({ where: { id: event.id }, data: { payload: payload as never } });
    } else if (current.githubId !== snapshot.githubId) {
      return { ...event, claimError: "The recipe GitHub source ID no longer matches the immutable sync snapshot." };
    }
    return { ...event, payload: { ...event.payload, recipe: snapshot }, isNew };
  });
}

export async function POST(request: NextRequest) {
  if (!(await authorized(request))) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: { "Cache-Control": "no-store" } });
  if (!isRecipeGitHubSyncEnabled()) return NextResponse.json({ error: "Recipe GitHub publishing is disabled." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  const token = process.env.RECIPE_GITHUB_SYNC_TOKEN;
  const repository = process.env.RECIPE_GITHUB_SYNC_REPOSITORY;
  if (!token || !repository) return NextResponse.json({ error: "Recipe GitHub publisher token and source repository must be explicitly configured." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  const workerId = randomUUID();
  let event: ClaimedEvent | null = null;
  try {
    event = await claimNextEvent(workerId);
    if (!event) return NextResponse.json({ processed: false, message: "No pending recipe sync events." }, { headers: { "Cache-Control": "no-store" } });
    if (event.claimError) throw new RecipeGitHubPublishConflict(event.claimError);
    if (!event.payload.recipe) throw new RecipeGitHubPublishConflict("Outbox event has no recipe snapshot.");
    const result = await createRecipeGitHubPullRequest({ token, repository, eventId: event.id, snapshot: event.payload.recipe, isNew: event.isNew === true });
    const completed = await prisma.recipeGitHubSyncEvent.updateMany({
      where: { id: event.id, lockedBy: workerId, status: "PROCESSING" },
      data: { status: "PR_OPEN", branchName: result.branchName, pullRequestNumber: result.pullRequestNumber, pullRequestUrl: result.pullRequestUrl, publishedCommitSha: result.publishedCommitSha, lockedAt: null, lockedBy: null, lastError: null },
    });
    if (completed.count !== 1) return NextResponse.json({ error: "Sync lease expired before the publisher could record its pull request." }, { status: 409, headers: { "Cache-Control": "no-store" } });
    // Continue draining events for other recipes. An open PR blocks only later
    // events for this recipe; it should not stall the rest of the outbox.
    await scheduleRecipeGitHubSync({ useBearerSecret: Boolean(process.env.RECIPE_GITHUB_SYNC_SECRET) });
    return NextResponse.json({ processed: true, eventId: event.id, status: "PR_OPEN", pullRequestUrl: result.pullRequestUrl }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    const conflict = error instanceof RecipeGitHubPublishConflict;
    if (event) {
      const message = error instanceof Error ? error.message.slice(0, 1000) : "Unknown publisher error.";
      const delayMs = Math.min(60_000 * 2 ** Math.max(0, event.attempts - 1), 60 * 60 * 1000);
      // Compare timestamps inside PostgreSQL. Prisma Date values have
      // millisecond precision, while createdAt is stored to microseconds;
      // a JS-side comparison can misclassify events created in the same ms.
      const released = await prisma.$queryRaw<{ id: string; status: string }[]>`
        UPDATE "RecipeGitHubSyncEvent" AS event
        SET "status" = CASE
              WHEN EXISTS (
                SELECT 1 FROM "RecipeGitHubSyncEvent" AS newer
                WHERE newer."recipeId" = event."recipeId"
                  AND newer."id" <> event."id"
                  AND newer."status" IN ('PENDING'::"RecipeGitHubSyncStatus", 'FAILED'::"RecipeGitHubSyncStatus")
                  AND (newer."createdAt" > event."createdAt" OR (newer."createdAt" = event."createdAt" AND newer."id" > event."id"))
              ) THEN 'CANCELLED'::"RecipeGitHubSyncStatus"
              WHEN ${conflict} OR event."attempts" >= 5 THEN 'CONFLICT'::"RecipeGitHubSyncStatus"
              ELSE 'FAILED'::"RecipeGitHubSyncStatus"
            END,
            "availableAt" = NOW() + (${delayMs} * INTERVAL '1 millisecond'),
            "lockedAt" = NULL,
            "lockedBy" = NULL,
            "lastError" = CASE
              WHEN EXISTS (
                SELECT 1 FROM "RecipeGitHubSyncEvent" AS newer
                WHERE newer."recipeId" = event."recipeId"
                  AND newer."id" <> event."id"
                  AND newer."status" IN ('PENDING'::"RecipeGitHubSyncStatus", 'FAILED'::"RecipeGitHubSyncStatus")
                  AND (newer."createdAt" > event."createdAt" OR (newer."createdAt" = event."createdAt" AND newer."id" > event."id"))
              ) THEN 'Superseded by a newer admin save after this event failed.'
              ELSE ${message}
            END
        WHERE event."id" = ${event.id}
          AND event."lockedBy" = ${workerId}
          AND event."status" = 'PROCESSING'::"RecipeGitHubSyncStatus"
        RETURNING event."id", event."status"
      `.catch(() => []);
      if (released.length > 0) {
        // A failed/conflicted event blocks only its own recipe. Trigger another
        // pass so unrelated recipes in the durable outbox can still progress.
        await scheduleRecipeGitHubSync({ useBearerSecret: Boolean(process.env.RECIPE_GITHUB_SYNC_SECRET) });
      }
    }
    return NextResponse.json({ error: error instanceof Error ? error.message : "Recipe publishing failed.", eventId: event?.id }, { status: conflict ? 409 : 500, headers: { "Cache-Control": "no-store" } });
  }
}
