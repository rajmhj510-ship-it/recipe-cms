import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import os from "node:os";
import path from "node:path";

const root = mkdtempSync(path.join(os.tmpdir(), "cookbook-validator-test-"));
const dataRoot = path.join(root, "data");
const imageRoot = path.join(root, "images");
const cuisineRoot = path.join(dataRoot, "test");
const recipePath = path.join(cuisineRoot, "fixture.json");
const validatorPath = path.resolve("scripts/validate-cookbook.mjs");
const outsideImage = path.join(root, "outside.jpg");

mkdirSync(cuisineRoot, { recursive: true });
mkdirSync(imageRoot, { recursive: true });
writeFileSync(path.join(imageRoot, "valid.jpg"), "fixture");
writeFileSync(path.join(imageRoot, "placeholder.png"), "placeholder");
writeFileSync(outsideImage, "outside");
symlinkSync(outsideImage, path.join(imageRoot, "escape.jpg"));

const baseRecipe = {
  title: "Validator Fixture",
  category: "Test",
  image: "/cookbook/images/valid.jpg",
  ingredients: [{ title: "Ingredients", items: ["1 test item"] }],
  instruction: [{ title: "Method", steps: ["Cook the fixture."] }],
};

function validate(recipe, args = []) {
  writeFileSync(recipePath, JSON.stringify(recipe, null, 2));
  return spawnSync(process.execPath, [validatorPath, ...args], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: { ...process.env, COOKBOOK_DATA_DIR: dataRoot, COOKBOOK_IMAGE_DIR: imageRoot },
  });
}

function validateRaw(raw) {
  writeFileSync(recipePath, raw);
  return spawnSync(process.execPath, [validatorPath], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: { ...process.env, COOKBOOK_DATA_DIR: dataRoot, COOKBOOK_IMAGE_DIR: imageRoot },
  });
}

try {
  const valid = validate(baseRecipe);
  assert.equal(valid.status, 0, valid.stderr);
  assert.match(valid.stdout, /Cookbook validation passed/);
  console.log("PASS: complete recipes are accepted.");

  const duplicateRootRaw = JSON.stringify(baseRecipe, null, 2).replace(
    '"title": "Validator Fixture",',
    '"title": "Validator Fixture",\n  "title": "Duplicate title",',
  );
  const duplicateRoot = validateRaw(duplicateRootRaw);
  assert.equal(duplicateRoot.status, 1, duplicateRoot.stderr);
  assert.match(duplicateRoot.stderr, /duplicate JSON object key "title"/);
  console.log("PASS: duplicate root-level JSON keys are rejected.");

  const escapedDuplicateRaw = JSON.stringify(baseRecipe, null, 2).replace(
    '"title": "Validator Fixture",',
    '"title": "Validator Fixture",\\n  "ti\\\\u0074le": "Escaped duplicate title",',
  );
  const escapedDuplicate = validateRaw(escapedDuplicateRaw);
  assert.equal(escapedDuplicate.status, 1, escapedDuplicate.stderr);
  assert.match(escapedDuplicate.stderr, /duplicate JSON object key "title" at line 3/);
  console.log("PASS: escaped JSON key spellings are compared by their decoded key value.");

  const duplicateNestedRaw = JSON.stringify(baseRecipe, null, 2).replace(
    '"title": "Ingredients",',
    '"title": "Ingredients",\n      "title": "Duplicate section title",',
  );
  const duplicateNested = validateRaw(duplicateNestedRaw);
  assert.equal(duplicateNested.status, 1, duplicateNested.stderr);
  assert.match(duplicateNested.stderr, /duplicate JSON object key "title"/);
  console.log("PASS: duplicate nested JSON keys are rejected.");

  const legacyImage = validate({ ...baseRecipe, image: "assets/images/valid.jpg" });
  assert.equal(legacyImage.status, 1, legacyImage.stderr);
  assert.match(legacyImage.stderr, /canonical "\/cookbook\/images\//);
  console.log("PASS: non-canonical legacy image paths are rejected.");

  const unsupportedYield = validate({ ...baseRecipe, yield: "4 servings" });
  assert.equal(unsupportedYield.status, 1, unsupportedYield.stderr);
  assert.match(unsupportedYield.stderr, /unsupported "yield" field/);
  console.log("PASS: unsupported yield property is rejected in favour of the importer-supported servings field.");

  const inconsistentIngredientOrder = validate({
    ...baseRecipe,
    ingredients: [{ title: "Ingredients", items: ["Salt – 1 tbsp"] }],
  });
  assert.equal(inconsistentIngredientOrder.status, 1, inconsistentIngredientOrder.stderr);
  assert.match(inconsistentIngredientOrder.stderr, /Ingredient formatting failed/);
  assert.match(inconsistentIngredientOrder.stderr, /uses name-first formatting/);
  console.log("PASS: ingredient quantity-after-name formatting is flagged for editorial correction.");

  const quantityAfterNameWithoutDash = validate({
    ...baseRecipe,
    ingredients: [{ title: "Ingredients", items: ["Salt 1 tbsp", "Garlic 4–5 cloves"] }],
  });
  assert.equal(quantityAfterNameWithoutDash.status, 1, quantityAfterNameWithoutDash.stderr);
  assert.match(quantityAfterNameWithoutDash.stderr, /Ingredient formatting failed/);
  assert.match(quantityAfterNameWithoutDash.stderr, /uses name-first formatting/);
  console.log("PASS: name-first quantities without punctuation are flagged.");

  const quantityFirst = validate({
    ...baseRecipe,
    ingredients: [{ title: "Ingredients", items: ["1 tbsp salt", "4–5 garlic cloves", "Salt, to taste"] }],
  });
  assert.equal(quantityFirst.status, 0, quantityFirst.stderr);
  assert.doesNotMatch(quantityFirst.stderr, /uses name-first formatting/);
  console.log("PASS: quantity-first and unquantified seasoning entries are accepted.");
  const validQuantityFirstPhrases = validate({
    ...baseRecipe,
    ingredients: [{ title: "Ingredients", items: [
      "About 3–4 tbsp extra-virgin olive oil",
      "Juice of 1 lemon",
      "A few saffron strands, soaked in 1 tbsp warm milk",
      "Optional: 1 tsp MSG",
      "Water, enough to cover the eggs by about 2.5 cm",
      "Ghee and oil (50:50 mix), for shallow-frying",
      "OR substitute with: ½ tsp instant yeast + ¼ tsp sugar",
    ] }],
  });
  assert.equal(validQuantityFirstPhrases.status, 0, validQuantityFirstPhrases.stderr);
  assert.doesNotMatch(validQuantityFirstPhrases.stderr, /uses name-first formatting/);
  console.log("PASS: quantity-first qualifiers, juice/zest phrases, descriptive water, and ratios are not false positives.");
  const index = validate([{ category: "Test", file: "data/test.json" }]);
  assert.equal(index.status, 0, index.stderr);
  assert.match(index.stdout, /1 non-recipe\/index JSON files/);
  console.log("PASS: array-based cookbook indexes are accepted.");

  const missingTitle = validate({ ...baseRecipe, title: " " });
  assert.equal(missingTitle.status, 1);
  assert.match(missingTitle.stderr, /recipe object must include a non-empty "title"/);
  console.log("PASS: recipe objects without a usable title are rejected.");

  const invalidRoot = validate("not a recipe or index");
  assert.equal(invalidRoot.status, 1);
  assert.match(invalidRoot.stderr, /expected a recipe object or an index array/);
  console.log("PASS: primitive JSON values are rejected.");

  const missingImage = validate({ ...baseRecipe, image: undefined });
  assert.equal(missingImage.status, 1);
  assert.match(missingImage.stderr, /every recipe must include a local image path/);
  console.log("PASS: recipes without an image are rejected.");

  const remote = validate({ ...baseRecipe, image: "https://example.com/recipe.jpg" });
  assert.equal(remote.status, 1);
  assert.match(remote.stderr, /external image URLs are not allowed/);
  console.log("PASS: unsafe external image references remain blocked.");

  const placeholder = validate({ ...baseRecipe, image: "/cookbook/images/placeholder.png" });
  assert.equal(placeholder.status, 1);
  assert.match(placeholder.stderr, /placeholder images are not allowed/);
  console.log("PASS: placeholder cookbook images are rejected.");

  const traversal = validate({ ...baseRecipe, image: "/cookbook/images/../../outside.jpg" });
  assert.equal(traversal.status, 1);
  assert.match(traversal.stderr, /must not contain traversal segments/);
  console.log("PASS: image path traversal remains blocked.");

  const symlink = validate({ ...baseRecipe, image: "/cookbook/images/escape.jpg" });
  assert.equal(symlink.status, 1);
  assert.match(symlink.stderr, /image symlink must resolve inside/);
  console.log("PASS: image symlinks escaping the library remain blocked.");

  const incomplete = validate({
    ...baseRecipe,
    category: " ",
    ingredients: [{ title: " ", items: ["", 42] }],
    instruction: [],
  }, ["--fix"]);
  assert.equal(incomplete.status, 0, incomplete.stderr);
  assert.match(incomplete.stdout, /Automatically repaired 1 recipe file/);
  assert.match(incomplete.stdout, /passed.*not rejected/i);
  const repaired = JSON.parse(readFileSync(recipePath, "utf8"));
  assert.equal(repaired.category, "Test");
  assert.equal(repaired.ingredients[0].title, "Ingredients");
  assert.deepEqual(repaired.ingredients[0].items, []);
  assert.deepEqual(repaired.instruction, []);
  assert.match(incomplete.stderr, /needs recipe content before publication/);
  console.log("PASS: safe fields are repaired and missing recipe content is flagged, not rejected.");

  const missingSections = validate({ ...baseRecipe, ingredients: undefined, instruction: undefined });
  assert.equal(missingSections.status, 0, missingSections.stderr);
  assert.match(missingSections.stderr, /added an empty "ingredients" list/);
  assert.match(missingSections.stderr, /added an empty "instruction" list/);
  console.log("PASS: absent content sections are reported as editorial follow-ups.");
  console.log("All cookbook validator tests passed.");
} finally {
  rmSync(root, { recursive: true, force: true });
}