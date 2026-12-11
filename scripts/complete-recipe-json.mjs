// Complete safe metadata from recipe source content; never invent ingredients or instructions.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("content/cookbook/data");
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
  ["assets/images/turkish/adana-kebab.jpg", "assets/images/placeholder.png"],
  ["assets/images/turkish/iskender-kebab.jpg", "assets/images/placeholder.png"],
  ["assets/images/turkish/kunefe.jpg", "assets/images/placeholder.png"],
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
  let value = String(raw).trim();
  const quantity = /^\s*(?:\d+(?:\.\d+)?(?:\s*\/\s*\d+)?|[¼½¾⅓⅔⅛⅜⅝⅞]+)(?:\s*[–—-]\s*(?:\d+(?:\.\d+)?|[¼½¾⅓⅔⅛⅜⅝⅞]+))?\s*(?:cups?|tbsp|tablespoons?|tsp|teaspoons?|kg|g|grams?|ml|litres?|liters?|oz|lbs?|pounds?)?\s*/iu;
  value = value.replace(quantity, "");
  const parts = value.split(/\s+[–—]\s+/);
  if (parts.length > 1 && /^(?:\d|[¼½¾⅓⅔⅛⅜⅝⅞]|to taste|as needed|for serving|for garnish)/i.test(parts.slice(1).join(" — ").trim())) {
    value = parts[0];
  }
  value = value
    .replace(/\([^)]*\)/g, "")
    .replace(/,.*$/, "")
    .replace(/^\s*(?:(?:small|medium|large|fresh|dried|whole|boneless|skinless)\s+)*(?:cloves?|slices?|pieces?|stalks?|sprigs?|bunches?|heads?|medium|small|large)\s+/i, "")
    .replace(/^\s*(?:small|medium|large|fresh|dried|whole|boneless|skinless)\s+/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[,;: -]+|[,;: -]+$/g, "");
  return value ? value[0].toLowerCase() + value.slice(1) : "";
}
function generatedDescription(recipe) {
  const ingredients = (recipe.ingredients || []).flatMap((section) =>
    Array.isArray(section?.items) ? section.items : []);
  const names = [];
  for (const item of ingredients) {
    const name = cleanIngredient(item);
    const genericIngredients = new Set(["water", "salt", "oil", "vegetable oil", "neutral oil", "cooking oil"]);
    if (name && !genericIngredients.has(name.toLowerCase()) &&
        !names.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
      names.push(name);
    }
    if (names.length === 3) break;
  }
  if (!names.length) return null;
  const steps = stepList(recipe).join(" ").toLowerCase();
  const title = recipe.title.toLowerCase();
  const methods = [
    ["deep-frying", /\bdeep[- ]?fry\w*\b|\bdeep (?:kadhai|pan)\b|\b(?:immerse|immersed|immersing)\b.{0,24}\b(?:oil|fry)\b|\bfry\w*\b.{0,24}\b(?:hot )?oil\b/],
    ["stir-frying", /\bstir[- ]?fry\w*\b/],
    ["simmering", /\b(simmer\w*|stew\w*)\b/],
    ["roasting", /\broast\w*\b/],
    ["baking", /\bbake\w*\b/],
    ["steaming", /\bsteam\w*\b/],
    ["grilling", /\b(grill\w*|broil\w*)\b/],
    ["frying", /\b(deep[- ]?fry|shallow fry|fry\w*)\b/],
    ["boiling", /\bboil\w*\b/],
    ["infusing", /\binfus\w*\b/],
    ["kneading and proofing", /\b(knead\w*|proof\w*|ferment\w*|rise\w*)\b/],
    ["blending or pounding", /\b(blend\w*|puree|pound\w*)\b/],
    ["marinating", /\bmarinat\w*\b/],
    ["mixing", /\b(mix\w*|combin\w*|whisk\w*)\b/],
  ];
  const has = (pattern) => pattern.test(steps);
  const method = /\b(pizza|bread|cake|cookie|pie|tart|pastry|biscuit)\b/i.test(title) && has(/\bbake\w*\b/)
    ? "baking"
    : /\b(dal|curry|soup|stew|broth|gravy)\b/i.test(title) && has(/\b(simmer\w*|pressure cook|boil\w*)\b/)
      ? "slow simmering"
      : /\b(masala|seasoning|spice blend|spice mix|powder)\b/i.test(title) &&
        has(/\b(roast\w*|toast\w*)\b/) && has(/\b(grind\w*|powder\w*)\b/)
        ? "dry-roasting and grinding"
        : /\bdeep[- ]?fried?\b/i.test(title) ||
          has(/\bdeep[- ]?fry\w*\b|\bdeep (?:kadhai|pan)\b/)
          ? "deep-frying"
          : /\b(salad|raita)\b/i.test(title)
          ? "chopping and mixing"
          : /\b(chutney|pesto|paste)\b/i.test(title) && has(/\b(blend\w*|grind\w*|pound\w*)\b/)
            ? "blending"
            : /\b(stir[- ]?fry|pad\s+\w+|fried rice)\b/i.test(title) && has(/\b(stir[- ]?fry|wok)\b/)
              ? "stir-frying"
              : title.includes("momo") && has(/\bsteam\w*\b/)
                ? "steaming"
                : title.includes("dough") && has(/\b(knead\w*|proof\w*|ferment\w*|rise\w*)\b/)
                  ? "kneading and proofing"
                  : methods.find(([, pattern]) => pattern.test(steps))?.[0] || "combining and seasoning";

  const list = names.length === 1 ? names[0] :
    names.length === 2 ? names.join(" and ") :
    names[0] + ", " + names[1] + ", and " + names[2];
  const category = typeof recipe.category === "string" && recipe.category.trim()
    ? recipe.category.trim()
    : "regional";
  const article = /^[aeiou]/i.test(category) ? "an" : "a";
  return recipe.title + " is " + article + " " + category +
    " recipe featuring " + list + ". Its main technique is " + method + ".";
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
const ids = new Map();
for (const file of files) {
  let recipe;
  try { recipe = JSON.parse(fs.readFileSync(file, "utf8")); }
  catch { continue; }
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
for (const [id, group] of idGroups) {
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
  const relativeFile = path.relative(process.cwd(), file).replace(/\\\\/g, "/");
  const totalTimeCorrections = {
    "content/cookbook/data/indian/advanced-kitchen-king-masala.json": "Approx. 5 hr 45 min (estimated; includes drying)",
    "content/cookbook/data/italian/italian-seasoning.json": "12–24 hr (including resting)",
    "content/cookbook/data/indian/dal-makhani.json": "Approx. 3 hr 25 min (estimated; excludes overnight soaking)",
  };
  if (totalTimeCorrections[relativeFile] && recipe.time !== totalTimeCorrections[relativeFile]) {
    recipe.time = totalTimeCorrections[relativeFile];
    recipe.timeIsEstimated = true;
    entry.changed = true;
  }
  const generatedBefore = recipe.descriptionIsGenerated === true ||
    (typeof recipe.description === "string" && recipe.description.includes(" recipe featuring "));
  if (typeof recipe.description !== "string" || !recipe.description.trim() ||
      recipe.description.trim().length < 50 || generatedBefore) {
    const description = generatedDescription(recipe);
    if (description) {
      recipe.description = description;
      recipe.descriptionIsGenerated = true;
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
console.log("Descriptions added or expanded from recipe ingredients/method: " + descriptions);
console.log("Missing total-time strings filled from estimated active times: " + totalTimes);
console.log("Difficulty values normalized/inferred: " + difficulties);
console.log("Broken image references corrected: " + images);
console.log("Duplicate source IDs removed from colliding records: " + idsRemoved);
console.log("Mode: " + (fix ? "write" : "dry-run"));
