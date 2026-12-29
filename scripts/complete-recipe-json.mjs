// Full-cookbook metadata completion is derived only from each recipe's existing source fields.
import fs from "node:fs";
import path from "node:path";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";

const root = path.resolve(process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data");
const fix = process.argv.includes("--fix");
const imageFixes = new Map([
  ["assets/images/chinese/chicken-chili.jpg", "assets/images/chinese/chicken-chili-la-zi-ji-inspired.jpg"],
  ["assets/images/continental/chicken-supreme-with-supreme-sauce.jpg", "assets/images/continental/chicken-supreme.jpg"],
  ["assets/images/continental/greek-salad-horiatiki.jpg", "assets/images/continental/greek-salad.jpg"],
  ["assets/images/salad/pasta-salad.jpg", "assets/images/continental/pasta-salad.jpg"],
  ["assets/images/pasta/spaghetti-bolognese.jpg", "assets/images/continental/spaghetti-bolognese.jpg"],
  ["assets/images/indian/south-indian-coconut-based-gravy.jpg", "assets/images/indian/coconut-based-gravy.jpg"],
  ["assets/images/indian/white-gravy-cco.jpg", "assets/images/indian/white-gravy-cc.jpg"],
  ["assets/images/thai/red-curry-paste.jpg", "assets/images/thai/thai-red-curry-paste-recipe.jpg"],
  ["assets/images/turkish/adana-kebab.jpg", "/cookbook/images/turkish/adana-kebab.webp"],
  ["assets/images/turkish/iskender-kebab.jpg", "/cookbook/images/turkish/iskender-kebab.webp"],
  ["assets/images/turkish/kunefe.jpg", "/cookbook/images/turkish/kunefe.webp"],
]);
const files = [];
function visit(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) visit(full);
    else if (entry.isFile() && entry.name.endsWith(".json") &&
      path.relative(root, full).split(path.sep).length > 1) files.push(full);
  }
}
function ingredientCount(recipe) {
  return (recipe.ingredients || []).reduce((sum, section) =>
    sum + (Array.isArray(section?.items) ? section.items.length : 0), 0);
}
function stepList(recipe) {
  return (recipe.instruction || []).flatMap((section) =>
    Array.isArray(section?.steps) ? section.steps : []);
}
function cleanIngredient(raw) {
  return String(raw)
    .replace(/^\s*[\d¼½¾⅓⅔⅛⅜⅝⅞]+(?:[./-][\d¼½¾⅓⅔⅛⅜⅝⅞]+)?\s*/u, "")
    .replace(/^\s*(?:cups?|tbsp|tablespoons?|tsp|teaspoons?|kg|g|grams?|ml|litres?|liters?|oz|lbs?|pounds?)\s+/i, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+[–—-]\s+.*$/, "")
    .replace(/\s*,.*$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[,;: -]+|[,;: -]+$/g, "");
}
function generatedDescription(recipe) {
  const ingredients = (recipe.ingredients || []).flatMap((section) =>
    Array.isArray(section?.items) ? section.items : []);
  const names = [];
  for (const item of ingredients) {
    const name = cleanIngredient(item);
    if (name && !names.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
      names.push(name);
    }
    if (names.length === 3) break;
  }
  if (!names.length) return null;
  const steps = stepList(recipe).join(" ").toLowerCase();
  const methods = [
    ["stir-fried", /stir[- ]?fry|wok/],
    ["simmered", /simmer|stew/],
    ["roasted", /roast/],
    ["baked", /bake/],
    ["steamed", /steam/],
    ["grilled", /grill|broil/],
    ["fried", /deep[- ]?fry|shallow fry|fry/],
    ["boiled", /boil/],
    ["blended or pounded", /blend|puree|pound/],
    ["marinated and cooked", /marinat/],
    ["mixed and chilled", /chill|refrigerat/],
  ];
  const method = methods.find(([, pattern]) => pattern.test(steps))?.[0];
  const list = names.length === 1 ? names[0] :
    names.length === 2 ? names.join(" and ") :
    names[0] + ", " + names[1] + ", and " + names[2];
  const category = typeof recipe.category === "string" && recipe.category.trim()
    ? recipe.category.trim() + " "
    : "";
  if (method) {
    return recipe.title + " is a " + category.toLowerCase() +
      "recipe featuring " + list + ". It is " + method +
      " using the ingredients and steps provided in this recipe.";
  }
  return recipe.title + " is a " + category.toLowerCase() +
    "recipe featuring " + list + ", prepared with the ingredients and method outlined below.";
}
function inferDifficulty(recipe) {
  const ingredients = ingredientCount(recipe);
  const steps = stepList(recipe).length;
  const text = JSON.stringify({ ingredients: recipe.ingredients, instruction: recipe.instruction }).toLowerCase();
  const complex = /\b(ferment|laminat|temper|caramel|pastry|puff pastry|proof|stuffed|dumpling|momo|handmade pasta|emulsion|confit|multiple stages)\b/.test(text);
  if (ingredients >= 25 || steps >= 20 || (ingredients >= 18 && steps >= 12) || (complex && ingredients >= 14)) return "Hard";
  if (ingredients <= 10 && steps <= 5 && !complex) return "Easy";
  return "Medium";
}
function normalizeDifficulty(value, recipe) {
  const raw = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (raw === "easy") return "Easy";
  if (raw === "medium" || raw === "moderate" || raw === "intermediate" ||
      raw.includes("easy") && raw.includes("intermediate")) return "Medium";
  if (raw === "hard" || raw === "advanced" || raw.includes("professional")) return "Hard";
  return inferDifficulty(recipe);
}
function writeJson(file, recipe) {
  fs.writeFileSync(file, JSON.stringify(recipe, null, 2) + "\n");
}

visit(root);
const entries = [];
for (const file of files) {
  let recipe;
  try {
    const source = fs.readFileSync(file, "utf8");
    const duplicates = findDuplicateJsonKeys(source);
    if (duplicates.length) {
      throw new Error(`${file}: duplicate JSON object key(s): ${duplicates.map(({ key, line }) => `"${key}" at line ${line}`).join(", ")}`);
    }
    recipe = JSON.parse(source);
  } catch (error) {
    throw new Error(`Invalid or ambiguous recipe JSON in ${file}: ${error.message}`, { cause: error });
  }
  if (!recipe || Array.isArray(recipe) || typeof recipe !== "object" ||
      typeof recipe.title !== "string" || !recipe.title.trim()) continue;
  entries.push({ file, recipe, changed: false });
}
const idGroups = new Map();
for (const entry of entries) {
  const value = entry.recipe.id;
  if (typeof value === "string" && /^\d+$/.test(value.trim())) {
    entry.recipe.id = Number(value.trim());
    entry.changed = true;
  }
  if (Number.isInteger(entry.recipe.id)) {
    const key = String(entry.recipe.id);
    if (!idGroups.has(key)) idGroups.set(key, []);
    idGroups.get(key).push(entry);
  }
}
let descriptions = 0;
let totalTimes = 0;
let difficulties = 0;
let images = 0;
let idsRemoved = 0;
for (const group of idGroups.values()) {
  if (group.length > 1) {
    for (const entry of group) {
      delete entry.recipe.id;
      entry.changed = true;
      idsRemoved++;
    }
  }
}
for (const entry of entries) {
  const { file, recipe } = entry;
  if (typeof recipe.description !== "string" || !recipe.description.trim()) {
    const description = generatedDescription(recipe);
    if (description) {
      recipe.description = description;
      entry.changed = true;
      descriptions++;
    }
  }
  const normalizedDifficulty = normalizeDifficulty(recipe.difficulty, recipe);
  if (recipe.difficulty !== normalizedDifficulty) {
    recipe.difficulty = normalizedDifficulty;
    entry.changed = true;
    difficulties++;
  }
  if (typeof recipe.time !== "string" || !recipe.time.trim()) {
    if (Number.isInteger(recipe.prepTime) && recipe.prepTime >= 0 &&
        Number.isInteger(recipe.cookTime) && recipe.cookTime >= 0 &&
        recipe.prepTime + recipe.cookTime > 0) {
      recipe.time = "Approx. " + (recipe.prepTime + recipe.cookTime) + " min (estimated)";
      recipe.timeIsEstimated = true;
      entry.changed = true;
      totalTimes++;
    }
  }
  if (typeof recipe.image === "string" && imageFixes.has(recipe.image)) {
    recipe.image = imageFixes.get(recipe.image);
    entry.changed = true;
    images++;
  }
  if (entry.changed && fix) writeJson(file, recipe);
}
console.log("Recipe records reviewed: " + entries.length);
console.log("Descriptions added from recipe ingredients/method: " + descriptions);
console.log("Missing total-time strings filled from estimated active times: " + totalTimes);
console.log("Difficulty values normalized/inferred: " + difficulties);
console.log("Broken image references corrected: " + images);
console.log("Duplicate source IDs removed from colliding records: " + idsRemoved);
console.log("Mode: " + (fix ? "write" : "dry-run"));
