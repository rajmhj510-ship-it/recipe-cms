import assert from "node:assert/strict";
import { isRecipeGitHubSyncEnabled } from "../lib/recipe-github-sync-feature-gate.mjs";

assert.equal(isRecipeGitHubSyncEnabled({}), false);
assert.equal(isRecipeGitHubSyncEnabled({ RECIPE_GITHUB_SYNC_ENABLED: "false" }), false);
assert.equal(isRecipeGitHubSyncEnabled({ RECIPE_GITHUB_SYNC_ENABLED: "TRUE" }), false);
assert.equal(isRecipeGitHubSyncEnabled({ RECIPE_GITHUB_SYNC_ENABLED: "true" }), true);
console.log("Recipe GitHub sync feature gate tests passed.");
