import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd(), "content/cookbook/data");
const write = process.argv.includes("--write");
const heatWords = /\\b(bake|roast|fry|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|pressure cook|air[- ]?fry|microwave)\\b/i;
const passiveWords = /\\b(soak|marinat|refrigerat|chill|cool|rest|rise|proof|ferment|drain|stand|overnight|for best results)\\b/i;

function collectJson(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectJson(full);
    return entry.isFile() && entry.name.endsWith(".json") ? [full] : [];
  });
}

function minutesIn(text) {
  const value = String(text).toLowerCase();
  let total = 0;
  for (const match of value.matchAll(/(\\d+(?:\\.\\d+)?)\\s*(hours?|hrs?|hr|h)\\b/g)) {
    total += Math.round(Number(match[1]) * 60);
  }
  for (const match of value.matchAll(/(\\d+(?:\\.\\d+)?)\\s*(minutes?|mins?|min|m)\\b/g)) {
    total += Math.round(Number(match[1]));
  }
  return total;
}

function recipeText(recipe) {
  const ingredients = (recipe.ingredients || []).flatMap((section) =>
    Array.isArray(section?.items) ? section.items : []
  );
  const steps = (recipe.instruction || []).flatMap((section) =>
    Array.isArray(section?.steps) ? section.steps : []
  );
  return { ingredients, steps };
}

function estimate(recipe) {
  const { ingredients, steps } = recipeText(recipe);
  const prepDurations = [];
  const cookDurations = [];
  let hasCookingMethod = false;

  for (const rawStep of steps) {
    const step = String(rawStep);
    const duration = minutesIn(step);
    if (heatWords.test(step)) {
      hasCookingMethod = true;
      if (duration > 0 && !passiveWords.test(step)) cookDurations.push(duration);
    } else if (duration > 0 && !passiveWords.test(step)) {
      prepDurations.push(duration);
    }
  }

  // Timed directions are stronger evidence than a generic total-time string.
  let prepTime = prepDurations.length
    ? Math.max(...prepDurations)
    : Math.max(5, Math.min(45, 8 + Math.ceil(ingredients.length / 3) * 2));
  let cookTime = cookDurations.length
    ? Math.min(240, cookDurations.reduce((sum, value) => sum + value, 0))
    : hasCookingMethod
      ? Math.max(10, Math.min(90, 12 + Math.ceil(ingredients.length / 5) * 4))
      : 0;

  // Multiple alternative methods often repeat the same cooking time. Avoid
  // allowing the estimate to exceed a plausible active-time ceiling.
  const total = prepTime + cookTime;
  if (total > 240) {
    const scale = 240 / total;
    prepTime = Math.max(5, Math.round(prepTime * scale));
    cookTime = Math.round(cookTime * scale);
  }

  return {
    prepTime: Math.max(0, Math.round(prepTime)),
    cookTime: Math.max(0, Math.round(cookTime)),
    timeIsEstimated: true,
  };
}

if (!fs.existsSync(root)) {
  throw new Error("Cookbook data directory not found: " + root);
}

let scanned = 0;
let updated = 0;
let skipped = 0;
for (const file of collectJson(root)) {
  let recipe;
  try {
    recipe = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    skipped++;
    continue;
  }
  if (!recipe || Array.isArray(recipe) || typeof recipe !== "object" ||
      typeof recipe.title !== "string" || !recipe.title.trim() ||
      !Array.isArray(recipe.ingredients) || !Array.isArray(recipe.instruction)) {
    skipped++;
    continue;
  }
  scanned++;
  const missingPrep = !Number.isInteger(recipe.prepTime) || recipe.prepTime < 0;
  const missingCook = !Number.isInteger(recipe.cookTime) || recipe.cookTime < 0;
  if (!missingPrep && !missingCook) continue;

  const estimateValues = estimate(recipe);
  if (missingPrep) recipe.prepTime = estimateValues.prepTime;
  if (missingCook) recipe.cookTime = estimateValues.cookTime;
  recipe.timeIsEstimated = true;

  if (write) {
    fs.writeFileSync(file, JSON.stringify(recipe, null, 2) + "\\n");
    updated++;
  }
}

console.log("Recipe time estimate scan complete.");
console.log("Recipes scanned: " + scanned);
console.log("Recipes updated: " + updated + (write ? "" : " (dry run; pass --write to save)"));
console.log("Files skipped: " + skipped);
