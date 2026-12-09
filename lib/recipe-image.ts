export function isValidRecipeImage(value: string): boolean {
  if (value.length > 2048 || /[\u0000-\u001f\u007f]/.test(value)) {
    return false;
  }

  if (value.startsWith("/")) {
    if (value.startsWith("//") || value.includes("\\")) {
      return false;
    }

    try {
      const url = new URL(value, "https://recipe-cms.invalid");
      const decodedPath = decodeURIComponent(url.pathname);

      return (
        url.origin === "https://recipe-cms.invalid" &&
        !decodedPath.includes("\\") &&
        decodedPath.split("/").every((segment) => segment !== "." && segment !== "..")
      );
    } catch {
      return false;
    }
  }

  try {
    const url = new URL(value);

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}
