import fs from "node:fs";
import path from "node:path";

const dataRoot = path.resolve(process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data");
const candidates = [];
let recipeCount = 0;
let ingredientCount = 0;

// Conservative pattern: quantity must follow the ingredient name and end the entry.
// Quantity-first lines can contain secondary measurements near the end; exclude them.
const leadingQuantity = /^(?:about\\s+)?(?:\\d|[¼½¾⅓⅔⅛⅜⅝])/iu;
const trailingQuantity = /^.{2,90}?\s+(?:\d+(?:[.,]\d+)?|\d+\s*[-–]\s*\d+|\d+\s*\/\s*\d+|[¼½¾⅓⅔⅛⅜⅝])\s*(?:kg|g|mg|lb|lbs|oz|ml|l|lit(?:er|re)s?|tbsp|tsp|tablespoons?|teaspoons?|cups?|cloves?|pieces?|slices?|bunch(?:es)?|sprigs?|stalks?|cans?|packets?|pinches?)(?:\s*[.!])?$/iu;

function walk(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const fullPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return walk(fullPath);
      return entry.isFile() && entry.name.endsWith(".json") && path.dirname(fullPath) !== dataRoot ? [fullPath] : [];
    });
}

for (const file of walk(dataRoot)) {
  let recipe;
  try {
    recipe = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    console.error(`${path.relative(process.cwd(), file)}: invalid JSON (${error.message})`);
    process.exitCode = 1;
    continue;
  }
  if (!recipe || typeof recipe !== "object" || Array.isArray(recipe)) continue;
  recipeCount++;
  const relative = path.relative(process.cwd(), file);
  for (const section of Array.isArray(recipe.ingredients) ? recipe.ingredients : []) {
    for (const item of Array.isArray(section?.items) ? section.items : []) {
      if (typeof item !== "string" || !item.trim()) continue;
      ingredientCount++;
      const value = item.trim().replace(/^[-•]\s*/, "");
      if (/^(?:salt|pepper|water|oil|ghee|butter|sugar|flour|as needed|to taste|for garnish|optional)\b.*(?:to taste|as needed|for garnish|optional)?$/iu.test(value)) continue;
      if (!leadingQuantity.test(value) && trailingQuantity.test(value)) candidates.push({
        file: relative, title: recipe.title ?? path.basename(file),
        section: section.title ?? "Untitled section", item: value,
      });
    }
  }
}

console.log(`Ingredient-order audit reviewed ${recipeCount} recipes and ${ingredientCount} ingredient entries.`);
console.log(`Potential name-first quantity entries for manual review: ${candidates.length}.`);
for (const candidate of candidates) {
  console.log(`- ${candidate.file} [${candidate.title} / ${candidate.section}]: ${candidate.item}`);
}
console.log("Read-only audit: no recipe files were changed. Review each candidate before converting it to quantity-first format.");
