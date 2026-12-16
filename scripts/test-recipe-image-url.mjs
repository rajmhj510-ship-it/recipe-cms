import assert from "node:assert/strict";
import { resolveRecipeImageUrl } from "../lib/recipe-image-url.ts";

const site = "https://rcms26.vercel.app";

const cases = [
  {
    input: "/cookbook/images/nepali/momo.jpg",
    expected: "https://rcms26.vercel.app/cookbook/images/nepali/momo.jpg",
  },
  {
    input: "cookbook/images/nepali/momo.jpg",
    expected: "https://rcms26.vercel.app/cookbook/images/nepali/momo.jpg",
  },
  {
    input: "assets/images/indian/chicken curry.jpg",
    expected: "https://rcms26.vercel.app/cookbook/images/indian/chicken%20curry.jpg",
  },
  {
    input: "assets\\images\\thai\\green-curry.jpg",
    expected: "https://rcms26.vercel.app/cookbook/images/thai/green-curry.jpg",
  },
  {
    input:
      "https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/assets/images/nepali/momo.jpg",
    expected: "https://rcms26.vercel.app/cookbook/images/nepali/momo.jpg",
  },
  {
    input: "https://images.example.com/recipe.jpg",
    expected: "https://images.example.com/recipe.jpg",
  },
];

for (const testCase of cases) {
  assert.equal(
    resolveRecipeImageUrl(testCase.input, site),
    testCase.expected,
    `Unexpected URL for ${testCase.input}`,
  );
}

assert.equal(resolveRecipeImageUrl(null, site), undefined);
assert.equal(resolveRecipeImageUrl("  ", site), undefined);

console.log("PASS: local, legacy, escaped, and external recipe image URLs resolve correctly.");
