CREATE TABLE "RateLimitBucket" (
    "bucketKey" VARCHAR(64) NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,
    "resetAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RateLimitBucket_pkey" PRIMARY KEY ("bucketKey")
);

CREATE INDEX "RateLimitBucket_resetAt_idx"
ON "RateLimitBucket"("resetAt");
