import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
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
writeFileSync(outsideImage, "outside");
symlinkSync(outsideImage, path.join(imageRoot, "escape.jpg"));

const baseRecipe = {
  title: "Validator Fixture",
  category: "Test",
  image: "assets/images/valid.jpg",
  ingredients: [{ title: "Ingredients", items: ["1 test item"] }],
  instruction: [{ title: "Method", steps: ["Cook the fixture."] }],
};

function validate(recipe) {
  writeFileSync(recipePath, JSON.stringify(recipe, null, 2));
  return spawnSync(process.execPath, [validatorPath], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: {
      ...process.env,
      COOKBOOK_DATA_DIR: dataRoot,
      COOKBOOK_IMAGE_DIR: imageRoot,
    },
  });
}

try {
  const valid = validate(baseRecipe);
  assert.equal(valid.status, 0, valid.stderr);
  assert.match(valid.stdout, /Cookbook JSON structure and referenced local images are valid/);
  console.log("PASS: valid local recipe image and sections are accepted.");

  const remote = validate({
    ...baseRecipe,
    image: "https://example.com/recipe.jpg",
  });
  assert.equal(remote.status, 1);
  assert.match(remote.stderr, /external image URLs are not allowed/);
  console.log("PASS: external image URLs are rejected.");

  const traversal = validate({
    ...baseRecipe,
    image: "assets/images/../../outside.jpg",
  });
  assert.equal(traversal.status, 1);
  assert.match(traversal.stderr, /must not contain traversal segments/);
  console.log("PASS: image path traversal is rejected.");

  const symlink = validate({
    ...baseRecipe,
    image: "assets/images/escape.jpg",
  });
  assert.equal(symlink.status, 1);
  assert.match(symlink.stderr, /image symlink must resolve inside/);
  console.log("PASS: image symlinks escaping the image library are rejected.");

  const invalidSections = validate({
    ...baseRecipe,
    ingredients: [{ title: "Ingredients", items: ["", 42] }],
  });
  assert.equal(invalidSections.status, 1);
  assert.match(invalidSections.stderr, /must be a non-empty string/);
  console.log("PASS: invalid ingredient values are rejected.");


  const missingIngredients = validate({ ...baseRecipe, ingredients: undefined });
  assert.equal(missingIngredients.status, 1);
  assert.match(missingIngredients.stderr, /"ingredients" must be a non-empty array/);
  console.log("PASS: recipes without ingredient sections are rejected.");

  const emptyInstructions = validate({ ...baseRecipe, instruction: [] });
  assert.equal(emptyInstructions.status, 1);
  assert.match(emptyInstructions.stderr, /"instruction" must be a non-empty array/);
  console.log("PASS: recipes without instruction sections are rejected.");

  const unnamedSection = validate({ ...baseRecipe, ingredients: [{ items: ["1 test item"] }] });
  assert.equal(unnamedSection.status, 1);
  assert.ok(unnamedSection.stderr.includes('"ingredients[0].title" must be a non-empty string'));
  console.log("PASS: unnamed recipe sections are rejected.");

  const emptySteps = validate({ ...baseRecipe, instruction: [{ title: "Method", steps: [] }] });
  assert.equal(emptySteps.status, 1);
  assert.ok(emptySteps.stderr.includes('"instruction[0].steps" must be a non-empty array'));
  console.log("PASS: empty instruction sections are rejected.");

  const missingSteps = validate({
    ...baseRecipe,
    instruction: [{ title: "Method" }],
  });
  assert.equal(missingSteps.status, 1);
  assert.ok(missingSteps.stderr.includes('"instruction[0].steps" must be a non-empty array'));
  console.log("PASS: instruction sections without steps are rejected.");

  const missingCategory = validate({ ...baseRecipe, category: " " });
  assert.equal(missingCategory.status, 1);
  assert.match(missingCategory.stderr, /recipe category must be a non-empty string/);
  console.log("PASS: recipes without a category are rejected.");
  console.log("All cookbook validator tests passed.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
