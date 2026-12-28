import assert from "node:assert/strict";
import { hasSectionOnlyChanges, validateSyncManifest } from "./apply-approved-recipe-content-sync.mjs";

const baseEntry = {
  databaseId: 10,
  sourceId: 2001,
  expectedBefore: {
    title: "Old title",
    description: "Old description",
    servings: 4,
    yieldLabel: null,
    ingredientSections: [{ title: "Dough", items: ["1 cup flour"] }],
  },
  desired: {
    title: "New title",
    description: "New description",
    servings: 4,
    yieldLabel: null,
    ingredientSections: [{ title: "Dough", items: ["2 cups flour"] }],
  },
};
const baseManifest = {
  schemaVersion: 1,
  approval: {
    status: "approved",
    approvedBy: "explicit-review",
    reason: "Reviewed source-to-database content correction.",
  },
  entries: [baseEntry],
};

assert.equal(validateSyncManifest(baseManifest), baseManifest);
assert.equal(hasSectionOnlyChanges({
  desired: { ingredientSections: [{ title: "Dough", items: ["2 cups flour"] }] },
}), true);
assert.equal(hasSectionOnlyChanges({
  desired: { instructionSections: [{ title: "Method", steps: ["Mix"] }] },
}), true);
assert.equal(hasSectionOnlyChanges({
  desired: {
    title: "Updated title",
    ingredientSections: [{ title: "Dough", items: ["2 cups flour"] }],
  },
}), false);
assert.equal(hasSectionOnlyChanges({
  desired: { description: "Updated description" },
}), false);
assert.throws(
  () => validateSyncManifest({ ...baseManifest, approval: { status: "pending", approvedBy: "x", reason: "x" } }),
  /explicit approval/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [{
      ...baseEntry,
      expectedBefore: { ...baseEntry.expectedBefore, slug: "old-slug" },
      desired: { ...baseEntry.desired, slug: "new-slug" },
    }],
  }),
  /unsupported property: slug/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [{ ...baseEntry, desired: { title: "Only title" } }],
  }),
  /same non-empty field set/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [baseEntry, { ...baseEntry, databaseId: 11 }],
  }),
  /duplicates a databaseId or sourceId/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [{ ...baseEntry, databaseId: 11 }, { ...baseEntry, databaseId: 10, sourceId: 2002 }],
  }),
  /ascending databaseId/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [{
      ...baseEntry,
      desired: { ...baseEntry.desired, instructionSections: [{ title: "Method", steps: [""] }] },
      expectedBefore: { ...baseEntry.expectedBefore, instructionSections: [{ title: "Method", steps: ["Valid step"] }] },
    }],
  }),
  /must be a non-empty string/,
);

assert.throws(
  () => validateSyncManifest({ ...baseManifest, unexpected: true }),
  /unsupported property: unexpected/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [{
      ...baseEntry,
      expectedBefore: { ...baseEntry.expectedBefore, servings: "four" },
    }],
  }),
  /expectedBefore.servings must be a positive integer or null/,
);
assert.throws(
  () => validateSyncManifest({
    ...baseManifest,
    entries: [{
      ...baseEntry,
      desired: { ...baseEntry.desired, ingredientSections: [{ title: "Dough", items: [] }] },
    }],
  }),
  /ingredientSections\[0\].items must be an array/,
);
console.log("Guarded recipe content sync manifest tests passed.");
