import { createHmac } from "node:crypto";
import { prisma } from "@/lib/prisma";

type RateLimitOptions = {
  scope: "admin-login" | "subscribe";
  maxAttempts: number;
  windowMs: number;
};

type RateLimitResult = {
  limited: boolean;
  retryAfterSeconds: number;
};

let requestsSinceCleanup = 0;

function getClientAddress(request: Request): string {
  // Vercel sets x-real-ip at the trusted edge. The forwarded header is a
  // fallback for deployments whose trusted reverse proxy provides it.
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function getBucketKey(scope: RateLimitOptions["scope"], address: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("Rate limiting requires ADMIN_SESSION_SECRET");
  }

  // Domain-separate these hashes from other uses of the session secret.
  return createHmac("sha256", secret)
    .update("recipe-cms:rate-limit:v1:")
    .update(scope)
    .update(":")
    .update(address)
    .digest("hex");
}

export async function checkRateLimit(
  request: Request,
  options: RateLimitOptions,
): Promise<RateLimitResult> {
  const bucketKey = getBucketKey(options.scope, getClientAddress(request));
  const now = Date.now();
  const resetAt = new Date(now + options.windowMs);

  const rows = await prisma.$queryRaw<
    Array<{ count: number; resetAt: Date }>
  >`
    INSERT INTO "RateLimitBucket" ("bucketKey", "count", "resetAt", "updatedAt")
    VALUES (${bucketKey}, 1, ${resetAt}, NOW())
    ON CONFLICT ("bucketKey") DO UPDATE
    SET
      "count" = CASE
        WHEN "RateLimitBucket"."resetAt" <= NOW() THEN 1
        ELSE LEAST("RateLimitBucket"."count" + 1, 2147483647)
      END,
      "resetAt" = CASE
        WHEN "RateLimitBucket"."resetAt" <= NOW() THEN EXCLUDED."resetAt"
        ELSE "RateLimitBucket"."resetAt"
      END,
      "updatedAt" = NOW()
    RETURNING "count", "resetAt"
  `;

  const bucket = rows[0];

  if (!bucket) {
    throw new Error("Rate limit counter did not return a bucket");
  }

  requestsSinceCleanup += 1;

  // Bound cleanup work and run it infrequently. Expired rows are harmless if
  // cleanup fails; the next scheduled cleanup attempt can remove them.
  if (requestsSinceCleanup >= 100) {
    requestsSinceCleanup = 0;

    try {
      await prisma.$executeRaw`
        WITH expired AS (
          SELECT "bucketKey"
          FROM "RateLimitBucket"
          WHERE "resetAt" < NOW() - INTERVAL '1 day'
          ORDER BY "resetAt" ASC
          LIMIT 100
        )
        DELETE FROM "RateLimitBucket"
        WHERE "bucketKey" IN (SELECT "bucketKey" FROM expired)
      `;
    } catch {
      // Cleanup is best-effort and never weakens the rate-limit decision.
    }
  }

  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((bucket.resetAt.getTime() - now) / 1000),
  );

  return {
    limited: bucket.count > options.maxAttempts,
    retryAfterSeconds,
  };
}
