import fs from "node:fs";
import path from "node:path";

const root = path.resolve(
  process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data",
);
const write = process.argv.includes("--write");

const durationPattern =
  /(\d+(?:\.\d+)?)(?:\s*[-–]\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|hr|h|minutes?|mins?|min|m)\b/gi;
const heatPattern =
  /\b(bake|roast|fry|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|pressure cook|air[- ]?fry|microwave)\b/i;
const passivePattern =
  /\b(soak\w*|marinat\w*|refrigerat\w*|chill\w*|cool\w*|rest\w*|rise\w*|proof\w*|ferment\w*|drain\w*|stand\w*|overnight)\b/i;

function collectJson(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectJson(full);
    return entry.isFile() && entry.name.endsWith(".json") ? [full] : [];
  });
}

function lastCueIndex(text, pattern) {
  const matcher = new RegExp(pattern.source, pattern.flags.includes("g")
    ? pattern.flags
    : pattern.flags + "g");
  let last = -1;
  for (const match of text.matchAll(matcher)) last = match.index;
  return last;
}

function classifyDuration(text, index) {
  const before = text.slice(0, index);
  const heatIndex = lastCueIndex(before, heatPattern);
  const passiveIndex = lastCueIndex(before, passivePattern);
  if (passiveIndex > heatIndex) return "passive";
  if (heatIndex >= 0) return "cook";
  return "prep";
}

function timedSteps(text) {
  const entries = [];
  for (const match of text.matchAll(durationPattern)) {
    const amount = match[2]
      ? (Number(match[1]) + Number(match[2])) / 2
      : Number(match[1]);
    const unit = match[3].toLowerCase();
    const minutes = /^(hours?|hrs?|hr|h)$/.test(unit)
      ? Math.round(amount * 60)
      : Math.round(amount);
    if (!Number.isFinite(minutes) || minutes < 1 || minutes > 1440) continue;
    entries.push({ minutes, kind: classifyDuration(text, match.index) });
  }
  return entries;
}

function recipeSteps(recipe) {
  return (recipe.instruction || []).flatMap((section) =>
    Array.isArray(section?.steps)
      ? section.steps.map((step) =>
          (section.title ? section.title + ": " : "") + String(step))
      : [],
  );
}

function estimate(recipe) {
  const prepDurations = [];
  const cookDurations = [];

  for (const step of recipeSteps(recipe)) {
    const timed = timedSteps(step);
    for (const kind of ["cook", "prep"]) {
      const values = timed
        .filter((entry) => entry.kind === kind)
        .map((entry) => entry.minutes);
      if (!values.length) continue;
      const hasAlternatives =
        /\b(or|either|alternatively|option)\b/i.test(step);
      const duration = hasAlternatives
        ? Math.max(...values)
        : values.reduce((sum, value) => sum + value, 0);
      if (kind === "cook") cookDurations.push(duration);
      if (kind === "prep") prepDurations.push(duration);
    }
  }

  // Only explicit instruction timings are evidence. Ingredient-count and
  // cooking-method fallbacks are deliberately not used to invent durations.
  return {
    prepTime: prepDurations.length
      ? prepDurations.reduce((sum, value) => sum + value, 0)
      : null,
    cookTime: cookDurations.length
      ? cookDurations.reduce((sum, value) => sum + value, 0)
      : null,
  };
}

if (!fs.existsSync(root)) {
  throw new Error("Cookbook data directory not found: " + root);
}

let scanned = 0;
let updated = 0;
let skipped = 0;
let withoutReliableTiming = 0;

for (const file of collectJson(root)) {
  let recipe;
  try {
    recipe = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    skipped++;
    continue;
  }

  if (
    !recipe ||
    Array.isArray(recipe) ||
    typeof recipe !== "object" ||
    typeof recipe.title !== "string" ||
    !recipe.title.trim() ||
    !Array.isArray(recipe.instruction)
  ) {
    skipped++;
    continue;
  }

  scanned++;
  const values = estimate(recipe);
  const missingPrep =
    !Number.isInteger(recipe.prepTime) || recipe.prepTime < 0;
  const missingCook =
    !Number.isInteger(recipe.cookTime) || recipe.cookTime < 0;
  let changed = false;

  if (missingPrep && values.prepTime !== null) {
    recipe.prepTime = values.prepTime;
    changed = true;
  }
  if (missingCook && values.cookTime !== null) {
    recipe.cookTime = values.cookTime;
    changed = true;
  }

  if (!changed) {
    if ((missingPrep || missingCook) && values.prepTime === null &&
        values.cookTime === null) {
      withoutReliableTiming++;
    }
    continue;
  }

  recipe.timeIsEstimated = true;
  if (write) {
    fs.writeFileSync(file, JSON.stringify(recipe, null, 2) + "\n");
    updated++;
  }
}

console.log("Recipe time estimate scan complete.");
console.log("Recipes scanned: " + scanned);
console.log(
  "Recipes updated: " + updated +
    (write ? "" : " (dry run; pass --write to save)"),
);
console.log("Recipes without reliable timing cues: " + withoutReliableTiming);
console.log("Files skipped: " + skipped);
