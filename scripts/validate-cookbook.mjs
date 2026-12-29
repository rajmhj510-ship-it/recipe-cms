import fs from "node:fs";
import path from "node:path";

const dataRoot = path.resolve(
  process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data",
);
const imageRoot = path.resolve(
  process.env.COOKBOOK_IMAGE_DIR ?? "public/cookbook/images",
);
const fix = process.argv.includes("--fix");
const errors = [];
const warnings = [];
const ingredientFormatErrors = [];
let recipeCount = 0;
let indexCount = 0;
let repairedCount = 0;
let incompleteCount = 0;

function walk(directory) {
  if (!fs.existsSync(directory)) {
    errors.push(`Missing cookbook data directory: ${path.relative(process.cwd(), directory)}`);
    return [];
  }

  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return walk(fullPath);
      return entry.isFile() && entry.name.endsWith(".json") ? [fullPath] : [];
    });
}

function findDuplicateJsonKeys(source) {
  const duplicates = [];
  const stack = [];
  let index = 0;
  let line = 1;

  function advance() {
    if (source[index] === "\n") line++;
    index++;
  }

  function finishValue() {
    const parent = stack.at(-1);
    if (parent?.type === "object" && parent.state === "value") {
      parent.state = "commaOrEnd";
    } else if (parent?.type === "array" && parent.state === "valueOrEnd") {
      parent.state = "commaOrEnd";
    }
  }

  while (index < source.length) {
    const character = source[index];
    if (/\s/.test(character)) {
      advance();
      continue;
    }

    if (character === '"') {
      const start = index;
      const keyLine = line;
      advance();
      while (index < source.length) {
        if (source[index] === "\\") {
          advance();
          if (index < source.length) advance();
          continue;
        }
        if (source[index] === '"') {
          advance();
          break;
        }
        advance();
      }

      const value = JSON.parse(source.slice(start, index));
      const context = stack.at(-1);
      if (context?.type === "object" && context.state === "keyOrEnd") {
        if (context.keys.has(value)) {
          duplicates.push({ key: value, line: keyLine });
        } else {
          context.keys.add(value);
        }
        context.state = "colon";
      } else {
        finishValue();
      }
      continue;
    }

    if (character === "{" || character === "[") {
      finishValue();
      stack.push(
        character === "{"
          ? { type: "object", state: "keyOrEnd", keys: new Set() }
          : { type: "array", state: "valueOrEnd" },
      );
      advance();
      continue;
    }

    if (character === "}" || character === "]") {
      stack.pop();
      advance();
      finishValue();
      continue;
    }

    const context = stack.at(-1);
    if (character === ":" && context?.type === "object" && context.state === "colon") {
      context.state = "value";
      advance();
      continue;
    }

    if (character === ",") {
      if (context?.type === "object") context.state = "keyOrEnd";
      else if (context?.type === "array") context.state = "valueOrEnd";
      advance();
      continue;
    }

    while (index < source.length && !/[\s,}\]]/.test(source[index])) advance();
    finishValue();
  }

  return duplicates;
}

function validateImage(image, file) {
  if (typeof image !== "string" || !image.trim()) return;

  const label = path.relative(process.cwd(), file);
  if (/placeholder/i.test(path.basename(image))) {
    errors.push(`${label}: placeholder images are not allowed; add a real recipe image under public/cookbook/images/`);
    return;
  }
  if (/^https?:\/\//i.test(image)) {
    errors.push(`${label}: external image URLs are not allowed; use a local file under public/cookbook/images/`);
    return;
  }

  let relative;
  if (image.startsWith("/cookbook/images/")) {
    relative = image.slice("/cookbook/images/".length);
  } else {
    errors.push(`${label}: image path must use the canonical "/cookbook/images/..." URL (${image})`);
    return;
  }

  const segments = relative.split("/");
  if (segments.some((segment) => segment === ".." || segment === ".")) {
    errors.push(`${label}: image path must not contain traversal segments (${image})`);
    return;
  }

  const resolved = path.resolve(imageRoot, relative);
  if (
    !resolved.startsWith(imageRoot + path.sep) ||
    !fs.existsSync(resolved) ||
    !fs.statSync(resolved).isFile()
  ) {
    errors.push(`${label}: image file not found at public/cookbook/images/${relative}`);
    return;
  }

  const realImageRoot = fs.realpathSync(imageRoot);
  const realResolved = fs.realpathSync(resolved);
  const realRelative = path.relative(realImageRoot, realResolved);
  if (
    realRelative === ".." ||
    realRelative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(realRelative)
  ) {
    errors.push(`${label}: image symlink must resolve inside public/cookbook/images/ (${image})`);
  }
}

function validateIngredientFormatting(recipe, label) {
  const quantityAfterName = /^[\p{L}][^–—:]{0,80}?(?:\s*[–—:,]\s*|\s+)(?=(?:\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?|\d+\s+\d+\/\d+|\d+\/\d+|[¼½¾⅓⅔⅛⅜⅝⅞])(?:\s|$))/iu;
  const quantityFirstLeadIn = /^(?:about|approximately|approx\.?|around|roughly|optional\s*:|or substitute with\s*:|juice of\b|zest of\b|finely grated zest of\b|a few\b|few\b|a pinch\b|a handful\b)/i;
  const amountPhraseAfterName = /^[\p{L}][^–—:]{0,80}\s+[–—:]\s*(?:to taste\b|as needed\b|as required\b|for (?:serving|garnish|frying|cooking)\b|a pinch\b|a few\b|a handful\b)/i;

  (recipe.ingredients ?? []).forEach((section, sectionIndex) => {
    if (!section || !Array.isArray(section.items)) return;
    section.items.forEach((item, itemIndex) => {
      if (typeof item === "string" && !quantityFirstLeadIn.test(item.trim()) && !/^water,\s*enough to cover\b/i.test(item.trim()) && !/\b\d+\s*:\s*\d+\b/.test(item.trim()) && (quantityAfterName.test(item.trim()) || amountPhraseAfterName.test(item.trim()))) {
        ingredientFormatErrors.push(
          `${label}: ingredient ${sectionIndex + 1}.${itemIndex + 1} uses name-first formatting ("${item}"); use quantity-first formatting (for example, "1 tbsp salt").`,
        );
      }
    });
  });
}

function sectionTitle(field, index) {
  return `${field === "ingredients" ? "Ingredients" : "Instructions"}${index ? ` ${index + 1}` : ""}`;
}

function normalizeSections(recipe, field, childField, label) {
  let sections = recipe[field];
  if (!Array.isArray(sections)) {
    warnings.push(`${label}: added an empty "${field}" list; recipe content still needs editorial completion.`);
    sections = [];
    recipe[field] = sections;
  }

  sections.forEach((section, index) => {
    if (!section || typeof section !== "object" || Array.isArray(section)) {
      warnings.push(`${label}: "${field}[${index}]" could not be repaired automatically.`);
      return;
    }

    if (typeof section.title !== "string" || !section.title.trim()) {
      section.title = sectionTitle(field, index);
      warnings.push(`${label}: supplied the default title "${section.title}" for ${field}[${index}].`);
    } else {
      section.title = section.title.trim();
    }

    if (!Array.isArray(section[childField])) {
      section[childField] = [];
      warnings.push(`${label}: added an empty "${field}[${index}].${childField}" list; no recipe content was invented.`);
    }

    const originalItems = section[childField];
    section[childField] = originalItems
      .map((item) => typeof item === "string" ? item.trim() : "")
      .filter(Boolean);
    if (section[childField].length !== originalItems.length) {
      warnings.push(`${label}: removed blank or invalid values from "${field}[${index}].${childField}".`);
    }
  });

  if (sections.length === 0 || sections.every((section) =>
    !section || typeof section !== "object" || !Array.isArray(section[childField]) || section[childField].length === 0
  )) {
    warnings.push(`${label}: "${field}" is incomplete and needs recipe content before publication.`);
    return true;
  }
  return false;
}

for (const file of walk(dataRoot)) {
  let recipe;
  let raw;
  const label = path.relative(process.cwd(), file);
  try {
    raw = fs.readFileSync(file, "utf8");
    recipe = JSON.parse(raw);
  } catch (error) {
    errors.push(`${path.relative(process.cwd(), file)}: invalid JSON (${error.message})`);
    continue;
  }

  const duplicateKeys = findDuplicateJsonKeys(raw);
  if (duplicateKeys.length) {
    for (const duplicate of duplicateKeys) {
      errors.push(label + ': duplicate JSON object key "' + duplicate.key + '" at line ' + duplicate.line + '; each object key must appear only once.');
    }
    continue;
  }

  if (Array.isArray(recipe)) {
    indexCount++;
    continue;
  }
  if (!recipe || typeof recipe !== "object") {
    errors.push(`${label}: expected a recipe object or an index array`);
    continue;
  }
  if (typeof recipe.title !== "string" || !recipe.title.trim()) {
    errors.push(`${label}: recipe object must include a non-empty "title"`);
    continue;
  }

  recipeCount++;
  if (Object.hasOwn(recipe, "yield")) {
    errors.push(`${label}: unsupported "yield" field; use "servings" for numeric servings or a text yield label.`);
  }
  const originalRecipe = JSON.stringify(recipe);
  let repaired = false;
  let incomplete = false;

  if (typeof recipe.category !== "string" || !recipe.category.trim()) {
    const relativeDirectory = path.relative(dataRoot, path.dirname(file));
    const cuisine = relativeDirectory.split(path.sep)[0];
    const inferred = cuisine && cuisine !== "."
      ? cuisine.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
      : "Uncategorized";
    recipe.category = inferred;
    repaired = true;
    warnings.push(`${label}: inferred category "${inferred}" from its cookbook folder.`);
  } else {
    recipe.category = recipe.category.trim();
  }

  if (typeof recipe.image !== "string" || !recipe.image.trim()) {
    errors.push(`${label}: every recipe must include a local image path`);
  }
  if (recipe.image !== undefined && typeof recipe.image !== "string") {
    errors.push(`${label}: "image" must be a string when provided`);
  }
  validateImage(recipe.image, file);
  incomplete = normalizeSections(recipe, "ingredients", "items", label) || incomplete;
  validateIngredientFormatting(recipe, label);
  incomplete = normalizeSections(recipe, "instruction", "steps", label) || incomplete;

  if (recipe.chefTips !== undefined &&
      (!Array.isArray(recipe.chefTips) || recipe.chefTips.some((tip) => typeof tip !== "string" || !tip.trim()))) {
    warnings.push(`${label}: "chefTips" contains values that need editorial cleanup.`);
  }

  if (incomplete) incompleteCount++;
  if (JSON.stringify(recipe) !== originalRecipe) repaired = true;
  if (fix && repaired) {
    fs.writeFileSync(file, `${JSON.stringify(recipe, null, 2)}\n`);
    repairedCount++;
  }
}

console.log(`Reviewed ${recipeCount} recipe records and ${indexCount} non-recipe/index JSON files.`);
if (warnings.length) {
  console.warn(`\nCookbook needs attention (${warnings.length} warning(s); ${incompleteCount} incomplete recipe(s)):`);
  for (const warning of warnings) console.warn(`- ${warning}`);
}
if (fix) console.log(`Automatically repaired ${repairedCount} recipe file(s).`);
else console.log("Run `npm run cookbook:fix` for safe metadata/structure repairs; ingredient quantity order must be corrected manually.");

if (ingredientFormatErrors.length) {
  console.error(`\nIngredient formatting failed with ${ingredientFormatErrors.length} issue(s):`);
  for (const issue of ingredientFormatErrors) console.error(`- ${issue}`);
  process.exitCode = 1;
}

if (errors.length || ingredientFormatErrors.length) {
  console.error(`\nCookbook validation found ${errors.length + ingredientFormatErrors.length} blocking issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("Cookbook validation passed. Incomplete recipes are flagged for review, not rejected.");
}