import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "recipe-time-estimator-"));
const data = path.join(root, "cookbook-data");
const category = path.join(data, "test");
fs.mkdirSync(category, { recursive: true });

const recipes = [
  {
    id: 1,
    title: "Sequential preparation and alternative cooking",
    time: "1 hr",
    ingredients: [{ title: "Ingredients", items: ["Flour", "Vegetables"] }],
    instruction: [{
      title: "Instructions",
      steps: [
        "Mix the marinade for 10 minutes.",
        "Knead the dough for 15 minutes.",
        "Bake for 20 minutes or fry for 8 minutes."
      ]
    }]
  },
  {
    id: 2,
    title: "Pressure cooker or regular pot",
    time: "2 hr",
    ingredients: [{ title: "Ingredients", items: ["Beans"] }],
    instruction: [{
      title: "Instructions",
      steps: [
        "Cook in a pressure cooker for 20 minutes.",
        "Alternatively, cook in a regular pot for 50 minutes."
      ]
    }]
  },
  {
    id: 3,
    title: "Alternative cooking sections",
    time: "1 hr",
    ingredients: [{ title: "Ingredients", items: ["Chicken"] }],
    instruction: [
      { title: "Cooking - Option A: Oven", steps: ["Roast for 25 minutes."] },
      { title: "Cooking - Option B: Skillet / Grill", steps: ["Cook for 5 minutes per side.", "Broil for 3 minutes."] }
    ]
  }
];

try {
  for (const recipe of recipes) {
    fs.writeFileSync(
      path.join(category, recipe.id + ".json"),
      JSON.stringify(recipe, null, 2) + "\n"
    );
  }

  execFileSync(
    process.execPath,
    [path.resolve("scripts/estimate-recipe-times.mjs"), "--write"],
    {
      cwd: process.cwd(),
      env: { ...process.env, COOKBOOK_DATA_DIR: data },
      stdio: "pipe"
    }
  );

  const first = JSON.parse(fs.readFileSync(path.join(category, "1.json"), "utf8"));
  assert.equal(first.prepTime, 25, "sequential preparation durations should be added");
  assert.equal(first.cookTime, 20, "mutually exclusive bake/fry durations should use the longer option");
  assert.equal(first.timeIsEstimated, true);

  const second = JSON.parse(fs.readFileSync(path.join(category, "2.json"), "utf8"));
  assert.equal(second.cookTime, 50, "pressure cooker/regular pot alternatives should use the longer option");
  assert.equal(second.timeIsEstimated, true);

  const third = JSON.parse(fs.readFileSync(path.join(category, "3.json"), "utf8"));
  assert.equal(third.cookTime, 25, "mutually exclusive cooking sections should use the longer method, not add both");
  assert.equal(third.timeIsEstimated, true);

  console.log("Recipe time estimator tests passed.");
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
