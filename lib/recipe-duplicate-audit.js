/**
 * Read-only duplicate checks used by the admin recipe quality report.
 * Candidate groups are advisory; they never imply that a recipe should be deleted.
 */

/**
 * @typedef {{ id: number, title: string, slug: string, image?: string | null, imagePath?: string | null }} RecipeAuditRecord
 */

/**
 * @param {string} value
 */
function normalizeTitle(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * @param {RecipeAuditRecord} recipe
 */
function normalizeImageReference(recipe) {
  const source = recipe.imagePath?.trim() || recipe.image?.trim();
  if (!source) return null;

  let pathname = source;
  try {
    pathname = new URL(source).pathname;
  } catch {
    pathname = source.split(/[?#]/, 1)[0];
  }

  pathname = pathname.replace(/^\/+/, "").toLocaleLowerCase();
  const cookbookAsset = pathname.match(/(?:^|\/)(?:assets\/images|cookbook\/images)\/(.+)$/);
  return cookbookAsset ? cookbookAsset[1] : pathname;
}

/**
 * @param {Map<string, RecipeAuditRecord[]>} groups
 * @returns {{ key: string, recipes: RecipeAuditRecord[] }[]}
 */
function materializeGroups(groups) {
  return Array.from(groups.entries())
    .filter(([, recipes]) => recipes.length > 1)
    .map(([key, recipes]) => ({
      key,
      recipes: [...recipes].sort((a, b) => a.id - b.id),
    }))
    .sort((a, b) => a.key.localeCompare(b.key));
}

/**
 * @param {RecipeAuditRecord[]} recipes
 */
export function auditRecipeDuplicates(recipes) {
  /** @type {Map<string, RecipeAuditRecord[]>} */
  const titles = new Map();
  /** @type {Map<string, RecipeAuditRecord[]>} */
  const images = new Map();

  for (const recipe of recipes) {
    const titleKey = normalizeTitle(recipe.title);
    const titleGroup = titles.get(titleKey) || [];
    titleGroup.push(recipe);
    titles.set(titleKey, titleGroup);

    const imageKey = normalizeImageReference(recipe);
    if (imageKey) {
      const imageGroup = images.get(imageKey) || [];
      imageGroup.push(recipe);
      images.set(imageKey, imageGroup);
    }
  }

  const duplicateTitleGroups = materializeGroups(titles).map((group) => {
    const imageKeys = new Set(group.recipes.map(normalizeImageReference).filter(Boolean));
    return { ...group, sharedImage: imageKeys.size === 1 };
  });

  return {
    duplicateTitleGroups,
    sharedImageGroups: materializeGroups(images),
  };
}
