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
  {
    id: 12,
    title: "Passive setting section",
    ingredients: [{ items: ["besan"] }],
    instruction: [{ title: "Rest", steps: ["Allow the mixture to set at room temperature for 1–2 hours."] }],
  },
  {
    id: 13,
    title: "Dough rise after shaping",
    ingredients: [{ items: ["flour", "yeast"] }],
    instruction: [{ title: "Dough Preparation", steps: [
      "Knead the dough for 8–10 minutes.",
      "Remove 2–3 hours before baking, shape into a ball, and allow to rise at room temperature.",
    ] }],
  },
  {
    id: 14,
    title: "Roast and dehydrate",
    ingredients: [{ items: ["onions", "tomatoes"] }],
    instruction: [{ title: "Preparation", steps: [
      "Roast the onions for 45–60 minutes until golden.",
      "Dehydrate the tomatoes in the oven for 4–5 hours until fully dry.",
    ] }],
  },
  {
    id: 15,
    title: "Stirring is not prep duration",
    ingredients: [{ items: ["spices"] }],
    instruction: [{ title: "Cooking", steps: ["Stir for 1 minute until fragrant."] }],
  },
  {
    id: 16,
    title: "Sequential mixing followed by resting",
    ingredients: [{ items: ["flour"] }],
    instruction: [{ title: "Preparation", steps: ["Mix the dough for 10 minutes, then rest for 1 hour."] }],
  },
  {
    id: 17,
    title: "Frozen compound butter",
    ingredients: [{ items: ["butter", "parsley"] }],
    instruction: [{ title: "Prepare the Butter", steps: ["Shape the butter into a log and freeze until firm for 30 minutes."] }],
  },
  {
    id: 18,
    title: "Chenna hanging and kneading",
    ingredients: [{ items: ["milk"] }],
    instruction: [{ title: "Knead the Chenna", steps: [
      "Hang the chenna for 30 minutes to remove excess whey.",
      "Knead the chenna for 7–8 minutes until smooth.",
    ] }],
  },
  {
    id: 19,
    title: "Steak at room temperature",
    ingredients: [{ items: ["steak"] }],
    instruction: [{ title: "Prepare and Grill", steps: [
      "Bring steaks to room temperature for 30 minutes before cooking.",
      "Grill the steaks for 5 minutes.",
    ] }],
  },
  {
    id: 20,
    title: "Tortillas left uncovered",
    ingredients: [{ items: ["tortillas"] }],
    instruction: [{ title: "Prepare Tortillas", steps: [
      "Cut tortillas into wedges.",
      "Leave uncovered for 30–60 minutes to slightly dry.",
      "Fry for 2–3 minutes until crisp.",
    ] }],
  },
  {
    id: 21,
    title: "Soak then peel almonds",
    ingredients: [{ items: ["almonds"] }],
    instruction: [{ title: "Almond Paste", steps: ["Soak almonds in hot water for 30 minutes, peel, and pat dry."] }],
  },
  {
    id: 22,
    title: "Fried chicken rolls",
    ingredients: [{ items: ["chicken"] }],
    instruction: [{ title: "Fry and Finish", steps: ["Fry each chicken roll until golden, about 5–6 minutes."] }],
  },
  {
    id: 23,
    title: "Soak cut potatoes",
    ingredients: [{ items: ["potatoes"] }],
    instruction: [{ title: "Preparing the Potatoes", steps: ["Soak the cut potatoes in cold water for 20–30 minutes."] }],
  },
  {
    id: 24,
    title: "Skim stock foam",
    ingredients: [{ items: ["chicken"] }],
    instruction: [{ title: "Prepare the Chicken Stock", steps: ["Skim foam frequently for the first 15 minutes."] }],
  },
  {
    id: 25,
    title: "Explicit cooking follow-up durations",
    ingredients: [{ items: ["oil", "sauce"] }],
    instruction: [{ title: "Cooking", steps: [
      "Heat the oil over low-medium heat for 10–15 minutes.",
      "Flip after 4–5 minutes.",
      "Finish in a preheated oven for 7–10 minutes.",
      "Cook the sauce over low heat until thick.",
      "This takes 5–7 minutes.",
    ] }],
  },
  {
    id: 26,
    title: "Simmer uncovered",
    ingredients: [{ items: ["stock"] }],
    instruction: [{ title: "Prepare the Stock", steps: ["Simmer uncovered for about 1 hour."] }],
  },
  {
    id: 27,
    title: "Pan-fried fish cooked on each side",
    ingredients: [{ items: ["fish"] }],
    instruction: [{ title: "Cooking", steps: ["Pan-fry the fish for 4–5 minutes per side until golden."] }],
  },
  {
    id: 28,
    title: "Inflected active cooking verbs",
    ingredients: [{ items: ["pork", "oil"] }],
    instruction: [{ title: "Cooking the topping", steps: [
      "Continue cooking for approximately 5–6 minutes until the pork is browned.",
      "Keep frying for 3–4 minutes until crisp.",
    ] }],
  },
  {
    id: 29,
    title: "Rest ingredients before cooking",
    ingredients: [{ items: ["eggs"] }],
    instruction: [{ title: "Preparation", steps: [
      "Take the eggs out of the fridge 10–15 minutes before cooking to reduce cracking.",
    ] }],
  },
  {
    id: 30,
    title: "Grill marinated chicken",
    ingredients: [{ items: ["chicken"] }],
    instruction: [{ title: "Grilling", steps: [
      "Cover and refrigerate the chicken for 2–3 hours.",
      "Grill the marinated chicken for 5–6 minutes on each side until cooked through.",
    ] }],
  },
  {
    id: 31,
    title: "Eggs with half-minute timing",
    ingredients: [{ items: ["eggs"] }],
    instruction: [{ title: "Cook the Eggs", steps: [
      "Cook the eggs for 8½ minutes for creamy but firm yolks.",
    ] }],
  },
  {
    id: 32,
    title: "Bake duration supplied by method heading",
    ingredients: [{ items: ["tortilla chips", "cheese"] }],
    instruction: [{ title: "Bake", steps: [
      "Place the assembled nachos in the oven for 7–10 minutes until the cheese is melted.",
    ] }],
  },
  {
    id: 33,
    title: "Toast spices then cool",
    ingredients: [{ items: ["coriander seeds", "cumin seeds"] }],
    instruction: [{ title: "Method", steps: [
      "Toast the spices in a dry pan until fragrant (about 1 minute). Let cool and grind into powder.",
    ] }],
  },
);

recipes.push({
  id: 34,
  title: "Chicken biryani with alternative dum methods",
  ingredients: [{ items: ["rice", "chicken"] }],
  instruction: [{
    title: "Dum Cooking",
    steps: [
      "Stovetop: Cook on very low heat for 25–30 minutes.",
      "Oven: Bake covered at 160°C for 25 minutes.",
    ],
  }],
});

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
  const duplicateKeyFile = path.join(data, "duplicate-key.json");
  writeFileSync(
    duplicateKeyFile,
    '{"title":"Ambiguous fixture","title":"Shadowed title","ingredients":[{"items":["1 test ingredient"]}],"instruction":[{"title":"Method","steps":["Cook for 5 minutes."]}]}',
  );
  const duplicateKeyRun = run();
  assert.equal(duplicateKeyRun.status, 1, duplicateKeyRun.stderr || duplicateKeyRun.stdout);
  assert.match(duplicateKeyRun.stderr + duplicateKeyRun.stdout, /duplicate JSON object key/);
  rmSync(duplicateKeyFile, { force: true });
  console.log("PASS: time estimator rejects duplicate JSON object keys.");

  const malformedFile = path.join(data, "malformed.json");
  writeFileSync(malformedFile, '{"title":"Truncated recipe"');
  const malformedRun = run();
  assert.notEqual(malformedRun.status, 0, malformedRun.stdout);
  assert.match(malformedRun.stderr + malformedRun.stdout, /Invalid or ambiguous recipe JSON/);
  rmSync(malformedFile);
  console.log("PASS: time estimator rejects malformed JSON instead of silently skipping it.");

  const dryRun = run();
  assert.equal(dryRun.status, 0, dryRun.stderr);
  assert.match(dryRun.stdout, /Recipes updated: \d+ \(dry run/);
  assert.match(dryRun.stdout, /Recipes without reliable timing cues: \d+/);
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

  const passiveSetting = JSON.parse(readFileSync(path.join(data, "11.json"), "utf8"));
  assert.equal(passiveSetting.prepTime, undefined, "rest section titles should mark set times as passive");
  assert.equal(passiveSetting.cookTime, undefined);

  const doughRise = JSON.parse(readFileSync(path.join(data, "12.json"), "utf8"));
  assert.equal(doughRise.prepTime, 9, "proofing after shaping must not inflate active preparation time");
  assert.equal(doughRise.cookTime, undefined);

  const dehydrated = JSON.parse(readFileSync(path.join(data, "13.json"), "utf8"));
  assert.equal(dehydrated.prepTime, undefined);
  assert.equal(dehydrated.cookTime, 53, "active roasting counts, passive dehydration does not");

  const stirring = JSON.parse(readFileSync(path.join(data, "14.json"), "utf8"));
  assert.equal(stirring.prepTime, undefined, "stirring alone is not a preparation-time cue");

  const mixThenRest = JSON.parse(readFileSync(path.join(data, "15.json"), "utf8"));
  assert.equal(mixThenRest.prepTime, 10, "sequential active mixing remains counted before passive resting");
  assert.equal(mixThenRest.cookTime, undefined);

  const frozenButter = JSON.parse(readFileSync(path.join(data, "16.json"), "utf8"));
  assert.equal(frozenButter.prepTime, undefined, "freezing time is passive");
  assert.equal(frozenButter.cookTime, undefined);

  const chenna = JSON.parse(readFileSync(path.join(data, "17.json"), "utf8"));
  assert.equal(chenna.prepTime, 8, "hanging time is passive while kneading remains active prep");
  assert.equal(chenna.cookTime, undefined);

  const roomTemperature = JSON.parse(readFileSync(path.join(data, "18.json"), "utf8"));
  assert.equal(roomTemperature.prepTime, undefined, "bringing ingredients to room temperature is passive");
  assert.equal(roomTemperature.cookTime, 5);

  const uncovered = JSON.parse(readFileSync(path.join(data, "19.json"), "utf8"));
  assert.equal(uncovered.prepTime, undefined, "air-drying time is passive");
  assert.equal(uncovered.cookTime, 3);

  const soakedAlmonds = JSON.parse(readFileSync(path.join(data, "20.json"), "utf8"));
  assert.equal(soakedAlmonds.prepTime, undefined, "soaking before peeling remains passive");
  assert.equal(soakedAlmonds.cookTime, undefined);

  const friedRolls = JSON.parse(readFileSync(path.join(data, "21.json"), "utf8"));
  assert.equal(friedRolls.prepTime, undefined, "the noun roll in chicken roll must not classify frying as prep");
  assert.equal(friedRolls.cookTime, 6);

  const soakedPotatoes = JSON.parse(readFileSync(path.join(data, "22.json"), "utf8"));
  assert.equal(soakedPotatoes.prepTime, undefined, "cut as an adjective must not override passive soaking");
  assert.equal(soakedPotatoes.cookTime, undefined);

  const skimStock = JSON.parse(readFileSync(path.join(data, "23.json"), "utf8"));
  assert.equal(skimStock.prepTime, undefined, "generic Prepare section titles must not classify untimed skimming as prep");
  assert.equal(skimStock.cookTime, undefined);

  const cookingFollowUps = JSON.parse(readFileSync(path.join(data, "24.json"), "utf8"));
  assert.equal(cookingFollowUps.prepTime, undefined);
  assert.equal(cookingFollowUps.cookTime, 33, "heat, flip, finish, and a follow-up takes sentence are active cooking durations");

  const simmerUncovered = JSON.parse(readFileSync(path.join(data, "25.json"), "utf8"));
  assert.equal(simmerUncovered.prepTime, undefined);
  assert.equal(simmerUncovered.cookTime, 60, "uncovered simmering remains active cooking");

  const fishPerSide = JSON.parse(readFileSync(path.join(data, "26.json"), "utf8"));
  assert.equal(fishPerSide.prepTime, undefined);
  assert.equal(fishPerSide.cookTime, 10, "a duration stated per side counts both sides after rounding the midpoint");

  const inflectedCooking = JSON.parse(readFileSync(path.join(data, "27.json"), "utf8"));
  assert.equal(inflectedCooking.prepTime, undefined);
  assert.equal(inflectedCooking.cookTime, 10, "cooking and frying inflections retain explicit active durations");

  const beforeCooking = JSON.parse(readFileSync(path.join(data, "28.json"), "utf8"));
  assert.equal(beforeCooking.prepTime, undefined);
  assert.equal(beforeCooking.cookTime, undefined, "time spent waiting before cooking is passive, not active cooking");

  const grilledMarinated = JSON.parse(readFileSync(path.join(data, "29.json"), "utf8"));
  assert.equal(grilledMarinated.prepTime, undefined);
  assert.equal(grilledMarinated.cookTime, 12, "an adjective describing marinated chicken must not override the active grilling duration");

  const halfMinute = JSON.parse(readFileSync(path.join(data, "30.json"), "utf8"));
  assert.equal(halfMinute.prepTime, undefined);
  assert.equal(halfMinute.cookTime, 9, "Unicode half-minute fractions should be parsed and rounded to whole minutes");

  const bakeHeading = JSON.parse(readFileSync(path.join(data, "31.json"), "utf8"));
  assert.equal(bakeHeading.prepTime, undefined);
  assert.equal(bakeHeading.cookTime, 9, "a specific bake method heading may classify an otherwise untimed oven instruction");

  const toastThenCool = JSON.parse(readFileSync(path.join(data, "32.json"), "utf8"));
  assert.equal(toastThenCool.prepTime, undefined);
  assert.equal(toastThenCool.cookTime, 1, "a passive cue in the next sentence must not override the active timed step");

  const labeledMethodAlternatives = JSON.parse(readFileSync(path.join(data, "33.json"), "utf8"));
  assert.equal(
    labeledMethodAlternatives.cookTime,
    28,
    "adjacent Stovetop and Oven steps are alternative methods; use the longer midpoint once",
  );

  console.log("PASS: explicit prep and cooking durations are classified.");
  console.log("PASS: untimed cooking methods do not receive invented durations.");
  console.log("PASS: passive proofing, marinating, resting, setting, freezing, hanging, air-drying, room-temperature, and dehydration time are excluded.");
  console.log("PASS: active prep before passive resting is retained, while stirring alone is not classified as prep.");
  console.log("PASS: per-side cooking durations count both sides.");
  console.log("PASS: unclassified durations are ignored rather than guessed.");
  console.log("PASS: editor-entered timing values and provenance are preserved.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
