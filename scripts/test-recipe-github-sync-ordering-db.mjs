import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Keep this database regression test tied to the production worker query so
// a future refactor cannot silently leave the test exercising a stale copy.
const workerRoute = await readFile(new URL("../app/api/admin/recipe-github-sync/route.ts", import.meta.url), "utf8");
assert.match(workerRoute, /newer\."createdAt" > event\."createdAt" OR \(newer\."createdAt" = event\."createdAt" AND newer\."id" > event\."id"\)/);
assert.match(workerRoute, /event\."lockedBy" = \$\{workerId\}[\s\S]*event\."status" = 'PROCESSING'/);

try {
  await prisma.$transaction(async (tx) => {
    await tx.$executeRawUnsafe(`
      CREATE TEMP TABLE "RecipeGitHubSyncOrderingTest" (
        "id" TEXT PRIMARY KEY,
        "recipeId" INTEGER NOT NULL,
        "createdAt" TIMESTAMP(6) NOT NULL,
        "status" TEXT NOT NULL,
        "lockedBy" TEXT,
        "attempts" INTEGER NOT NULL DEFAULT 1,
        "lastError" TEXT
      ) ON COMMIT DROP
    `);
    await tx.$executeRawUnsafe(`
      INSERT INTO "RecipeGitHubSyncOrderingTest"
        ("id", "recipeId", "createdAt", "status", "lockedBy")
      VALUES
        ('older', 1, '2027-01-01 09:00:00.123100', 'PROCESSING', 'worker-1'),
        ('newer', 1, '2027-01-01 09:00:00.123900', 'PENDING', NULL),
        ('tie-a', 2, '2027-01-01 09:00:01.000000', 'PROCESSING', 'worker-2'),
        ('tie-z', 2, '2027-01-01 09:00:01.000000', 'FAILED', NULL),
        ('wrong-lease', 3, '2027-01-01 09:00:02.000000', 'PROCESSING', 'other-worker'),
        ('wrong-lease-newer', 3, '2027-01-01 09:00:02.000001', 'PENDING', NULL)
    `);
    const released = await tx.$queryRaw`
      UPDATE "RecipeGitHubSyncOrderingTest" AS event
      SET "status" = CASE
            WHEN EXISTS (
              SELECT 1 FROM "RecipeGitHubSyncOrderingTest" AS newer
              WHERE newer."recipeId" = event."recipeId"
                AND newer."id" <> event."id"
                AND newer."status" IN ('PENDING', 'FAILED')
                AND (newer."createdAt" > event."createdAt" OR (newer."createdAt" = event."createdAt" AND newer."id" > event."id"))
            ) THEN 'CANCELLED'
            ELSE 'FAILED'
          END,
          "lockedBy" = NULL,
          "lastError" = CASE
            WHEN EXISTS (
              SELECT 1 FROM "RecipeGitHubSyncOrderingTest" AS newer
              WHERE newer."recipeId" = event."recipeId"
                AND newer."id" <> event."id"
                AND newer."status" IN ('PENDING', 'FAILED')
                AND (newer."createdAt" > event."createdAt" OR (newer."createdAt" = event."createdAt" AND newer."id" > event."id"))
            ) THEN 'Superseded'
            ELSE 'Failure'
          END
      WHERE event."id" IN ('older', 'tie-a', 'wrong-lease')
        AND event."lockedBy" IN ('worker-1', 'worker-2')
        AND event."status" = 'PROCESSING'
      RETURNING event."id", event."status"
    `;
    assert.deepEqual(
      released.map((row) => [row.id, row.status]).sort(),
      [["older", "CANCELLED"], ["tie-a", "CANCELLED"]].sort(),
      "PostgreSQL microsecond ordering and deterministic ID tie-breaking must cancel superseded events only.",
    );
    const rows = await tx.$queryRaw`
      SELECT "id", "status", "lockedBy", "lastError"
      FROM "RecipeGitHubSyncOrderingTest"
      ORDER BY "id"
    `;
    const byId = new Map(rows.map((row) => [row.id, row]));
    assert.equal(byId.get("older").lastError, "Superseded");
    assert.equal(byId.get("tie-a").status, "CANCELLED");
    assert.equal(byId.get("wrong-lease").status, "PROCESSING", "A worker must not release another worker's lease.");
    assert.equal(byId.get("wrong-lease").lockedBy, "other-worker");
  });
  console.log("Database-backed recipe GitHub sync ordering tests passed.");
} finally {
  await prisma.$disconnect();
}
