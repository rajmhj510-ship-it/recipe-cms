import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHmac } from "node:crypto";
import {
  isValidRecipeGitHubWebhookSignature,
  matchesRecipeGitHubPullRequest,
} from "../lib/recipe-github-webhook.mjs";

// Verify the HTTP handler distinguishes deterministic source conflicts from
// transient verification failures so GitHub webhook redelivery can recover.
const webhookRoute = await readFile(new URL("../app/api/webhooks/github-recipe-sync/route.ts", import.meta.url), "utf8");
assert.match(webhookRoute, /MAX_WEBHOOK_BODY_BYTES = 1_000_000/);
assert.match(webhookRoute, /content-length/);
assert.match(webhookRoute, /totalBytes > MAX_WEBHOOK_BODY_BYTES/);
assert.match(webhookRoute, /status: 413/);
assert.match(webhookRoute, /readWebhookBody\(request\)/);
assert.match(webhookRoute, /if \(error instanceof RecipeGitHubPublishConflict\)/);
assert.match(webhookRoute, /retryableFailures \+= 1/);
assert.match(webhookRoute, /status: 503/);
assert.match(webhookRoute, /data: \{ lastError: message \}/);

// The worker must continue draining independent recipes after an event reaches
// PR_OPEN or is released as FAILED/CONFLICT/CANCELLED. Otherwise one event per
// admin trigger can leave unrelated outbox rows idle indefinitely.
const workerRoute = await readFile(new URL("../app/api/admin/recipe-github-sync/route.ts", import.meta.url), "utf8");
assert.match(workerRoute, /completed\.count !== 1[\s\S]*?scheduleRecipeGitHubSync/);
assert.match(workerRoute, /if \(released\.length > 0\)[\s\S]*?scheduleRecipeGitHubSync/);
assert.match(workerRoute, /Boolean\(process\.env\.RECIPE_GITHUB_SYNC_SECRET\)/);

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
