import assert from "node:assert/strict";
import { allocateNextRecipeGitHubId } from "../lib/recipe-github-id-allocator.mjs";

let nextValue = 3007;
const calls = [];
const tx = {
  recipeGitHubIdSequence: {
    async update(args) {
      calls.push(args);
      nextValue += 1;
      return { nextValue };
    },
  },
};

assert.equal(await allocateNextRecipeGitHubId(tx), 3007);
assert.equal(await allocateNextRecipeGitHubId(tx), 3008);
assert.equal(calls.length, 2);
assert.deepEqual(calls[0], {
  where: { id: 1 },
  data: { nextValue: { increment: 1 } },
  select: { nextValue: true },
});
await assert.rejects(() => allocateNextRecipeGitHubId({}), /active Prisma transaction/);
await assert.rejects(
  () => allocateNextRecipeGitHubId({ recipeGitHubIdSequence: { update: async () => ({ nextValue: 1 }) } }),
  /invalid source ID/,
);
console.log("Recipe GitHub ID allocator tests passed.");
