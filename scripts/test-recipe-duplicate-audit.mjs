import assert from "node:assert/strict";
import { auditRecipeDuplicates } from "../lib/recipe-duplicate-audit.js";

const recipes = [
  { id: 8, title: "Künefe", slug: "kunefe", image: "/images/kunefe.jpg", imagePath: "images/kunefe.jpg" },
  { id: 3, title: "  Kunefe  ", slug: "kunefe-copy", image: "/images/kunefe.jpg", imagePath: "images/kunefe.jpg" },
  { id: 5, title: "Chicken Curry", slug: "chicken-curry", image: "/images/curry.jpg", imagePath: "images/curry.jpg" },
  { id: 6, title: "Chicken Curry", slug: "chicken-curry-copy", image: "/images/curry-alt.jpg", imagePath: "images/curry-alt.jpg" },
  { id: 9, title: "Tomato Soup", slug: "tomato-soup", image: "/images/curry.jpg", imagePath: "images/curry.jpg" },
];

const result = auditRecipeDuplicates(recipes);

assert.equal(result.duplicateTitleGroups.length, 2);
assert.deepEqual(
  result.duplicateTitleGroups.map((group) => group.recipes.map((recipe) => recipe.id)),
  [[5, 6], [3, 8]],
);
assert.equal(result.duplicateTitleGroups[0].sharedImage, false);
assert.equal(result.duplicateTitleGroups[1].sharedImage, true);

assert.equal(result.sharedImageGroups.length, 2);
assert.deepEqual(
  result.sharedImageGroups.map((group) => group.recipes.map((recipe) => recipe.id)),
  [[5, 9], [3, 8]],
);

console.log("Recipe duplicate audit tests passed.");
