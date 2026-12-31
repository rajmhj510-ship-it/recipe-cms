import assert from "node:assert/strict";
import { RecipeGitHubPublishConflict } from "../lib/recipe-github-publisher.mjs";
assert.equal(typeof RecipeGitHubPublishConflict, "function");
assert.throws(() => { throw new RecipeGitHubPublishConflict("source ID mismatch"); }, /source ID mismatch/);
console.log("Recipe GitHub publisher conflict tests passed.");
