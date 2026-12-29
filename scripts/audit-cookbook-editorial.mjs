import fs from "node:fs";
import path from "node:path";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";

const dataRoot = path.resolve(
  process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data",
);
const warnings = [];
const missingServingsFiles = [];
const requiredSectionErrors = [];
let recipeCount = 0;
let nonNepaliRecipeCount = 0;
let servingSuggestionsComplete = 0;
let chefTipsComplete = 0;
let metadataComplete = 0;
let numericServingsComplete = 0;
let yieldLabelsComplete = 0;
let missingServings = 0;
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
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

for (const file of walk(dataRoot)) {
  if (path.dirname(file) === dataRoot) continue;
  let recipe;
  try {
    const source = fs.readFileSync(file, "utf8");
    const duplicates = findDuplicateJsonKeys(source);
    if (duplicates.length) {
      const details = duplicates.map(({ key, line }) => `"${key}" at line ${line}`).join(", ");
      throw new Error(`duplicate JSON object key(s): ${details}`);
    }
    recipe = JSON.parse(source);
  } catch (error) {
    requiredSectionErrors.push(`${path.relative(process.cwd(), file)}: invalid or ambiguous JSON (${error.message})`);
    continue;
  }
  if (!recipe || Array.isArray(recipe) || typeof recipe !== "object") continue;
  recipeCount++;
  const label = path.relative(process.cwd(), file);
  const missing = [];
  const cuisine = path.basename(path.dirname(file));

  if (cuisine !== "nepali") {
    nonNepaliRecipeCount++;
    const suggestions = recipe.servingSuggestions;
    const hasSuggestions = Boolean(
      suggestions &&
      typeof suggestions.title === "string" &&
      suggestions.title.trim() &&
      Array.isArray(suggestions.items) &&
      suggestions.items.some((item) => typeof item === "string" && item.trim()),
    );
    if (hasSuggestions) {
      servingSuggestionsComplete++;
    } else {
      requiredSectionErrors.push(`${label}: missing non-empty servingSuggestions title/items.`);
    }

    const tips = Array.isArray(recipe.chefTips) ? recipe.chefTips : [];
    if (tips.some((tip) => typeof tip === "string" && tip.trim())) {
      chefTipsComplete++;
    } else {
      requiredSectionErrors.push(`${label}: missing non-empty chefTips.`);
    }
  }

  for (const field of ["description", "time", "difficulty"]) {
    if (typeof recipe[field] !== "string" && typeof recipe[field] !== "number") {
      missing.push(field);
    } else if (!String(recipe[field]).trim()) {
      missing.push(field);
    }
  }

  if (Number.isInteger(recipe.servings) && recipe.servings > 0) {
    numericServingsComplete++;
  } else if (typeof recipe.servings === "string" && recipe.servings.trim()) {
    yieldLabelsComplete++;
  } else if (recipe.servings == null) {
    missingServings++;
    missingServingsFiles.push(label);
  } else {
    warnings.push(`${label}: servings must be a positive integer or a non-empty yield label when supplied.`);
  }
  if (missing.length) {
    warnings.push(`${label}: missing editorial metadata: ${missing.join(", ")}.`);
  } else {
    metadataComplete++;
  }

  for (const [field, childField] of [["ingredients", "items"], ["instruction", "steps"]]) {
    if (!Array.isArray(recipe[field])) continue;
    // Ingredient names may legitimately recur in separate component sections,
    // but an identical method step repeated anywhere in one recipe is worth review.
    const recipeInstructionSeen = new Map();
    recipe[field].forEach((section, sectionIndex) => {
      if (!section || !Array.isArray(section[childField])) return;
      const sectionSeen = new Map();
      const seen = field === "instruction" ? recipeInstructionSeen : sectionSeen;
      for (let itemIndex = 0; itemIndex < section[childField].length; itemIndex++) {
        const raw = section[childField][itemIndex];
        if (typeof raw !== "string" || !raw.trim()) continue;
        const key = normalize(raw);
        if (!key) continue;
        const currentSection = section.title ?? sectionIndex + 1;
        if (seen.has(key)) {
          const previous = seen.get(key);
          if (field === "instruction") {
            duplicateStepCount++;
            warnings.push(
              `${label}: repeated instruction across recipe sections "${previous.section}" and "${currentSection}" (steps ${previous.step} and ${itemIndex + 1}).`,
            );
          } else {
            duplicateIngredientCount++;
            warnings.push(`${label}: repeated ingredient in section "${currentSection}" (items ${previous.step} and ${itemIndex + 1}).`);
          }
        } else {
          seen.set(key, { section: currentSection, step: itemIndex + 1 });
        }
      }
    });
  }
}

console.log(`Editorial audit reviewed ${recipeCount} recipe files.`);
console.log(`Complete core metadata (description, time, difficulty): ${metadataComplete}/${recipeCount}.`);
console.log(`Numeric serving counts: ${numericServingsComplete}/${recipeCount}.`);
console.log(`Text yield labels: ${yieldLabelsComplete}/${recipeCount}.`);
console.log(`Serving counts not supplied: ${missingServings} (not inferred from ingredient quantities).`);
if (missingServingsFiles.length) {
  console.warn("Recipes without a supplied serving count (review manually; do not infer from ingredient quantities):");
  for (const file of missingServingsFiles) console.warn(`- ${file}`);
}
console.log(`Exact repeated steps: ${duplicateStepCount}; exact repeated ingredient entries: ${duplicateIngredientCount}.`);
console.log(`Non-Nepali recipes with serving guidance: ${servingSuggestionsComplete}/${nonNepaliRecipeCount}.`);
console.log(`Non-Nepali recipes with chef tips: ${chefTipsComplete}/${nonNepaliRecipeCount}.`);

if (requiredSectionErrors.length) {
  console.error(`\\nRequired editorial/data integrity checks failed (${requiredSectionErrors.length}):`);
  for (const error of requiredSectionErrors) console.error(`- ${error}`);
  process.exitCode = 1;
}

if (warnings.length) {
  console.warn(`\\nEditorial follow-ups (${warnings.length}):`);
  for (const warning of warnings) console.warn(`- ${warning}`);
} else {
  console.log("No missing core metadata, invalid serving counts, or exact duplicate ingredient/instruction entries found.");
}
