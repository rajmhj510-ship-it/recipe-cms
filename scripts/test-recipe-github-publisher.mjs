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
const apiCalls = [];
const masterIndex = [{ category: "Indian", file: "data/indian.json" }];
const response = (body, status = 200) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
const fetchMock = async (url, options = {}) => {
  apiCalls.push({ url, options });
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [{ type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" }] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main")) return response({ type: "file", sha: "master-blob", content: Buffer.from(JSON.stringify(masterIndex)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main")) return response({ type: "file", sha: "indian-blob", content: Buffer.from("[]").toString("base64") });
  if (url.endsWith("/git/ref/heads/recipe-sync/evt-123")) return response({ message: "Not Found" }, 404);
  if (url.endsWith("/git/blobs")) return response({ sha: "blob-" + apiCalls.length });
  if (url.endsWith("/git/trees")) return response({ sha: "new-tree-sha" });
  if (url.endsWith("/git/commits")) return response({ sha: "new-commit-sha" });
  if (url.endsWith("/git/refs")) return response({ ref: "refs/heads/recipe-sync/evt-123" });
  if (url.endsWith("/pulls")) return response({ number: 123, html_url: "https://github.com/owner/repo/pull/123", head: { sha: "new-commit-sha" } });
  throw new Error("Unexpected GitHub API call: " + url);
};
const published = await createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-123", snapshot, isNew: true, fetchImpl: fetchMock });
assert.equal(published.pullRequestNumber, 123);
assert.equal(published.branchName, "recipe-sync/evt-123");
const treeRequest = apiCalls.find((call) => call.url.endsWith("/git/trees"));
const treeBody = JSON.parse(treeRequest.options.body);
assert.deepEqual(treeBody.tree.map((entry) => entry.path).sort(), [
  "content/cookbook/data/indian.json",
  "content/cookbook/data/indian/test-recipe.json",
].sort());
const pullRequestRequest = apiCalls.find((call) => call.url.endsWith("/pulls"));
assert.equal(JSON.parse(pullRequestRequest.options.body).draft, true);
console.log("Recipe GitHub publisher tests passed.");
