import fs from "node:fs";
import path from "node:path";

const dataRoot = path.resolve(
  process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data",
);
const warnings = [];
let recipeCount = 0;
let metadataComplete = 0;
let duplicateStepCount = 0;
let duplicateIngredientCount = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return walk(fullPath);
      return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
    });
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^\\p{L}\\p{N}]+/gu, " ")
    .trim()
    .replace(/\\s+/g, " ");
}

for (const file of walk(dataRoot)) {
  if (path.dirname(file) === dataRoot) continue;
  let recipe;
  try {
    recipe = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    continue;
  }
  if (!recipe || Array.isArray(recipe) || typeof recipe !== "object") continue;
  recipeCount++;
  const label = path.relative(process.cwd(), file);
  const missing = [];

  for (const field of ["description", "time", "difficulty", "servings"]) {
    if (typeof recipe[field] !== "string" && typeof recipe[field] !== "number") {
      missing.push(field);
    } else if (!String(recipe[field]).trim()) {
      missing.push(field);
    }
  }

  if (missing.length) {
    warnings.push(`${label}: missing editorial metadata: ${missing.join(", ")}.`);
  } else {
    metadataComplete++;
  }

  for (const [field, childField] of [["ingredients", "items"], ["instruction", "steps"]]) {
    if (!Array.isArray(recipe[field])) continue;
    recipe[field].forEach((section, sectionIndex) => {
      if (!section || !Array.isArray(section[childField])) return;
      const seen = new Map();
      for (let itemIndex = 0; itemIndex < section[childField].length; itemIndex++) {
        const raw = section[childField][itemIndex];
        if (typeof raw !== "string" || !raw.trim()) continue;
        const key = normalize(raw);
        if (!key) continue;
        if (seen.has(key)) {
          if (field === "instruction") {
            duplicateStepCount++;
            warnings.push(`${label}: repeated instruction in section "${section.title ?? sectionIndex + 1}" (steps ${seen.get(key) + 1} and ${itemIndex + 1}).`);
          } else {
            duplicateIngredientCount++;
            warnings.push(`${label}: repeated ingredient in section "${section.title ?? sectionIndex + 1}" (items ${seen.get(key) + 1} and ${itemIndex + 1}).`);
          }
        } else {
          seen.set(key, itemIndex);
        }
      }
    });
  }
}

console.log(`Editorial audit reviewed ${recipeCount} recipe files.`);
console.log(`Complete core metadata (description, time, difficulty, servings): ${metadataComplete}/${recipeCount}.`);
console.log(`Exact repeated steps: ${duplicateStepCount}; exact repeated ingredient entries: ${duplicateIngredientCount}.`);

if (warnings.length) {
  console.warn(`\\nEditorial follow-ups (${warnings.length}):`);
  for (const warning of warnings) console.warn(`- ${warning}`);
} else {
  console.log("No missing core metadata or exact duplicate ingredient/instruction entries found.");
}
