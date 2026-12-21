import assert from "node:assert/strict";
import { auditRecipeSourceIdentities, normalizeRecipeIdentity } from "../lib/recipe-source-identity-audit.mjs";

assert.equal(normalizeRecipeIdentity("Hünkar Beğendi"), "hunkar begendi");
assert.equal(normalizeRecipeIdentity("Potato-Chili"), "potato chili");

const source = [
  { id: 10, title: "Aloo Gobi", file: "data/indian/aloo-gobi.json" },
  { id: 11, title: "Rajma Masala", file: "data/indian/rajma-masala.json" },
  { id: 12, title: "Potato Chili (Chinese)", file: "data/chinese/potato-chili.json" },
  { id: 13, title: "Potato Chili (Indo-Chinese)", file: "data/indo-chinese/potato-chili.json" },
];

const rows = [
  { id: 1, title: "Aloo Gobi", slug: "aloo-gobi", githubId: 11 },
  { id: 2, title: "Rajma Masala", slug: "rajma-masala", githubId: 10 },
  { id: 3, title: "New Recipe", slug: "new-recipe", githubId: null },
  { id: 4, title: "Potato Chili", slug: "potato-chili", githubId: null },
  { id: 5, title: "Legacy Recipe", slug: "legacy-recipe", githubId: 999 },
  { id: 6, title: "Legacy Aloo Record", slug: "legacy-aloo-record", githubId: 10 },
];

const report = auditRecipeSourceIdentities(rows, source);
assert.equal(report.databaseRowCount, 6);
assert.equal(report.sourceRecordCount, 4);
assert.equal(report.linkedRowCount, 4);
assert.equal(report.counts.aligned, 0);
assert.equal(report.counts.mismatched, 2);
assert.equal(report.counts.mismatchedTargetOccupied, 2);
assert.equal(report.counts.mismatchedTargetFree, 0);
assert.equal(report.counts.unlinked, 0);
assert.equal(report.counts.ambiguous, 1);
assert.equal(report.counts.unmatchedLinked, 1);
assert.equal(report.mismatched[0].targetOccupants[0].databaseId, 2);
assert.equal(report.mismatched[1].targetOccupants[0].databaseId, 1);
assert.equal(report.ambiguous[0].candidates.length, 2);
assert.equal(report.counts.externalTargetOccupants, 1);
assert.deepEqual(report.externalTargetOccupants[0], {
  databaseId: 6,
  title: "Legacy Aloo Record",
  githubId: 10,
  slug: "legacy-aloo-record",
  currentSourceTitle: "Aloo Gobi",
});

const freeTarget = auditRecipeSourceIdentities(
  [{ id: 8, title: "Aloo Gobi", slug: "aloo-gobi", githubId: null }],
  source,
);
assert.equal(freeTarget.counts.unlinked, 1);
assert.equal(freeTarget.unlinked[0].candidateGithubId, 10);
assert.equal(freeTarget.counts.externalTargetOccupants, 0);

console.log("Recipe source identity audit tests passed.");
