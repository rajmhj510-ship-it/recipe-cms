// Review all cookbook recipe records, including total-time consistency and image provenance.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("content/cookbook/data");
const imageRoot = path.resolve("public/cookbook/images");
const shouldFix = process.argv.includes("--fix");
const files = [];
const findings = [];
const ids = new Map();
const titles = new Map();

function visit(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) visit(full);
    else if (entry.isFile() && entry.name.endsWith(".json")) files.push(full);
  }
}
function note(file, level, code, detail) {
  findings.push({ file: path.relative(process.cwd(), file), level, code, detail });
}
function cleanString(value, file, location) {
  if (typeof value !== "string") return value;
  const cleaned = value.trim().replace(/\r\n?/g, "\n");
  if (cleaned !== value) note(file, "fixed", "trimmed-whitespace", location);
  return cleaned;
}
function cleanTextArray(items, file, location) {
  if (!Array.isArray(items)) return items;
  const seen = new Set();
  const output = [];
  for (const [index, raw] of items.entries()) {
    if (typeof raw !== "string") {
      note(file, "review", "non-string-list-item", location + "[" + index + "]");
      output.push(raw);
      continue;
    }
    const value = cleanString(raw, file, location + "[" + index + "]");
    if (!value || /^(n\/?a|none|null|undefined|tbd|todo|test|lorem ipsum)$/i.test(value)) {
      note(file, "fixed", "removed-empty-or-placeholder", location + "[" + index + "]");
      continue;
    }
    const key = value.toLocaleLowerCase();
    if (seen.has(key)) {
      note(file, "fixed", "removed-exact-duplicate", location + "[" + index + "]");
      continue;
    }
    seen.add(key);
    output.push(value);
  }
  return output;
}
function parseTotalMinutes(value) {
  const pattern = /(\d+(?:\.\d+)?)(?:\s*[–-]\s*(\d+(?:\.\d+)?))?\s*(hours?|hrs?|hr|h|minutes?|mins?|min)\b/gi;
  const matches = [...String(value).matchAll(pattern)];
  if (!matches.length) return null;
  return matches.reduce((total, match) => {
    const amount = match[2]
      ? (Number(match[1]) + Number(match[2])) / 2
      : Number(match[1]);
    return total + (/^(hours?|hrs?|hr|h)$/i.test(match[3]) ? amount * 60 : amount);
  }, 0);
}
function recipeFiles() {
  return files.filter((file) => path.relative(root, file).split(path.sep).length > 1);
}

visit(root);
let scanned = 0;
let changed = 0;
for (const file of recipeFiles()) {
  let recipe;
  try {
    recipe = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    note(file, "error", "invalid-json", error.message);
    continue;
  }
  if (!recipe || Array.isArray(recipe) || typeof recipe !== "object") {
    note(file, "error", "invalid-recipe-root", "Expected a JSON object.");
    continue;
  }
  if (typeof recipe.title !== "string" || !recipe.title.trim()) {
    note(file, "error", "missing-title", "Recipe title is missing.");
    continue;
  }
  scanned++;
  const original = JSON.stringify(recipe);
  for (const field of ["title", "description", "category", "time", "difficulty", "image"]) {
    if (typeof recipe[field] === "string") recipe[field] = cleanString(recipe[field], file, field);
  }

  const required = ["description", "category", "time", "difficulty", "image", "ingredients", "instruction"];
  for (const field of required) {
    if (!(field in recipe) || recipe[field] === null || recipe[field] === "") {
      note(file, "review", "missing-required-field", field);
    }
  }
  if (typeof recipe.description === "string" && recipe.description.length < 50) {
    note(file, "review", "short-description", recipe.description.length + " characters");
  }
  if (typeof recipe.category === "string" && !recipe.category.trim()) {
    note(file, "review", "empty-category", "No cuisine/category value.");
  }
  if (typeof recipe.difficulty === "string") {
    const normalized = recipe.difficulty.toLowerCase();
    const standard = { easy: "Easy", medium: "Medium", hard: "Hard" }[normalized];
    if (!standard) note(file, "review", "nonstandard-difficulty", recipe.difficulty);
    else recipe.difficulty = standard;
  }
  if (typeof recipe.time === "string" && !/\d/.test(recipe.time)) {
    note(file, "review", "unparseable-total-time", recipe.time);
  }
  const totalMinutes = typeof recipe.time === "string" ? parseTotalMinutes(recipe.time) : null;
  if (totalMinutes !== null && Number.isInteger(recipe.prepTime) &&
      Number.isInteger(recipe.cookTime) && totalMinutes + 60 < recipe.prepTime + recipe.cookTime) {
    note(file, "review", "total-time-shorter-than-prep-and-cook", "total=" +
      Math.round(totalMinutes) + " min; prep+cook=" + (recipe.prepTime + recipe.cookTime) + " min");
  }
  for (const field of ["prepTime", "cookTime"]) {
    if (recipe[field] === undefined || recipe[field] === null) continue;
    if (!Number.isInteger(recipe[field]) || recipe[field] < 0) {
      note(file, "review", "invalid-minute-value", field + "=" + String(recipe[field]));
    } else if (recipe[field] > 240) {
      note(file, "review", "unusually-high-active-time", field + "=" + recipe[field] + " minutes");
    }
  }
  if (recipe.timeIsEstimated === true &&
      !Number.isInteger(recipe.prepTime) && !Number.isInteger(recipe.cookTime)) {
    note(file, "review", "estimate-without-supported-active-time", "Estimated flag remains but no active duration is available.");
  }
  if (recipe.timeIsEstimated !== true && (recipe.prepTime !== undefined || recipe.cookTime !== undefined)) {
    note(file, "review", "timing-provenance-unclear", "Numeric times exist without timeIsEstimated=true.");
  }

  if (Array.isArray(recipe.ingredients)) {
    recipe.ingredients = recipe.ingredients.map((section, index) => {
      if (!section || typeof section !== "object" || Array.isArray(section)) {
        note(file, "review", "invalid-ingredient-section", String(index));
        return section;
      }
      section.title = cleanString(section.title, file, "ingredients[" + index + "].title");
      if (!section.title) {
        section.title = "Ingredients";
        note(file, "fixed", "defaulted-section-title", "ingredients[" + index + "]");
      }
      if (!Array.isArray(section.items)) {
        note(file, "review", "missing-ingredient-items", "ingredients[" + index + "]");
      } else {
        section.items = cleanTextArray(section.items, file, "ingredients[" + index + "].items");
      }
      return section;
    }).filter((section, index) => {
      const remove = section && Array.isArray(section.items) && section.items.length === 0;
      if (remove) note(file, "fixed", "removed-empty-ingredient-section", "ingredients[" + index + "]");
      return !remove;
    });
  } else note(file, "review", "invalid-ingredients", "Expected an array.");

  if (Array.isArray(recipe.instruction)) {
    recipe.instruction = recipe.instruction.map((section, index) => {
      if (!section || typeof section !== "object" || Array.isArray(section)) {
        note(file, "review", "invalid-instruction-section", String(index));
        return section;
      }
      section.title = cleanString(section.title, file, "instruction[" + index + "].title");
      if (!section.title) {
        section.title = "Instructions";
        note(file, "fixed", "defaulted-section-title", "instruction[" + index + "]");
      }
      if (!Array.isArray(section.steps)) {
        note(file, "review", "missing-instruction-steps", "instruction[" + index + "]");
      } else {
        section.steps = cleanTextArray(section.steps, file, "instruction[" + index + "].steps");
      }
      return section;
    }).filter((section, index) => {
      const remove = section && Array.isArray(section.steps) && section.steps.length === 0;
      if (remove) note(file, "fixed", "removed-empty-instruction-section", "instruction[" + index + "]");
      return !remove;
    });
  } else note(file, "review", "invalid-instructions", "Expected an array.");

  if (recipe.servingSuggestions && typeof recipe.servingSuggestions === "object") {
    recipe.servingSuggestions.title = cleanString(recipe.servingSuggestions.title, file, "servingSuggestions.title");
    if (Array.isArray(recipe.servingSuggestions.items)) {
      recipe.servingSuggestions.items = cleanTextArray(recipe.servingSuggestions.items, file, "servingSuggestions.items");
      if (recipe.servingSuggestions.items.length === 0) {
        delete recipe.servingSuggestions;
        note(file, "fixed", "removed-empty-serving-suggestions", "servingSuggestions");
      }
    }
  } else if (recipe.servingSuggestions !== undefined) {
    note(file, "review", "invalid-serving-suggestions", "Expected an object.");
  }
  if (Array.isArray(recipe.chefTips)) {
    recipe.chefTips = cleanTextArray(recipe.chefTips, file, "chefTips");
    if (recipe.chefTips.length === 0) {
      delete recipe.chefTips;
      note(file, "fixed", "removed-empty-chef-tips", "chefTips");
    }
  } else if (recipe.chefTips !== undefined) {
    note(file, "review", "invalid-chef-tips", "Expected an array.");
  }

  if (typeof recipe.image === "string" && recipe.image) {
    if (recipe.image.endsWith("placeholder.png")) {
      note(file, "review", "placeholder-image", recipe.image);
    }
    const normalized = recipe.image.replace(/\\/g, "/").replace(/^\/+/, "");
    let relative = normalized;
    if (relative.startsWith("assets/images/")) {
      relative = relative.slice("assets/images/".length);
    } else if (relative.startsWith("cookbook/images/")) {
      relative = relative.slice("cookbook/images/".length);
    } else if (relative.startsWith("public/cookbook/images/")) {
      relative = relative.slice("public/cookbook/images/".length);
    }
    const imagePath = path.resolve(imageRoot, relative);
    if (!imagePath.startsWith(imageRoot + path.sep) || !fs.existsSync(imagePath)) {
      note(file, "review", "missing-or-unsafe-image", recipe.image);
    } else {
      recipe.image = normalized;
    }
  }

  if (recipe.id !== undefined) {
    if (!Number.isInteger(recipe.id)) note(file, "review", "noninteger-source-id", String(recipe.id));
    const key = String(recipe.id);
    if (ids.has(key)) note(file, "review", "duplicate-source-id", ids.get(key) + " and " + path.relative(process.cwd(), file));
    else ids.set(key, path.relative(process.cwd(), file));
  }
  const titleKey = recipe.title.trim().toLocaleLowerCase();
  if (titles.has(titleKey)) note(file, "review", "duplicate-title", titles.get(titleKey) + " and " + path.relative(process.cwd(), file));
  else titles.set(titleKey, path.relative(process.cwd(), file));

  if (shouldFix && JSON.stringify(recipe) !== original) {
    fs.writeFileSync(file, JSON.stringify(recipe, null, 2) + "\n");
    changed++;
  }
}

const counts = {};
for (const item of findings) counts[item.level + ":" + item.code] = (counts[item.level + ":" + item.code] || 0) + 1;
const report = [
  "# Cookbook JSON review",
  "",
  "- Recipe records scanned: " + scanned,
  "- JSON files found: " + files.length,
  "- Files changed by safe cleanup: " + changed,
  "- Findings: " + findings.length,
  "",
  "## Finding counts",
  "",
  ...Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)).map(([key, count]) => "- " + key + ": " + count),
  "",
  "## Findings",
  "",
  ...findings.map((item) => "- **" + item.level.toUpperCase() + " — " + item.code + "** `" + item.file + "`: " + item.detail),
  "",
  "## Review policy",
  "",
  "The completion pass fills missing descriptions from the recipe's own ingredients and method, estimates missing difficulty from recipe complexity, fills missing total-time strings from explicitly estimated prep/cook values, normalizes numeric source IDs, removes colliding IDs, and corrects image paths only when a matching repository image exists. Mechanical cleanup handles whitespace, difficulty capitalization, blank/placeholder list items, exact duplicate list items within one section, and empty optional sections. Recipes may omit active prep or cook timing when no reliable timed instruction cue exists; generated fields without support are removed and recipes with no supported active timing are left unestimated. Remaining content gaps, unusually long active-time estimates, and placeholder photography are reported rather than silently guessed.",
  "",
];
const reportPath = path.resolve("docs/cookbook-data-review.md");
fs.mkdirSync(path.dirname(reportPath), { recursive: true });
fs.writeFileSync(reportPath, report.join("\n"));
console.log("Recipe records scanned: " + scanned);
console.log("Files changed: " + changed);
console.log("Findings: " + findings.length);
console.log(JSON.stringify(counts, null, 2));
