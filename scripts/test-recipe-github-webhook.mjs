import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import {
  isValidRecipeGitHubWebhookSignature,
  matchesRecipeGitHubPullRequest,
} from "../lib/recipe-github-webhook.mjs";

const secret = "test-webhook-secret";
const body = JSON.stringify({ action: "closed" });
const signature = "sha256=" + createHmac("sha256", secret).update(body).digest("hex");

assert.equal(isValidRecipeGitHubWebhookSignature(body, signature, secret), true);
assert.equal(isValidRecipeGitHubWebhookSignature(body, signature, "wrong-secret"), false);
assert.equal(isValidRecipeGitHubWebhookSignature(body + " ", signature, secret), false);
assert.equal(isValidRecipeGitHubWebhookSignature(body, "sha256=invalid", secret), false);
assert.equal(isValidRecipeGitHubWebhookSignature(body, null, secret), false);
assert.equal(isValidRecipeGitHubWebhookSignature(body, signature, ""), false);

const repository = "owner/recipe-catalog";
const validPayload = {
  repository: { full_name: repository },
  pull_request: {
    base: { ref: "main", repo: { full_name: repository } },
    head: { ref: "recipe-sync/clx123-event", repo: { full_name: repository } },
  },
};
assert.equal(matchesRecipeGitHubPullRequest(validPayload, repository), true);
assert.equal(matchesRecipeGitHubPullRequest(validPayload, "owner/other-repo"), false);
assert.equal(matchesRecipeGitHubPullRequest({ ...validPayload, repository: { full_name: "attacker/fork" } }, repository), false);
assert.equal(matchesRecipeGitHubPullRequest({ ...validPayload, pull_request: { ...validPayload.pull_request, base: { ref: "main", repo: { full_name: "attacker/fork" } } } }, repository), false);
assert.equal(matchesRecipeGitHubPullRequest({ ...validPayload, pull_request: { ...validPayload.pull_request, head: { ref: "recipe-sync/clx123-event", repo: { full_name: "attacker/fork" } } } }, repository), false);
assert.equal(matchesRecipeGitHubPullRequest({ ...validPayload, pull_request: { ...validPayload.pull_request, head: { ref: "feature/unrelated", repo: { full_name: repository } } } }, repository), false);
assert.equal(matchesRecipeGitHubPullRequest({ ...validPayload, pull_request: { ...validPayload.pull_request, head: { ref: "../recipe-sync/evil", repo: { full_name: repository } } } }, repository), false);
assert.equal(matchesRecipeGitHubPullRequest(null, repository), false);

console.log("Recipe GitHub webhook validation tests passed.");
