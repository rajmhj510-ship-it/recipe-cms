ALTER TABLE "Recipe" ADD COLUMN "githubSourceCreated" BOOLEAN NOT NULL DEFAULT false;
UPDATE "Recipe" SET "githubSourceCreated" = true WHERE "githubId" IS NOT NULL;

CREATE TYPE "RecipeGitHubSyncOperation" AS ENUM ('UPSERT', 'DELETE');
CREATE TYPE "RecipeGitHubSyncStatus" AS ENUM ('PENDING', 'PROCESSING', 'PR_OPEN', 'MERGED', 'FAILED', 'CONFLICT', 'CANCELLED');

CREATE TABLE "RecipeGitHubIdSequence" (
  "id" INTEGER NOT NULL,
  "nextValue" INTEGER NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "RecipeGitHubIdSequence_pkey" PRIMARY KEY ("id")
);

-- Read-only scan of 15 cuisine indexes found 365 unique recipe IDs, max 3006.
INSERT INTO "RecipeGitHubIdSequence" ("id", "nextValue", "updatedAt")
VALUES (1, 3007, CURRENT_TIMESTAMP);

CREATE TABLE "RecipeGitHubSyncEvent" (
  "id" TEXT NOT NULL,
  "recipeId" INTEGER,
  "operation" "RecipeGitHubSyncOperation" NOT NULL,
  "status" "RecipeGitHubSyncStatus" NOT NULL DEFAULT 'PENDING',
  "payload" JSONB NOT NULL,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "availableAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lockedAt" TIMESTAMP(3),
  "lockedBy" TEXT,
  "branchName" TEXT,
  "pullRequestNumber" INTEGER,
  "pullRequestUrl" TEXT,
  "publishedCommitSha" TEXT,
  "lastError" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "RecipeGitHubSyncEvent_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "RecipeGitHubSyncEvent_status_availableAt_idx" ON "RecipeGitHubSyncEvent"("status", "availableAt");
CREATE INDEX "RecipeGitHubSyncEvent_recipeId_createdAt_idx" ON "RecipeGitHubSyncEvent"("recipeId", "createdAt");
CREATE INDEX "RecipeGitHubSyncEvent_lockedAt_idx" ON "RecipeGitHubSyncEvent"("lockedAt");
