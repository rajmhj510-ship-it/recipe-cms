export function isAllowedSocialImageUrl(url: URL, allowedOrigin: string): boolean {
  if (url.origin === allowedOrigin && ["http:", "https:"].includes(url.protocol)) {
    return true;
  }

  return (
    url.protocol === "https:" &&
    url.hostname === "raw.githubusercontent.com" &&
    url.pathname.startsWith("/rajmhj510-ship-it/recipe-cookbook/")
  );
}
