import { readdir, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.join(process.cwd(), "public", "cookbook", "images");
const output = path.join(process.cwd(), "content", "cookbook", "image-manifest.json");
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const images = [];

async function walk(directory, relativeDirectory = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;

    const relativePath = path.join(relativeDirectory, entry.name);
    const absolutePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await walk(absolutePath, relativePath);
      continue;
    }

    if (!entry.isFile() || !imageExtensions.has(path.extname(entry.name).toLowerCase())) {
      continue;
    }

    const segments = relativePath.split(path.sep);
    // The first directory is the cuisine; root-level logos/placeholders are not recipes.
    if (segments.length < 2) continue;

    const extension = path.extname(entry.name);
    const name = path.basename(entry.name, extension)
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    images.push({
      src: "/cookbook/images/" + relativePath.split(path.sep).join("/"),
      name,
      category: segments[0],
    });
  }
}

await walk(root);
images.sort((a, b) =>
  a.category.localeCompare(b.category) ||
  a.name.localeCompare(b.name) ||
  a.src.localeCompare(b.src),
);
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(images, null, 2) + "\n", "utf8");
console.log("Generated cookbook image manifest with " + images.length + " images.");
