export type RecipeIdentity = {
  title: string;
  slug: string;
  githubId: number | null;
};

export function normalizeRecipeTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Keep the same canonical record the public recipe collection displays.
 * Database results should be ordered by createdAt descending so the newest
 * legacy record wins unless a source-linked record is present.
 */
export function selectCanonicalRecipes<T extends RecipeIdentity>(recipes: T[]): T[] {
  const uniqueRecipes = new Map<string, T>();

  for (const recipe of recipes) {
    const key = normalizeRecipeTitle(recipe.title) || recipe.slug;
    const existing = uniqueRecipes.get(key);

    if (!existing || (existing.githubId === null && recipe.githubId !== null)) {
      uniqueRecipes.set(key, recipe);
    }
  }

  return [...uniqueRecipes.values()];
}
