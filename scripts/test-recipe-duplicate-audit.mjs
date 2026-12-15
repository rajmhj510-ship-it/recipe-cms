import assert from "node:assert/strict";
import { auditRecipeDuplicates } from "../lib/recipe-duplicate-audit.js";

const recipes = [
  { id: 8, title: "Künefe", slug: "kunefe", image: "/cookbook/images/turkish/kunefe.jpg" },
  { id: 3, title: "  Kunefe  ", slug: "kunefe-copy", image: "https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/assets/images/turkish/kunefe.jpg" },
  { id: 5, title: "Chicken Curry", slug: "chicken-curry", image: "/cookbook/images/indian/curry.jpg", imagePath: "assets/images/indian/legacy.jpg" },
  { id: 6, title: "Chicken Curry", slug: "chicken-curry-copy", image: "/cookbook/images/indian/curry-alt.jpg", imagePath: "assets/images/indian/legacy.jpg" },
  { id: 9, title: "Tomato Soup", slug: "tomato-soup", image: "https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/assets/images/indian/curry.jpg" },
  { id: 10, title: "Plain Rice", slug: "plain-rice", image: null, imagePath: null },
  { id: 11, title: "Sauce A", slug: "sauce-a", image: "https://images-a.example.com/assets/images/turkish/kunefe.jpg" },
  { id: 12, title: "Sauce B", slug: "sauce-b", image: "https://images-b.example.com/assets/images/turkish/kunefe.jpg" },
  { id: 13, title: "Sauce C", slug: "sauce-c", image: "/cookbook/images/indian/Sauce.jpg" },
  { id: 14, title: "Sauce D", slug: "sauce-d", image: "/cookbook/images/indian/sauce.jpg" },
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
