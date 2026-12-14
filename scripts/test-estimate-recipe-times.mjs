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
];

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
  assert.match(dryRun.stdout, /Recipes updated: 1 \(dry run/);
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

  console.log("PASS: explicit prep and cooking durations are classified.");
  console.log("PASS: untimed cooking methods do not receive invented durations.");
  console.log("PASS: passive proofing and marinating time are not counted as active prep or cooking.");
  console.log("PASS: unclassified durations are ignored rather than guessed.");
  console.log("PASS: editor-entered timing values and provenance are preserved.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
