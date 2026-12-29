import assert from "node:assert/strict";
import { applyEntry, hasSectionOnlyChanges, validateSyncManifest } from "./apply-approved-recipe-content-sync.mjs";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";

assert.deepEqual(findDuplicateJsonKeys('{"title":"A","title":"B"}'), [{ key: "title", line: 1 }]);
assert.deepEqual(findDuplicateJsonKeys('{"outer":{"name":"A","\\u006eame":"B"}}'), [{ key: "name", line: 1 }]);
assert.deepEqual(findDuplicateJsonKeys('{"title":"A","description":"B"}'), []);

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

async function runApplyEntry(entry) {
  const statements = [];
  const client = {
    async query(sql) {
      statements.push(sql);
      if (sql.includes("RETURNING id")) return { rows: [{ id: 99 }] };
      return { rows: [] };
    },
  };
  await applyEntry(client, entry);
  return statements;
}

const ingredientOnlyStatements = await runApplyEntry({
  databaseId: 10,
  desired: { ingredientSections: [{ title: "Dough", items: ["2 cups flour"] }] },
});
assert.equal(ingredientOnlyStatements.filter((sql) => sql.includes('UPDATE public."Recipe"')).length, 1);
assert.match(ingredientOnlyStatements.at(-1), /"updatedAt" = NOW\(\)/);

const instructionOnlyStatements = await runApplyEntry({
  databaseId: 10,
  desired: { instructionSections: [{ title: "Method", steps: ["Mix"] }] },
});
assert.equal(instructionOnlyStatements.filter((sql) => sql.includes('UPDATE public."Recipe"')).length, 1);
assert.match(instructionOnlyStatements.at(-1), /"updatedAt" = NOW\(\)/);

const mixedStatements = await runApplyEntry({
  databaseId: 10,
  desired: {
    title: "Updated title",
    ingredientSections: [{ title: "Dough", items: ["2 cups flour"] }],
  },
});
assert.equal(mixedStatements.filter((sql) => sql.includes('UPDATE public."Recipe"')).length, 1);
assert.match(mixedStatements.find((sql) => sql.includes('UPDATE public."Recipe"')), /"updatedAt" = NOW\(\)/);

const scalarOnlyStatements = await runApplyEntry({
  databaseId: 10,
  desired: { description: "Updated description" },
});
assert.equal(scalarOnlyStatements.filter((sql) => sql.includes('UPDATE public."Recipe"')).length, 1);
assert.match(scalarOnlyStatements[0], /"updatedAt" = NOW\(\)/);

const exactSectionCalls = [];
await applyEntry({
  async query(sql, params = []) {
    exactSectionCalls.push({ sql, params });
    if (sql.includes("RETURNING id")) return { rows: [{ id: 101 }] };
    return { rows: [] };
  },
}, {
  databaseId: 10,
  desired: {
    ingredientSections: [{ title: " Dough ", items: [" 1 cup flour "] }],
  },
});
assert.deepEqual(
  exactSectionCalls.find((call) => call.sql.includes("INSERT INTO public.\\\"IngredientSection\\\"")).params,
  [" Dough ", 0, 10],
  "Approved section titles must be stored exactly as reviewed.",
);
assert.deepEqual(
  exactSectionCalls.find((call) => call.sql.includes("INSERT INTO public.\\\"IngredientItem\\\"")).params,
  [" 1 cup flour ", 0, 101],
  "Approved ingredient text must be stored exactly as reviewed.",
);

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
