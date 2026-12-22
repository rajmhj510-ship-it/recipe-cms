import fs from "node:fs";
import path from "node:path";

const cookbookRoot = path.resolve("content/cookbook");
const dataRoot = path.join(cookbookRoot, "data");
const masterPath = path.join(dataRoot, "index.json");
const errors = [];
const indexedFiles = new Map();
const indexedIds = new Map();
const recipeIds = new Map();
const titleDifferences = [];

function readJson(file, label) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${label}: invalid JSON (${error.message})`);
    return null;
  }
}

function walkJson(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return walkJson(fullPath);
      return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
    });
}

function normalizedId(value) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value).trim();
}

const master = readJson(masterPath, "content/cookbook/data/index.json");
if (!Array.isArray(master)) {
  console.error("Cookbook index audit failed: master index must be an array.");
  process.exit(1);
}

for (const cuisine of master) {
  if (!cuisine || typeof cuisine.category !== "string" || typeof cuisine.file !== "string") {
    errors.push("Master index contains an invalid cuisine entry.");
    continue;
  }

  const cuisineIndexPath = path.resolve(cookbookRoot, cuisine.file);
  const relativeIndexPath = path.relative(cookbookRoot, cuisineIndexPath);
  if (relativeIndexPath.startsWith("..") || path.isAbsolute(relativeIndexPath)) {
    errors.push(`Master index path escapes cookbook root: ${cuisine.file}`);
    continue;
  }

  if (!fs.existsSync(cuisineIndexPath)) {
    errors.push(`Missing cuisine index: ${cuisine.file}`);
    continue;
  }

  const entries = readJson(cuisineIndexPath, cuisine.file);
  if (!Array.isArray(entries)) {
    errors.push(`${cuisine.file}: cuisine index must be an array.`);
    continue;
  }

  for (const entry of entries) {
    const label = `${cuisine.file}: ${entry?.title ?? "untitled"}`;
    const id = normalizedId(entry?.id);
    if (!id) {
      errors.push(`${label}: missing or invalid recipe ID.`);
      continue;
    }

    if (indexedIds.has(id)) {
      errors.push(`Duplicate index ID ${id}: ${indexedIds.get(id)} and ${label}`);
    } else {
      indexedIds.set(id, label);
    }

    if (typeof entry.file !== "string" || !entry.file.trim()) {
      errors.push(`${label}: missing recipe file path.`);
      continue;
    }

    const recipePath = path.resolve(cookbookRoot, entry.file);
    const relativeRecipePath = path.relative(cookbookRoot, recipePath);
    if (relativeRecipePath.startsWith("..") || path.isAbsolute(relativeRecipePath)) {
      errors.push(`${label}: recipe path escapes cookbook root (${entry.file}).`);
      continue;
    }

    if (indexedFiles.has(recipePath)) {
      errors.push(`Recipe file is indexed more than once: ${entry.file}`);
    } else {
      indexedFiles.set(recipePath, { id, category: cuisine.category, label });
    }

    if (!fs.existsSync(recipePath)) {
      errors.push(`${label}: recipe file not found (${entry.file}).`);
      continue;
    }

    const recipe = readJson(recipePath, entry.file);
    if (!recipe || Array.isArray(recipe) || typeof recipe !== "object") {
      errors.push(`${entry.file}: expected a recipe object.`);
      continue;
    }

    const recipeId = normalizedId(recipe.id);
    if (recipeId !== id) {
      errors.push(`${entry.file}: recipe ID ${recipeId || "(missing)"} does not match index ID ${id}.`);
    }

    const indexedTitle = typeof entry.title === "string" ? entry.title.trim() : "";
    const recipeTitle = typeof recipe.title === "string" ? recipe.title.trim() : "";
    if (!indexedTitle) {
      errors.push(`${entry.file}: missing or empty index display title.`);
    } else if (recipeTitle && indexedTitle !== recipeTitle) {
      titleDifferences.push(`${entry.file}: index display title "${indexedTitle}"; recipe title "${recipeTitle}".`);
    }

    if (typeof recipe.category !== "string" ||
        recipe.category.trim().toLowerCase() !== cuisine.category.trim().toLowerCase()) {
      errors.push(`${entry.file}: recipe category "${recipe.category ?? "(missing)"}" does not match cuisine index "${cuisine.category}".`);
    }
  }
}

const recipeFiles = walkJson(dataRoot).filter((file) =>
  path.dirname(file) !== dataRoot && path.basename(file) !== "index.json"
);

for (const file of recipeFiles) {
  const relative = path.relative(cookbookRoot, file);
  const recipe = readJson(file, relative);
  if (!recipe || Array.isArray(recipe) || typeof recipe !== "object") continue;

  const id = normalizedId(recipe.id);
  if (!id) {
    errors.push(`${relative}: missing or invalid recipe ID.`);
  } else if (recipeIds.has(id)) {
    errors.push(`Duplicate recipe-file ID ${id}: ${recipeIds.get(id)} and ${relative}`);
  } else {
    recipeIds.set(id, relative);
  }

  if (!indexedFiles.has(file)) {
    errors.push(`${relative}: recipe file is not registered in a cuisine index.`);
  }
}

console.log(`Audited ${recipeFiles.length} recipe files and ${indexedFiles.size} index references across ${master.length} cuisines.`);
console.log(`Unique index IDs: ${indexedIds.size}; unique recipe-file IDs: ${recipeIds.size}.`);
if (titleDifferences.length) {
  console.log(`Display-title differences for editorial review: ${titleDifferences.length}.`);
  for (const difference of titleDifferences) console.log(`- ${difference}`);
}

if (errors.length) {
  console.error(`\nCookbook index integrity failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("All recipe files, IDs, cuisine assignments, and index references match.");
}
