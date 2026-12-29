import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "recipe-ingredient-order-"));
try {
  const cuisineDir = path.join(tempRoot, "indian");
  fs.mkdirSync(cuisineDir, { recursive: true });
  const fixture = path.join(cuisineDir, "fixture.json");
  fs.writeFileSync(fixture, JSON.stringify({
    id: 999901, title: "Ingredient order fixture",
    ingredients: [{ title: "Base", items: [
      "Vegetable oil 2 tbsp", "salt, to taste", "1 tsp cumin seeds",
      "Fresh coriander leaves, for garnish", "Chicken 500 g",
      "325 ml (1 ⅓ cups) warm water", "1 tsp cornflour mixed with 1 tbsp water",
      "About 4 cups neutral oil, or enough for deep-frying",
      "1 whole chicken (about 1.2–1.5 kg), cut into 8–10 pieces",
      "1 whole chicken (about 1.2 kg), cut into 8–10 pieces",
    ] }],
  }));
  const before = fs.readFileSync(fixture, "utf8");
  const result = spawnSync(process.execPath, [path.resolve("scripts/audit-cookbook-ingredient-order.mjs")], {
    cwd: process.cwd(), env: { ...process.env, COOKBOOK_DATA_DIR: tempRoot }, encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /reviewed 1 recipes and 10 ingredient entries/);
  assert.match(result.stdout, /Potential name-first quantity entries for manual review: 2/);
  assert.match(result.stdout, /Vegetable oil 2 tbsp/);
  assert.match(result.stdout, /Chicken 500 g/);
  for (const expectedNotToFlag of [
    "salt, to taste", "1 tsp cumin seeds", "Fresh coriander leaves, for garnish",
    "325 ml (1 ⅓ cups) warm water", "1 tsp cornflour mixed with 1 tbsp water",
    "About 4 cups neutral oil, or enough for deep-frying",
    "1 whole chicken (about 1.2–1.5 kg), cut into 8–10 pieces",
    "1 whole chicken (about 1.2 kg), cut into 8–10 pieces",
  ]) assert.doesNotMatch(result.stdout, new RegExp(expectedNotToFlag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.equal(fs.readFileSync(fixture, "utf8"), before, "audit must not modify recipe data");
  console.log("Ingredient-order audit flags trailing name-first quantities, ignores quantity-first/compound measurements, and leaves recipe files unchanged.");
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
