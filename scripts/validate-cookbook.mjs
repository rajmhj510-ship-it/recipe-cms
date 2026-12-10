import fs from "node:fs";
import path from "node:path";

const dataRoot = path.resolve(
  process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data",
);
const imageRoot = path.resolve(
  process.env.COOKBOOK_IMAGE_DIR ?? "public/cookbook/images",
);
const errors = [];
let recipeCount = 0;
let indexCount = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) {
    errors.push(`Missing cookbook data directory: ${path.relative(process.cwd(), directory)}`);
    return [];
  }

  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return walk(fullPath);
      return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
    });
}

function validateImage(image, file) {
  if (typeof image !== "string" || !image.trim()) return;

  const label = path.relative(process.cwd(), file);
  if (/^https?:\/\//i.test(image)) {
    errors.push(`${label}: external image URLs are not allowed; use a local file under public/cookbook/images/`);
    return;
  }

  let relative = image.replace(/\\/g, "/").replace(/^\/+/, "");
  if (relative.startsWith("assets/images/")) {
    relative = relative.slice("assets/images/".length);
  } else if (relative.startsWith("cookbook/images/")) {
    relative = relative.slice("cookbook/images/".length);
  } else if (relative.startsWith("public/cookbook/images/")) {
    relative = relative.slice("public/cookbook/images/".length);
  }

  const segments = relative.split("/");
  if (segments.some((segment) => segment === ".." || segment === ".")) {
    errors.push(`${label}: image path must not contain traversal segments (${image})`);
    return;
  }

  const resolved = path.resolve(imageRoot, relative);
  if (
    !resolved.startsWith(imageRoot + path.sep) ||
    !fs.existsSync(resolved) ||
    !fs.statSync(resolved).isFile()
  ) {
    errors.push(`${label}: image file not found at public/cookbook/images/${relative}`);
    return;
  }

  // A repository symlink must not make an image reference escape the image library.
  const realImageRoot = fs.realpathSync(imageRoot);
  const realResolved = fs.realpathSync(resolved);
  const realRelative = path.relative(realImageRoot, realResolved);
  if (
    realRelative === ".." ||
    realRelative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(realRelative)
  ) {
    errors.push(`${label}: image symlink must resolve inside public/cookbook/images/ (${image})`);
  }
}

function validateSections(value, field, file, childField) {
  const label = path.relative(process.cwd(), file);
  if (!Array.isArray(value) || value.length === 0) {
    errors.push(`${label}: "${field}" must be a non-empty array`);
    return;
  }

  value.forEach((section, index) => {
    if (!section || typeof section !== "object" || Array.isArray(section)) {
      errors.push(`${label}: "${field}[${index}]" must be an object`);
      return;
    }
    if (typeof section.title !== "string" || !section.title.trim()) {
      errors.push(`${label}: "${field}[${index}].title" must be a non-empty string`);
    }
    if (!Array.isArray(section[childField]) || section[childField].length === 0) {
      errors.push(`${label}: "${field}[${index}].${childField}" must be a non-empty array`);
      return;
    }
    section[childField].forEach((item, itemIndex) => {
      const valid = typeof item === "string" && item.trim().length > 0;
      if (!valid) {
        errors.push(`${label}: "${field}[${index}].${childField}[${itemIndex}]" must be a non-empty string`);
      }
    });
  });
}

for (const file of walk(dataRoot)) {
  let recipe;
  try {
    recipe = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${path.relative(process.cwd(), file)}: invalid JSON (${error.message})`);
    continue;
  }

  // Root-level cuisine indexes are arrays; only individual recipe objects are imported.
  if (Array.isArray(recipe) || !recipe || typeof recipe !== "object") {
    indexCount++;
    continue;
  }

  // Some metadata files are not recipe records; the importer ignores them too.
  if (typeof recipe.title !== "string" || !recipe.title.trim()) {
    indexCount++;
    continue;
  }

  recipeCount++;
  const label = path.relative(process.cwd(), file);

  if (typeof recipe.category !== "string" || !recipe.category.trim()) {
    errors.push(`${label}: recipe category must be a non-empty string`);
  }
  if (recipe.image !== undefined && typeof recipe.image !== "string") {
    errors.push(`${label}: "image" must be a string when provided`);
  }
  validateImage(recipe.image, file);
  validateSections(recipe.ingredients, "ingredients", file, "items");
  validateSections(recipe.instruction, "instruction", file, "steps");

  if (recipe.chefTips !== undefined &&
      (!Array.isArray(recipe.chefTips) || recipe.chefTips.some((tip) => typeof tip !== "string" || !tip.trim()))) {
    errors.push(`${label}: "chefTips" must be an array of non-empty strings`);
  }
}

console.log(`Validated ${recipeCount} recipe records and ${indexCount} non-recipe/index JSON files.`);

if (errors.length) {
  console.error(`\nCookbook validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("Cookbook JSON structure and referenced local images are valid.");
}
