import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const root = mkdtempSync(path.join(os.tmpdir(), "recipe-time-estimator-"));
const data = path.join(root, "data");
mkdirSync(data, { recursive: true });

const recipes = [
  {
    title: "Timed momo",
    ingredients: [{ items: ["flour", "filling"] }],
    instruction: [
      { title: "Dough", steps: ["Mix dough for 20 minutes."] },
      { title: "Steaming", steps: ["Steam for 10–12 minutes."] },
    ],
  },
  {
    title: "Untimed curry",
    ingredients: [{ items: ["tomato", "spices"] }],
    instruction: [{ title: "Cooking", steps: ["Simmer until thick and fragrant."] }],
  },
  {
    title: "Passive dough",
    ingredients: [{ items: ["flour", "water"] }],
    instruction: [{ title: "Proofing", steps: ["Let rise for 2 hours."] }],
  },
  {
    title: "Ambiguous duration",
    ingredients: [{ items: ["water"] }],
    instruction: [{ title: "Method", steps: ["Wait for 15 minutes before serving."] }],
  },
  {
    title: "Marinating time",
    ingredients: [{ items: ["tofu"] }],
    instruction: [{ title: "Marinate", steps: ["Marinate for 2 hours."] }],
  },
  {
    title: "Editor timing",
    prepTime: 35,
    cookTime: 40,
    timeIsEstimated: false,
    ingredients: [{ items: ["rice"] }],
    instruction: [{ title: "Cooking", steps: ["Boil until done."] }],
  },
  {
    title: "Sequential preparation and alternative cooking",
    ingredients: [{ items: ["flour", "vegetables"] }],
    instruction: [{
      title: "Instructions",
      steps: [
        "Mix the marinade for 10 minutes.",
        "Knead the dough for 15 minutes.",
        "Bake for 20 minutes or fry for 8 minutes.",
      ],
    }],
  },
  {
    title: "Pressure cooker or regular pot",
    ingredients: [{ items: ["beans"] }],
    instruction: [{
      title: "Instructions",
      steps: [
        "Cook in a pressure cooker for 20 minutes.",
        "Alternatively, cook in a regular pot for 50 minutes.",
      ],
    }],
  },
  {
    title: "Alternative cooking sections",
    ingredients: [{ items: ["chicken"] }],
    instruction: [
      { title: "Cooking - Option A: Oven", steps: ["Roast for 25 minutes."] },
      { title: "Cooking - Option B: Skillet / Grill", steps: ["Cook for 5 minutes per side.", "Broil for 3 minutes."] },
    ],
  },
];

recipes.push(
  {
    id: 10,
    title: "Refresh generated estimate with only supported prep",
    prepTime: 12,
    cookTime: 30,
    timeIsEstimated: true,
    ingredients: [{ items: ["flour"] }],
    instruction: [{ title: "Preparation", steps: ["Mix the dough for 10 minutes."] }],
  },
  {
    id: 11,
    title: "Remove unsupported generated estimates",
    prepTime: 15,
    cookTime: 25,
    timeIsEstimated: true,
    ingredients: [{ items: ["water"] }],
    instruction: [{ title: "Method", steps: ["Wait until ready."] }],
  },
);

for (const [index, recipe] of recipes.entries()) {
  writeFileSync(path.join(data, index + ".json"), JSON.stringify(recipe, null, 2));
}

function run(args = []) {
  return spawnSync(process.execPath, ["scripts/estimate-recipe-times.mjs", ...args], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: { ...process.env, COOKBOOK_DATA_DIR: data },
  });
}

try {
  const dryRun = run();
  assert.equal(dryRun.status, 0, dryRun.stderr);
  assert.match(dryRun.stdout, /Recipes updated: 4 \(dry run/);
  assert.match(dryRun.stdout, /Recipes without reliable timing cues: 4/);
  assert.equal(JSON.parse(readFileSync(path.join(data, "0.json"), "utf8")).prepTime, undefined);
  assert.equal(JSON.parse(readFileSync(path.join(data, "1.json"), "utf8")).cookTime, undefined);

  const apply = run(["--write"]);
  assert.equal(apply.status, 0, apply.stderr);
  const momo = JSON.parse(readFileSync(path.join(data, "0.json"), "utf8"));
  assert.equal(momo.prepTime, 20);
  assert.equal(momo.cookTime, 11);
  assert.equal(momo.timeIsEstimated, true);

  const curry = JSON.parse(readFileSync(path.join(data, "1.json"), "utf8"));
  assert.equal(curry.prepTime, undefined);
  assert.equal(curry.cookTime, undefined);
  assert.equal(curry.timeIsEstimated, undefined);

  const passive = JSON.parse(readFileSync(path.join(data, "2.json"), "utf8"));
  assert.equal(passive.prepTime, undefined);
  assert.equal(passive.cookTime, undefined);

  const ambiguous = JSON.parse(readFileSync(path.join(data, "3.json"), "utf8"));
  assert.equal(ambiguous.prepTime, undefined);
  assert.equal(ambiguous.cookTime, undefined);
  assert.equal(ambiguous.timeIsEstimated, undefined);

  const marinating = JSON.parse(readFileSync(path.join(data, "4.json"), "utf8"));
  assert.equal(marinating.prepTime, undefined);
  assert.equal(marinating.cookTime, undefined);
  assert.equal(marinating.timeIsEstimated, undefined);

  const editor = JSON.parse(readFileSync(path.join(data, "5.json"), "utf8"));
  assert.equal(editor.prepTime, 35);
  assert.equal(editor.cookTime, 40);
  assert.equal(editor.timeIsEstimated, false);

  const sequential = JSON.parse(readFileSync(path.join(data, "6.json"), "utf8"));
  assert.equal(sequential.prepTime, 25, "sequential preparation durations should be added");
  assert.equal(sequential.cookTime, 20, "mutually exclusive bake/fry durations should use the longer option");

  const pressurePot = JSON.parse(readFileSync(path.join(data, "7.json"), "utf8"));
  assert.equal(pressurePot.cookTime, 50, "pressure cooker and regular pot durations are alternatives");

  const alternativeSections = JSON.parse(readFileSync(path.join(data, "8.json"), "utf8"));
  assert.equal(alternativeSections.cookTime, 25, "separately titled cooking methods should use the longer option");

  const refreshDryRun = run(["--refresh-estimates"]);
  assert.equal(refreshDryRun.status, 0, refreshDryRun.stderr);
  assert.match(refreshDryRun.stdout, /Previously estimated recipes refreshed: 2/);
  assert.equal(JSON.parse(readFileSync(path.join(data, "9.json"), "utf8")).prepTime, 12, "dry-run refresh must not mutate files");

  const refresh = run(["--refresh-estimates", "--write"]);
  assert.equal(refresh.status, 0, refresh.stderr);
  const refreshed = JSON.parse(readFileSync(path.join(data, "9.json"), "utf8"));
  assert.equal(refreshed.prepTime, 10, "previously generated prep estimates should be recalculated from explicit cues");
  assert.equal(refreshed.cookTime, undefined, "unsupported generated cook estimates should be removed");
  assert.equal(refreshed.timeIsEstimated, true);

  const unsupported = JSON.parse(readFileSync(path.join(data, "10.json"), "utf8"));
  assert.equal(unsupported.prepTime, undefined);
  assert.equal(unsupported.cookTime, undefined);
  assert.equal(unsupported.timeIsEstimated, undefined);

  console.log("PASS: explicit prep and cooking durations are classified.");
  console.log("PASS: untimed cooking methods do not receive invented durations.");
  console.log("PASS: passive proofing and marinating time are not counted as active prep or cooking.");
  console.log("PASS: unclassified durations are ignored rather than guessed.");
  console.log("PASS: editor-entered timing values and provenance are preserved.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
