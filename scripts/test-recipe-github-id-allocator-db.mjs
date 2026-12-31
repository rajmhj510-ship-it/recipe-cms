import assert from "node:assert/strict";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";
import { allocateNextRecipeGitHubId } from "../lib/recipe-github-id-allocator.mjs";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });
try {
  const sequence = await prisma.recipeGitHubIdSequence.findUnique({ where: { id: 1 } });
  assert.ok(sequence, "The recipe GitHub ID sequence must be seeded by the migration.");
  assert.equal(sequence.nextValue, 3007, "The initial source ID must follow the audited maximum of 3006.");

  const allocated = await Promise.all(
    Array.from({ length: 12 }, () =>
      prisma.$transaction((tx) => allocateNextRecipeGitHubId(tx)),
    ),
  );
  assert.deepEqual(
    [...allocated].sort((a, b) => a - b),
    Array.from({ length: 12 }, (_, index) => 3007 + index),
    "Concurrent PostgreSQL allocations must be unique and contiguous.",
  );

  const finalSequence = await prisma.recipeGitHubIdSequence.findUnique({ where: { id: 1 } });
  assert.equal(finalSequence?.nextValue, 3019);
  console.log("Database-backed recipe GitHub ID allocator tests passed.");
} finally {
  await prisma.$disconnect();
}
