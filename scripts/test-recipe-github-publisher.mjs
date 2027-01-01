import assert from "node:assert/strict";
import { createRecipeGitHubPullRequest, verifyRecipeGitHubSourceOnMain, RecipeGitHubPublishConflict } from "../lib/recipe-github-publisher.mjs";
import { serializeRecipeForCookbook } from "../lib/recipe-github-serializer.mjs";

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
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test", repository: "owner/../repo", eventId: "evt", snapshot }),
  (error) => error instanceof RecipeGitHubPublishConflict && /repository configuration is invalid/.test(error.message),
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
const response = (body, status = 200) => ({ ok: status >= 200 && status < 300, status, json: async () => body });
const truncatedPublishFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: true, tree: [] });
  throw new Error("Truncated publish validation must fail before reading source files: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-truncated", snapshot, isNew: true, fetchImpl: truncatedPublishFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /source tree was truncated/.test(error.message),
);
const duplicateRegistry = [{ category: "Indian", file: "data/indian.json" }, { category: " indian ", file: "data/indian-copy.json" }];
const duplicateRegistryFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [{ type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" }] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(duplicateRegistry)).toString("base64") });
  throw new Error("Publisher should reject an ambiguous cuisine registry before reading cuisine files: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-duplicate", snapshot, isNew: true, fetchImpl: duplicateRegistryFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /duplicate category or cuisine file path/.test(error.message),
);
const invalidCuisineRegistry = [{ category: "Indian", file: "data/index.json" }];
const invalidCuisineFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) {
    return response({ type: "file", content: Buffer.from(JSON.stringify(invalidCuisineRegistry)).toString("base64") });
  }
  throw new Error("Publisher should reject the master index as a cuisine index: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-invalid-cuisine", snapshot, isNew: true, fetchImpl: invalidCuisineFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /invalid entry/.test(error.message),
);
const orphanRecipeFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
    { type: "blob", path: "content/cookbook/data/indian/orphan.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify([{ category: "Indian", file: "data/indian.json" }])).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", content: Buffer.from("[]").toString("base64") });
  throw new Error("Publisher should reject an unindexed recipe JSON file: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-orphan", snapshot, isNew: true, fetchImpl: orphanRecipeFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /orphaned\/unindexed recipe file/.test(error.message),
);
const nestedRecipeFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
    { type: "blob", path: "content/cookbook/data/indian/nested/orphan.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify([{ category: "Indian", file: "data/indian.json" }])).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", content: Buffer.from("[]").toString("base64") });
  throw new Error("Publisher should reject a nested recipe JSON path: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-nested", snapshot, isNew: true, fetchImpl: nestedRecipeFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /outside the registered cuisine layout/.test(error.message),
);
const apiCalls = [];
const masterIndex = [{ category: "Indian", file: "data/indian.json" }];
const fetchMock = async (url, options = {}) => {
  apiCalls.push({ url, options });
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [{ type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" }] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", sha: "master-blob", content: Buffer.from(JSON.stringify(masterIndex)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", sha: "indian-blob", content: Buffer.from("[]").toString("base64") });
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
const retryFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [{ type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" }] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(masterIndex)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", content: Buffer.from("[]").toString("base64") });
  if (url.endsWith("/git/ref/heads/recipe-sync/evt-retry")) return response({ object: { sha: "existing-commit-sha" } });
  if (url.includes("/pulls?state=open&head=")) return response([{ number: 125, html_url: "https://github.com/owner/repo/pull/125", base: { ref: "main" }, head: { sha: "existing-commit-sha", repo: { full_name: "owner/repo" } } }]);
  throw new Error("Unexpected retry GitHub API call: " + url);
};
const retried = await createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-retry", snapshot, isNew: true, fetchImpl: retryFetch });
assert.equal(retried.pullRequestNumber, 125);
assert.equal(retried.publishedCommitSha, "existing-commit-sha");
const mismatchedRetryFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [{ type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" }] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(masterIndex)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", content: Buffer.from("[]").toString("base64") });
  if (url.endsWith("/git/ref/heads/recipe-sync/evt-retry")) return response({ object: { sha: "existing-commit-sha" } });
  if (url.includes("/pulls?state=open&head=")) return response([{ number: 126, html_url: "https://github.com/owner/repo/pull/126", base: { ref: "main" }, head: { sha: "different-commit-sha", repo: { full_name: "owner/repo" } } }]);
  throw new Error("Unexpected mismatched retry GitHub API call: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-retry", snapshot, isNew: true, fetchImpl: mismatchedRetryFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /does not match the expected repository, base branch, or commit/.test(error.message),
);
const updateSnapshot = { ...snapshot, category: { name: "Arabic" }, slug: "renamed-recipe", title: "Updated Test Recipe", image: "/cookbook/images/arabic/renamed-recipe.jpg" };
const updateCalls = [];
const oldIndexEntry = { id: 3007, title: "Test Recipe", category: "Indian", file: "data/indian/old-recipe.json", image: snapshot.image, time: "30 min", difficulty: "Medium", description: snapshot.description, servings: "2" };
const masterWithTwoCuisines = [{ category: "Indian", file: "data/indian.json" }, { category: "Arabic", file: "data/arabic.json" }];
const updateFetch = async (url, options = {}) => {
  updateCalls.push({ url, options });
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "public/cookbook/images/arabic/renamed-recipe.jpg" },
    { type: "blob", path: "content/cookbook/data/indian/old-recipe.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(masterWithTwoCuisines)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify([oldIndexEntry])).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/arabic.json?ref=main-sha")) return response({ type: "file", content: Buffer.from("[]").toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian/old-recipe.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify({ id: 3007 })).toString("base64") });
  if (url.endsWith("/git/ref/heads/recipe-sync/evt-456")) return response({ message: "Not Found" }, 404);
  if (url.endsWith("/git/blobs")) return response({ sha: "update-blob-" + updateCalls.length });
  if (url.endsWith("/git/trees")) return response({ sha: "update-tree-sha" });
  if (url.endsWith("/git/commits")) return response({ sha: "update-commit-sha" });
  if (url.endsWith("/git/refs")) return response({ ref: "refs/heads/recipe-sync/evt-456" });
  if (url.endsWith("/pulls")) return response({ number: 124, html_url: "https://github.com/owner/repo/pull/124", head: { sha: "update-commit-sha" } });
  throw new Error("Unexpected update GitHub API call: " + url);
};
const updated = await createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-456", snapshot: updateSnapshot, isNew: false, fetchImpl: updateFetch });
assert.equal(updated.pullRequestNumber, 124);
const updateTreeRequest = updateCalls.find((call) => call.url.endsWith("/git/trees"));
const updateTreeEntries = JSON.parse(updateTreeRequest.options.body).tree;
assert(updateTreeEntries.some((entry) => entry.path === "content/cookbook/data/arabic/renamed-recipe.json" && entry.sha));
assert(updateTreeEntries.some((entry) => entry.path === "content/cookbook/data/indian/old-recipe.json" && entry.sha === null));
assert(updateTreeEntries.some((entry) => entry.path === "content/cookbook/data/indian.json"));
assert(updateTreeEntries.some((entry) => entry.path === "content/cookbook/data/arabic.json"));
const crossCuisineOldIndex = [{ ...oldIndexEntry, file: "data/arabic/old-recipe.json" }];
const crossCuisineFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "main-sha" } });
  if (url.endsWith("/git/commits/main-sha")) return response({ tree: { sha: "base-tree-sha" } });
  if (url.includes("/git/trees/base-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "public/cookbook/images/arabic/renamed-recipe.jpg" },
    { type: "blob", path: "content/cookbook/data/arabic/old-recipe.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(masterWithTwoCuisines)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(crossCuisineOldIndex)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/arabic.json?ref=main-sha")) return response({ type: "file", content: Buffer.from("[]").toString("base64") });
  throw new Error("Publisher should reject an existing recipe path outside its cuisine: " + url);
};
await assert.rejects(
  () => createRecipeGitHubPullRequest({ token: "test-token", repository: "owner/repo", eventId: "evt-cross-cuisine-path", snapshot: updateSnapshot, isNew: false, fetchImpl: crossCuisineFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /invalid recipe index entry/.test(error.message),
);

const expectedSource = serializeRecipeForCookbook(snapshot);
const verifiedMaster = [{ category: "Indian", file: "data/indian.json" }];
const verifiedIndex = [{ id: expectedSource.id, title: expectedSource.title, category: expectedSource.category, file: "data/indian/test-recipe.json", image: expectedSource.image, time: expectedSource.time, difficulty: expectedSource.difficulty, description: expectedSource.description, servings: expectedSource.servings }];
const verifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedMaster)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedIndex)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian/test-recipe.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(expectedSource, null, 2) + "\n").toString("base64") });
  throw new Error("Unexpected verification GitHub API call: " + url);
};
const verified = await verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: verifyFetch });
assert.equal(verified.verified, true);
assert.equal(verified.mainSha, "verified-main-sha");
const missingImageVerifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedMaster)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedIndex)).toString("base64") });
  throw new Error("Unexpected missing-image verification API call: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: missingImageVerifyFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /Merged recipe image is missing/.test(error.message),
);
const orphanVerifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
    { type: "blob", path: "content/cookbook/data/indian/orphan.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedMaster)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedIndex)).toString("base64") });
  throw new Error("Unexpected orphan verification API call: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: orphanVerifyFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /orphaned\/unindexed recipe file after merge/.test(error.message),
);
const duplicateVerifiedIndex = [
  verifiedIndex[0],
  { ...verifiedIndex[0], title: "Duplicate ID recipe", file: "data/indian/duplicate-id-recipe.json" },
];
const duplicateIdVerifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
    { type: "blob", path: "content/cookbook/data/indian/duplicate-id-recipe.json" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedMaster)).toString("base64") });
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=verified-main-sha")) return response({ type: "file", content: Buffer.from(JSON.stringify(duplicateVerifiedIndex)).toString("base64") });
  throw new Error("Unexpected duplicate-ID verification API call: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: duplicateIdVerifyFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /duplicate recipe ID after merge/.test(error.message),
);
const wrongPathIndex = [{ ...verifiedIndex[0], file: "data/indian/other-recipe.json" }];
const wrongPathTree = [
  { type: "blob", path: "content/cookbook/data/indian/other-recipe.json" },
  { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
];
const wrongPathFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: wrongPathTree });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) {
    return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedMaster)).toString("base64") });
  }
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=verified-main-sha")) {
    return response({ type: "file", content: Buffer.from(JSON.stringify(wrongPathIndex)).toString("base64") });
  }
  throw new Error("Verification should reject an unexpected recipe path before reading it: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: wrongPathFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /unsafe or unexpected recipe path/.test(error.message),
);
const ambiguousVerifiedMaster = [
  { category: "Indian", file: "data/indian.json" },
  { category: " indian ", file: "data/indian-copy.json" },
];
const ambiguousVerifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) {
    return response({ type: "file", content: Buffer.from(JSON.stringify(ambiguousVerifiedMaster)).toString("base64") });
  }
  throw new Error("Merge verification should reject an ambiguous registry before reading cuisine files: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: ambiguousVerifyFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /duplicate category or cuisine file path/.test(error.message),
);
const invalidJsonVerifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) return response({ truncated: false, tree: [
    { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
    { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
  ] });
  if (url.includes("/contents/content/cookbook/data/index.json?ref=verified-main-sha")) {
    return response({ type: "file", content: Buffer.from(JSON.stringify(verifiedMaster)).toString("base64") });
  }
  if (url.includes("/contents/content/cookbook/data/indian.json?ref=verified-main-sha")) {
    return response({ type: "file", content: Buffer.from("not-json").toString("base64") });
  }
  throw new Error("Unexpected invalid JSON verification API call: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: invalidJsonVerifyFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /contains invalid JSON/.test(error.message),
);
const truncatedVerifyFetch = async (url) => {
  if (url.endsWith("/git/ref/heads/main")) return response({ object: { sha: "verified-main-sha" } });
  if (url.endsWith("/git/commits/verified-main-sha")) return response({ tree: { sha: "verified-tree-sha" } });
  if (url.includes("/git/trees/verified-tree-sha?recursive=1")) {
    return response({ truncated: true, tree: [
      { type: "blob", path: "content/cookbook/data/indian/test-recipe.json" },
      { type: "blob", path: "public/cookbook/images/indian/test-recipe.jpg" },
    ] });
  }
  throw new Error("Truncated merge verification must fail before reading individual source files: " + url);
};
await assert.rejects(
  () => verifyRecipeGitHubSourceOnMain({ token: "test-token", repository: "owner/repo", snapshot, fetchImpl: truncatedVerifyFetch }),
  (error) => error instanceof RecipeGitHubPublishConflict && /source tree was truncated/.test(error.message),
);
console.log("Recipe GitHub publisher and merge verification tests passed.");
