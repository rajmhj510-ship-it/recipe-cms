import { readdir } from "node:fs/promises";
import path from "node:path";

export type CookbookImage = {
  src: string;
  name: string;
  category: string;
};

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export async function getCookbookImages(): Promise<CookbookImage[]> {
  const root = path.join(process.cwd(), "public", "cookbook", "images");
  const images: CookbookImage[] = [];

  async function walk(directory: string, relativeDirectory = ""): Promise<void> {
    let entries;

    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch {
      return;
    }

    entries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;

      const relativePath = path.join(relativeDirectory, entry.name);
      const absolutePath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        await walk(absolutePath, relativePath);
        continue;
      }

      if (!entry.isFile() || !IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
        continue;
      }

      const segments = relativePath.split(path.sep);
      if (segments.length < 2) continue;

      const category = segments[0];
      const name = path.basename(entry.name, path.extname(entry.name))
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      images.push({
        src: `/cookbook/images/${relativePath.split(path.sep).join("/")}`,
        name,
        category,
      });
    }
  }

  await walk(root);
  return images;
}
