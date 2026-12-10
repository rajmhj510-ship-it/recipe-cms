import { createHmac } from "node:crypto";
import { prisma } from "@/lib/prisma";

type RateLimitScope = "admin-login" | "subscribe";

type RateLimitOptions = {
  scope: RateLimitScope;
  maxAttempts: number;
  windowMs: number;
};

type RateLimitResult = {
  limited: boolean;
  retryAfterSeconds: number;
};

let requestsSinceCleanup = 0;

function getClientAddress(request: Request): string {
  // Vercel supplies x-real-ip from its trusted edge. Do not trust
  // x-forwarded-for here because clients can forge that header.
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function getBucketKey(scope: RateLimitScope, address: string): string {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret) {
    throw new Error("Rate limiting requires ADMIN_SESSION_SECRET");
  }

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
      // Cleanup is best-effort; it must not weaken the rate-limit decision.
    }
  }

  return {
    limited: bucket.count > options.maxAttempts,
    retryAfterSeconds: Math.max(
      1,
      Math.ceil((bucket.resetAt.getTime() - now) / 1000),
    ),
  };
}

export async function clearRateLimit(
  request: Request,
  scope: RateLimitScope,
): Promise<void> {
  const bucketKey = getBucketKey(scope, getClientAddress(request));

  await prisma.$executeRaw`
    DELETE FROM "RateLimitBucket"
    WHERE "bucketKey" = ${bucketKey}
  `;
}
