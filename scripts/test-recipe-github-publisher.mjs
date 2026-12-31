import assert from "node:assert/strict";
import { createRecipeGitHubPullRequest, RecipeGitHubPublishConflict } from "../lib/recipe-github-publisher.mjs";

const snapshot = {
  githubId: 3007, slug: "test-recipe", title: "Test Recipe", description: "A complete test recipe.",
  category: { name: "Indian" }, time: "30 min", difficulty: "Medium", servings: 2, yieldLabel: null,
  image: "/cookbook/images/indian/test-recipe.jpg",
  ingredientSections: [{ title: "Ingredients", items: ["1 tbsp oil"] }],
  instructionSections: [{ title: "Instructions", steps: ["Cook the ingredients."] }],
};

await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "", repository: "owner/repo", eventId: "evt", snapshot }),
  /configuration is incomplete/,
);
let networkCalls = 0;
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test", repository: "owner/repo", eventId: "evt", snapshot: { ...snapshot, slug: "../unsafe" }, fetchImpl: async () => { networkCalls += 1; throw new Error("unexpected network call"); } }),
  (error) => error instanceof RecipeGitHubPublishConflict && /slug is not safe/.test(error.message),
);
assert.equal(networkCalls, 0);
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test", repository: "owner/repo", eventId: "evt", snapshot: { ...snapshot, image: "https://example.com/image.jpg" }, fetchImpl: async () => { networkCalls += 1; throw new Error("unexpected network call"); } }),
  /safe local \/cookbook\/images\//,
);
assert.equal(networkCalls, 0);
console.log("Recipe GitHub publisher preflight tests passed.");
