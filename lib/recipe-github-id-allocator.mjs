export async function allocateNextRecipeGitHubId(tx) {
  if (!tx?.recipeGitHubIdSequence?.update) {
    throw new Error("Recipe GitHub ID allocator requires an active Prisma transaction.");
  }

  // PostgreSQL serializes concurrent updates to this singleton row. Keep the
  // increment and Recipe.githubId assignment in the caller's same transaction.
  const updated = await tx.recipeGitHubIdSequence.update({
    where: { id: 1 },
    data: { nextValue: { increment: 1 } },
    select: { nextValue: true },
  });

  const allocatedId = updated.nextValue - 1;
  if (!Number.isSafeInteger(allocatedId) || allocatedId <= 0 ||
      !Number.isSafeInteger(updated.nextValue) || updated.nextValue <= 1) {
    throw new Error("Recipe GitHub ID allocator returned an invalid source ID.");
  }

  return allocatedId;
}
