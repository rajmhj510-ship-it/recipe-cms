import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd(), "content/cookbook/data");
const write = process.argv.includes("--write");
const heatWords = /\b(bake|roast|fry|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|pressure cook|air[- ]?fry|microwave|reduce\\w*)\b/i;

function collectJson(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectJson(full);
    return entry.isFile() && entry.name.endsWith(".json") ? [full] : [];
  });
}

function lastCueIndex(text, pattern) {
  const flags = pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g";
  const matcher = new RegExp(pattern.source, flags);
  let last = -1;
  for (const match of text.matchAll(matcher)) last = match.index;
  return last;
}

function timedSteps(text) {
  const entries = [];
  const pattern = /(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|hr|h|minutes?|mins?|min|m)\b/gi;
  for (const match of text.matchAll(pattern)) {
    const amount = match[2]
      ? (Number(match[1]) + Number(match[2])) / 2
      : Number(match[1]);
    const unit = match[3].toLowerCase();
    const minutes = /^(hours?|hrs?|hr|h)$/.test(unit)
      ? Math.round(amount * 60)
      : Math.round(amount);
    const before = text.slice(0, match.index);
    const heatIndex = lastCueIndex(before, /\b(bake|roast|fry|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|pressure cook|air[- ]?fry|microwave|dehydrat\w*|reduce\w*)\b/i);
    const passiveIndex = lastCueIndex(before, /\b(soak\w*|marinat\w*|refrigerat\w*|fridge|chill\w*|cool\w*|rest(?:ed|ing)?|rise\w*|proof\w*|ferment\w*|drain\w*|stand(?:ing)?|sit(?:ting)?|overnight|freez\w*|room temperature|culture\w*|doubles?|triples?)\b/i);
    const passiveAnywhere = /\\b(soak\\w*|marinat\\w*|refrigerat\\w*|fridge|chill\\w*|cool\\w*|rest(?:ed|ing)?|rise\\w*|proof\\w*|ferment\\w*|drain\\w*|stand(?:ing)?|sit(?:ting)?|overnight|freez\\w*|room temperature|culture\\w*|batter.{0,40}(?:double|triple)|before baking)\\b/i.test(text);
    const kind = heatIndex > passiveIndex
      ? "cook"
      : passiveIndex >= 0 || passiveAnywhere
        ? "passive"
        : "prep";
    entries.push({ minutes, kind });
  }
  return entries;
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

  for (const section of recipe.instruction || []) {
    const sectionSteps = Array.isArray(section?.steps) ? section.steps.map(String) : [];
    const hasPressurePotAlternatives =
      sectionSteps.some((step) => /pressure cooker/i.test(step)) &&
      sectionSteps.some((step) => /regular pot/i.test(step));
    const alternativeCookDurations = [];

    for (const step of sectionSteps) {
      if (heatWords.test(step)) hasCookingMethod = true;
      const timed = timedSteps(step);
      for (const kind of ["cook", "prep"]) {
        const values = timed.filter((entry) => entry.kind === kind).map((entry) => entry.minutes);
        if (!values.length) continue;
        const alternativeMethods = /\\b(or|either|alternatively|option)\\b/i.test(step) ||
          /chicken.*lamb|lamb.*chicken/i.test(step);
        const duration = alternativeMethods ? Math.max(...values) : values.reduce((sum, value) => sum + value, 0);
        if (kind === "cook" && hasPressurePotAlternatives && /pressure cooker|regular pot/i.test(step)) {
          alternativeCookDurations.push(duration);
        } else if (kind === "cook") {
          cookDurations.push(duration);
        } else {
          prepDurations.push(duration);
        }
      }
    }
    if (alternativeCookDurations.length) {
      cookDurations.push(Math.max(...alternativeCookDurations));
    }
  }

  // Timed directions are stronger evidence than a generic total-time string.
  let prepTime = prepDurations.length
    ? Math.max(5, ...prepDurations)
    : Math.max(5, Math.min(45, 8 + Math.ceil(ingredients.length / 3) * 2));
  let cookTime = cookDurations.length
    ? Math.min(360, cookDurations.reduce((sum, value) => sum + value, 0))
    : hasCookingMethod
      ? Math.max(10, Math.min(90, 12 + Math.ceil(ingredients.length / 5) * 4))
      : 0;

  // Multiple alternative methods often repeat the same cooking time. Avoid
  // allowing the estimate to exceed a plausible active-time ceiling.
  const total = prepTime + cookTime;
  if (total > 360) {
    const scale = 360 / total;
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
  const previouslyEstimated = recipe.timeIsEstimated === true;
  if (!missingPrep && !missingCook && !previouslyEstimated) continue;

  const estimateValues = estimate(recipe);
  if (missingPrep || previouslyEstimated) recipe.prepTime = estimateValues.prepTime;
  if (missingCook || previouslyEstimated) recipe.cookTime = estimateValues.cookTime;
  recipe.timeIsEstimated = true;

  if (write) {
    fs.writeFileSync(file, JSON.stringify(recipe, null, 2) + "\n");
    updated++;
  }
}

console.log("Recipe time estimate scan complete.");
console.log("Recipes scanned: " + scanned);
console.log("Recipes updated: " + updated + (write ? "" : " (dry run; pass --write to save)"));
console.log("Files skipped: " + skipped);
