const LEGACY_COOKBOOK_IMAGE_BASE =
  "https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/";

export function resolveRecipeImageUrl(
  src: string | null | undefined,
  siteUrl: string,
): string | undefined {
  const value = src?.trim();
  if (!value) return undefined;

  if (value.startsWith(LEGACY_COOKBOOK_IMAGE_BASE)) {
    return resolveRecipeImageUrl(
      value.slice(LEGACY_COOKBOOK_IMAGE_BASE.length),
      siteUrl,
    );
  }

  // Preserve intentional external image URLs. The social-image route applies
  // its own host allowlist before fetching them.
  if (/^https?:\/\//i.test(value)) return value;

  if (value.startsWith("/cookbook/images/")) {
    return new URL(value, siteUrl).toString();
  }

  const normalized = value.replace(/\\/g, "/").replace(/^\/+/, "");
  const relativePath = normalized.startsWith("assets/images/")
    ? normalized.slice("assets/images/".length)
    : normalized.startsWith("cookbook/images/")
      ? normalized.slice("cookbook/images/".length)
      : normalized;

  const publicPath =
    "/cookbook/images/" +
    relativePath.split("/").map(encodeURIComponent).join("/");

  return new URL(publicPath, siteUrl).toString();
}
