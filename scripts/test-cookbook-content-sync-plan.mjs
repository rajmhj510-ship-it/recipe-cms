import assert from "node:assert/strict";
import { buildCookbookContentSyncPlan } from "../lib/cookbook-content-sync-plan.mjs";

const source = [{
  id: 112,
  title: "Lebanese Tabouleh",
  description: "Parsley-forward salad",
  category: "Arabic",
  ingredients: [{ title: "Herbs", items: ["3 bunches parsley", "½ cup mint"] }],
  instruction: [{ title: "Prepare", steps: ["Chop herbs.", "Toss and serve."] }],
  servingSuggestions: { title: "Serving", items: ["Serve with romaine."] },
  chefTips: ["Dry herbs well."],
  servings: 6,
  file: "data/arabic/tabouleh.json",
}];

const database = [{
  id: 900,
  githubId: 112,
  title: "Tabouleh",
  slug: "tabouleh",
  description: "Old bulgur-forward salad",
  category: { name: "Arabic" },
  ingredientSections: [{ title: "Ingredients", items: ["2 cups parsley", "1 cup bulgur"] }],
  instructionSections: [{ title: "Method", steps: ["Cook bulgur."] }],
  servingSuggestions: null,
  chefTips: ["Old tip"],
  servings: 4,
  yieldLabel: null,
  image: "/uploads/editor-image.webp",
  imagePath: "editor-image.webp",
  prepTime: 10,
  cookTime: 20,
  timeIsEstimated: false,
  difficulty: "Easy",
  featured: true,
  favorite: true,
}];

const plan = buildCookbookContentSyncPlan(database, source);
assert.equal(plan.mode, "read-only-dry-run");
assert.equal(plan.databaseRecipeCount, 1);
assert.equal(plan.sourceRecipeCount, 1);
assert.equal(plan.matchedCount, 1);
assert.equal(plan.changedRecipeCount, 1);
assert.deepEqual(plan.matched[0].changes.map((change) => change.field), [
  "title", "description", "ingredients", "instructions",
  "servingSuggestions", "chefTips", "servings",
]);
assert.equal(plan.matched[0].changes.find((change) => change.field === "servings").source, 6);
assert.equal(plan.safety.writesPerformed, false);
assert.equal(plan.safety.automaticApply, false);
assert.equal(plan.unlinkedDatabaseCount, 0);
assert.equal(plan.identityConflictCount, 0);
assert.ok(plan.safety.excludedDatabaseFields.includes("image"));
assert.ok(plan.safety.excludedDatabaseFields.includes("featured"));

const aligned = buildCookbookContentSyncPlan([{
  ...database[0],
  title: source[0].title,
  description: source[0].description,
  ingredientSections: source[0].ingredients,
  instructionSections: source[0].instruction,
  servingSuggestions: source[0].servingSuggestions,
  chefTips: source[0].chefTips,
  servings: 6,
}], source);
assert.equal(aligned.changedRecipeCount, 0);
assert.equal(aligned.unchangedRecipeCount, 1);

const whitespaceDifference = buildCookbookContentSyncPlan([{
  ...database[0],
  title: source[0].title,
  description: source[0].description,
  ingredientSections: [{ title: " Herbs ", items: ["3 bunches parsley", "½ cup mint"] }],
  instructionSections: source[0].instruction,
  servingSuggestions: source[0].servingSuggestions,
  chefTips: source[0].chefTips,
  servings: 6,
}], source);
assert.deepEqual(
  whitespaceDifference.matched[0].changes.map((change) => change.field),
  ["ingredients"],
  "Section text whitespace differences must remain visible instead of being silently normalized.",
);
assert.equal(
  whitespaceDifference.matched[0].changes[0].current[0].title,
  " Herbs ",
  "The dry-run plan must preserve the exact database value for review.",
);

const missing = buildCookbookContentSyncPlan([], source);
assert.equal(missing.missingDatabaseCount, 1);
assert.equal(missing.missingDatabase[0].sourceId, 112);

const unlinked = buildCookbookContentSyncPlan([{
  id: 901, githubId: null, title: "Legacy", slug: "legacy",
}], source);
assert.equal(unlinked.missingDatabaseCount, 1);
assert.equal(unlinked.unmatchedDatabaseCount, 0);
assert.equal(unlinked.unlinkedDatabaseCount, 1);
assert.equal(unlinked.unlinkedSlugCandidateCount, 0);

assert.throws(
  () => buildCookbookContentSyncPlan([], [source[0], source[0]]),
  /Duplicate source recipe ID/,
);
assert.throws(
  () => buildCookbookContentSyncPlan([
    { id: 1, githubId: 112 },
    { id: 2, githubId: 112 },
  ], source),
  /Duplicate database githubId/,
);

const yieldNormalization = buildCookbookContentSyncPlan([
  { id: 944, githubId: 443, title: "Kalakand", ingredientSections: [{ title: "Ingredients", items: ["1 cup milk"] }], instructionSections: [{ title: "Method", steps: ["Cook gently."] }], servings: 15, yieldLabel: null },
  { id: 945, githubId: 524, title: "Mushroom Masala", ingredientSections: [{ title: "Ingredients", items: ["200 g mushrooms"] }], instructionSections: [{ title: "Method", steps: ["Cook gently."] }], servings: 6, yieldLabel: null },
  { id: 946, githubId: 446, title: "Suji Halwa", ingredientSections: [{ title: "Ingredients", items: ["1 cup semolina"] }], instructionSections: [{ title: "Method", steps: ["Cook gently."] }], servings: 4, yieldLabel: null },
], [
  { id: 443, title: "Kalakand", ingredients: [{ title: "Ingredients", items: ["1 cup milk"] }], instruction: [{ title: "Method", steps: ["Cook gently."] }], servings: "15 pieces", file: "data/indian/kalakand.json" },
  { id: 524, title: "Mushroom Masala", ingredients: [{ title: "Ingredients", items: ["200 g mushrooms"] }], instruction: [{ title: "Method", steps: ["Cook gently."] }], servings: "3–4 servings", file: "data/indian/signature-curry-formula.json" },
  { id: 446, title: "Suji Halwa", ingredients: [{ title: "Ingredients", items: ["1 cup semolina"] }], instruction: [{ title: "Method", steps: ["Cook gently."] }], servings: "4 servings", file: "data/indian/suji-halawa.json" },
]);
assert.deepEqual(
  yieldNormalization.matched.map((row) => ({
    sourceId: row.sourceId,
    fields: row.changes.map((change) => change.field),
  })),
  [
    { sourceId: 443, fields: ["servings", "yieldLabel"] },
    { sourceId: 524, fields: ["servings", "yieldLabel"] },
    { sourceId: 446, fields: [] },
  ],
  "Piece counts and serving ranges must remain explicit labels; an exact numeric serving label should normalize to servings.",
);
assert.equal(
  yieldNormalization.matched[0].changes.find((change) => change.field === "yieldLabel").source,
  "15 pieces",
);
assert.equal(
  yieldNormalization.matched[1].changes.find((change) => change.field === "yieldLabel").source,
  "3–4 servings",
);

assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    ingredientSections: [{ title: "Ingredients", items: ["1 cup flour", ""] }],
  }], source),
  /database ingredientSections.*items.*1.*must be a non-empty string/,
  "Blank database ingredient entries must not be silently filtered.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    instructionSections: [{ title: "Method", steps: ["Mix"] }],
  }], [{
    ...source[0],
    instruction: [{ title: "Method", steps: ["Mix", null] }],
  }]),
  /source instruction.*steps.*1.*must be a non-empty string/,
  "Non-string source steps must not be coerced to text.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    ingredientSections: null,
  }], source),
  /database ingredientSections must be a non-empty array/,
  "Missing database sections must not be treated as an empty list.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    ingredientSections: [],
  }], source),
  /database ingredientSections must be a non-empty array/,
  "Missing all database ingredient sections must not be treated as valid content.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    instructionSections: [{ title: "Method", steps: [] }],
  }], source),
  /database instructionSections.*steps must not be empty/,
  "Empty instruction sections must not be normalized as valid content.",
);

assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    ingredientSections: [{ title: "Ingredients", items: ["1 cup flour"], note: "unexpected" }],
  }], source),
  /database ingredientSections.*unsupported property/,
  "Unexpected database section properties must not be silently discarded.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([{
    ...database[0],
    ingredientSections: source[0].ingredients,
  }], [{
    ...source[0],
    ingredients: [{ title: "Herbs", items: ["3 bunches parsley", "½ cup mint"], extra: true }],
  }]),
  /source ingredients.*unsupported property/,
  "Unexpected source section properties must not be silently discarded.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([], [{ ...source[0], servings: 0 }]),
  /Source recipe servings must be a positive integer/,
  "A numeric zero serving count must not silently become an empty yield.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([], [{ ...source[0], servings: "0 servings" }]),
  /Source recipe servings must be a positive integer/,
  "A textual zero serving count must not be accepted as a valid numeric yield.",
);

assert.throws(
  () => buildCookbookContentSyncPlan([], [{ ...source[0], servings: -2 }]),
  /Source recipe servings must be a positive integer/,
  "Negative numeric serving counts must be rejected.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([], [{ ...source[0], servings: 2.5 }]),
  /Source recipe servings must be a positive integer/,
  "Fractional numeric serving counts must be rejected.",
);
assert.throws(
  () => buildCookbookContentSyncPlan([], [{ ...source[0], servings: "-2 servings" }]),
  /Source recipe servings must be a positive integer/,
  "Negative textual serving counts must be rejected.",
);


const legacyCandidate = buildCookbookContentSyncPlan([{
  id: 902, githubId: null, title: "Tabouleh", slug: "tabouleh",
}], source);
assert.equal(legacyCandidate.unlinkedSlugCandidateCount, 1);
assert.equal(legacyCandidate.unlinkedSlugCandidates[0].candidateSourceId, 112);

const conflictingIdentity = buildCookbookContentSyncPlan([{
  id: 903, githubId: 999, title: "Tabouleh", slug: "tabouleh",
}], source);
assert.equal(conflictingIdentity.identityConflictCount, 1);
assert.equal(conflictingIdentity.identityConflicts[0].currentSourceId, 999);
assert.equal(conflictingIdentity.identityConflicts[0].candidateSourceId, 112);

const extendedCombiningMarkSource = [{
  id: 1200,
  title: "Extended Diacritic Recipe",
  file: "data/arabic/taboule\u1ab0h.json",
}];
const extendedCombiningMarkCandidate = buildCookbookContentSyncPlan([{
  id: 904, githubId: null, title: "Extended Diacritic Recipe", slug: "tabouleh",
}], extendedCombiningMarkSource);
assert.equal(
  extendedCombiningMarkCandidate.unlinkedSlugCandidateCount,
  1,
  "Slug candidate normalization must remove Unicode combining marks beyond U+036F.",
);

console.log("Cookbook content sync plan tests passed.");
