import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../lib/canonical-recipes.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const { normalizeRecipeTitle, selectCanonicalRecipes } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);

assert.equal(normalizeRecipeTitle("Crème brûlée"), "creme-brulee");
assert.equal(normalizeRecipeTitle("  Chicken ’65  "), "chicken-65");
assert.equal(normalizeRecipeTitle("a\u1ab0b"), "ab");

const legacy = { title: "Chicken 65", slug: "chicken-65-legacy", githubId: null, marker: "legacy" };
const sourceLinked = { title: "Chicken 65", slug: "chicken-65", githubId: 6501, marker: "source" };
const newestLegacy = { title: "Momo", slug: "momo-new", githubId: null, marker: "newest" };
const olderLegacy = { title: "Momo", slug: "momo-old", githubId: null, marker: "older" };
const distinct = { title: "Chow Mein", slug: "chow-mein", githubId: 7001, marker: "distinct" };

const canonical = selectCanonicalRecipes([legacy, sourceLinked, newestLegacy, olderLegacy, distinct]);
assert.deepEqual(canonical.map((recipe) => recipe.slug), ["chicken-65", "momo-new", "chow-mein"]);
assert.equal(canonical[0].marker, "source");
assert.equal(canonical[1].marker, "newest");
const reversedCanonical = selectCanonicalRecipes([sourceLinked, legacy]);
assert.equal(reversedCanonical[0].marker, "source");
console.log("PASS: canonical recipe selection matches public listing rules and prefers source-linked records.");
