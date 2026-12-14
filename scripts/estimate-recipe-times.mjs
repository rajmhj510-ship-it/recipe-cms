import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data");
const write = process.argv.includes("--write");
const heatWords = /\b(bake|roast|fry|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|pressure cook|air[- ]?fry|microwave|reduce\w*)\b/i;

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
  const hasAction = /\b(cook|boil|simmer|fry|bake|roast|steam|heat|stir|mix|add|soak|marinat|rest|refrigerat|chill|knead|grind|blend|drain|infuse)\w*\b/i.test(text);
  if ((text.includes("→") || text.includes("->")) && !hasAction) return entries;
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
    const after = text.slice(match.index + match[0].length);
    const heatIndex = lastCueIndex(before, /\b(bake|roast|fry|deep[- ]?fry|simmer|boil|grill|broil|steam|poach|sear|saute|sauté|toast|cook|pressure cook|air[- ]?fry|microwave|reduce\w*)\b/i);
    const passiveIndex = lastCueIndex(before, /\b(soak\w*|marinat\w*|refrigerat\w*|fridge|chill\w*|cool\w*|rest(?:ed|ing)?|rise\w*|proof\w*|ferment\w*|drain\w*|stand(?:ing)?|sit(?:ting)?|overnight|freez\w*|room temperature|culture\w*|doubles?|triples?|dehydrat\w*|drying)\b/i);
    const passiveFollowUp =
      (/\bbefore\s+(?:baking|cooking)\b/i.test(after) &&
        /\b(rise\w*|proof\w*|ferment\w*|rest(?:ed|ing)?)\b/i.test(after)) ||
      /\bbatter.{0,40}(?:double|triple)/i.test(after);
    const bestBeforeWindow = /\bbest consumed within\b/i.test(before);
    const kind = bestBeforeWindow || passiveFollowUp || passiveIndex >= heatIndex && passiveIndex >= 0
      ? "passive"
      : heatIndex >= 0 ? "cook" : "prep";
    entries.push({ minutes, kind });
  }
  return entries;
}

function parseTotalMinutes(value) {
  if (typeof value !== "string") return null;
  const pattern = /(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|hr|h|minutes?|mins?|min)\b/gi;
  const matches = [...value.matchAll(pattern)];
  if (!matches.length) return null;
  return matches.reduce((total, match) => {
    const amount = match[2]
      ? (Number(match[1]) + Number(match[2])) / 2
      : Number(match[1]);
    return total + (/^(hours?|hrs?|hr|h)$/i.test(match[3]) ? amount * 60 : amount);
  }, 0);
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
  const optionSections = (recipe.instruction || []).filter((section) =>
    /\boption\s+[a-z0-9]+\b|\balternative\s+(?:method|option)\b/i.test(String(section?.title ?? ""))
  );
  const hasAlternativeSections = optionSections.length > 1;
  const alternativeSectionDurations = [];
  let hasCookingMethod = false;

  for (const section of recipe.instruction || []) {
    const sectionSteps = Array.isArray(section?.steps) ? section.steps.map(String) : [];
    const isAlternativeSection =
      hasAlternativeSections &&
      /\boption\s+[a-z0-9]+\b|\balternative\s+(?:method|option)\b/i.test(String(section?.title ?? ""));
    const hasPressurePotAlternatives =
      sectionSteps.some((step) => /pressure cooker/i.test(step)) &&
      sectionSteps.some((step) => /regular pot/i.test(step));
    const alternativeCookDurations = [];
    let alternativeSectionDuration = 0;

    for (const step of sectionSteps) {
      if (heatWords.test(step)) hasCookingMethod = true;
      const timed = timedSteps(step);
      for (const kind of ["cook", "prep"]) {
        const values = timed.filter((entry) => entry.kind === kind).map((entry) => entry.minutes);
        if (!values.length) continue;
        const alternativeMethods = /\b(or|either|alternatively|option)\b/i.test(step) ||
          /chicken.*lamb|lamb.*chicken/i.test(step);
        // For mutually exclusive cooking methods, use the longer duration so the estimate does not understate the time a user may need.
        const duration = alternativeMethods ? Math.max(...values) : values.reduce((sum, value) => sum + value, 0);
        if (kind === "cook" && isAlternativeSection) {
          alternativeSectionDuration += duration;
        } else if (kind === "cook" && hasPressurePotAlternatives && /pressure cooker|regular pot/i.test(step)) {
          alternativeCookDurations.push(duration);
        } else if (kind === "cook") {
          cookDurations.push(duration);
        } else {
          prepDurations.push(duration);
        }
      }
    }
    if (isAlternativeSection && alternativeSectionDuration > 0) {
      alternativeSectionDurations.push(alternativeSectionDuration);
    }
    if (alternativeCookDurations.length) {
      cookDurations.push(Math.max(...alternativeCookDurations));
    }
  }

  if (alternativeSectionDurations.length) {
    cookDurations.push(Math.max(...alternativeSectionDurations));
  }

  // Timed directions are stronger evidence than a generic total-time string.
  // Preparation steps are normally sequential; sum their timed durations
  // after each step has already collapsed mutually exclusive alternatives.
  let prepTime = prepDurations.length
    ? Math.max(5, prepDurations.reduce((sum, value) => sum + value, 0))
    : Math.max(5, Math.min(30, 5 + Math.ceil(ingredients.length / 4) * 2));
  let cookTime = cookDurations.length
    ? Math.min(360, cookDurations.reduce((sum, value) => sum + value, 0))
    : hasCookingMethod
      ? Math.max(5, Math.min(60, 8 + Math.ceil(ingredients.length / 8) * 3))
      : 0;

  // Do not let generated active-time components exceed the recipe's stated
  // total elapsed time. The total may also include passive activities.
  const total = prepTime + cookTime;
  const statedTotal = parseTotalMinutes(recipe.time);
  if (statedTotal !== null && total > statedTotal && total > 0) {
    const scale = statedTotal / total;
    prepTime = Math.max(0, Math.floor(prepTime * scale));
    cookTime = Math.max(0, Math.floor(cookTime * scale));
    while (prepTime + cookTime > statedTotal) {
      if (cookTime >= prepTime && cookTime > 0) cookTime--;
      else if (prepTime > 0) prepTime--;
      else break;
    }
  } else if (total > 360) {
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
