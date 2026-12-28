import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("generated/prisma");

async function normalizeDirectory(directory) {
  let normalized = 0;
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const filePath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      normalized += await normalizeDirectory(filePath);
      continue;
    }

    if (!entry.isFile() || !/\.tsx?$/.test(entry.name)) continue;

    const original = await readFile(filePath, "utf8");
    const cleaned = original.replace(/[ \t]+(?=\r?$)/gm, "");

    if (cleaned !== original) {
      await writeFile(filePath, cleaned, "utf8");
      normalized += 1;
    }
  }

  return normalized;
}

const count = await normalizeDirectory(root);
console.log(
  count === 0
    ? "Generated Prisma TypeScript files already have clean line endings."
    : "Normalized trailing whitespace in " + count + " generated Prisma TypeScript files.",
);
