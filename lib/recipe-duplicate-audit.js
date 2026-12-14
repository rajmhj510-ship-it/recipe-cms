/**
 * Read-only duplicate checks used by the admin recipe quality report.
 * Candidate groups are advisory; they never imply that a recipe should be deleted.
 */

/**
 * @typedef {{ id: number, title: string, slug: string, image?: string | null, imagePath?: string | null }} RecipeAuditRecord
 */

/** @param {string} value */
function normalizeTitle(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/** @param {RecipeAuditRecord} recipe */
function normalizeImageReference(recipe) {
  // The public recipe page renders image; use imagePath only as a fallback.
  const source = recipe.image?.trim() || recipe.imagePath?.trim();
  if (!source) return null;

  let pathname = source;
  let hostname = "";
  try {
    const parsed = new URL(source);
    pathname = parsed.pathname;
    hostname = parsed.host.toLocaleLowerCase();
  } catch {
    pathname = source.split(/[?#]/, 1)[0];
  }

  pathname = pathname.replace(/^\/+/, "");
  const cookbookAsset = pathname.match(/(?:^|\/)(?:assets\/images|cookbook\/images)\/(.+)$/i);
  const isLegacyCookbookRemote =
    hostname === "raw.githubusercontent.com" &&
    pathname.toLocaleLowerCase().includes("rajmhj510-ship-it/recipe-cookbook/");
  if (cookbookAsset && (!hostname || isLegacyCookbookRemote)) return cookbookAsset[1];

  return hostname ? hostname + pathname : pathname;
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

/** @param {RecipeAuditRecord[]} recipes */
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
