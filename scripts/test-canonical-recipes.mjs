import assert from "node:assert/strict";
import { normalizeRecipeTitle, selectCanonicalRecipes } from "../lib/canonical-recipes.ts";

assert.equal(normalizeRecipeTitle("Crème brûlée"), "creme-brulee");
assert.equal(normalizeRecipeTitle("  Chicken ’65  "), "chicken-65");

const legacy = { title: "Chicken 65", slug: "chicken-65-legacy", githubId: null, marker: "legacy" };
const source = { title: "Chicken 65", slug: "chicken-65", githubId: 6501, marker: "source" };
const newestLegacy = { title: "Momo", slug: "momo-new", githubId: null, marker: "newest" };
const olderLegacy = { title: "Momo", slug: "momo-old", githubId: null, marker: "older" };
const distinct = { title: "Chow Mein", slug: "chow-mein", githubId: 7001, marker: "distinct" };

const canonical = selectCanonicalRecipes([legacy, source, newestLegacy, olderLegacy, distinct]);
assert.deepEqual(canonical.map((recipe) => recipe.slug), ["chicken-65", "momo-new", "chow-mein"]);
assert.equal(canonical[0].marker, "source");
assert.equal(canonical[1].marker, "newest");
console.log("PASS: canonical recipe selection matches public listing rules and prefers source-linked records.");
