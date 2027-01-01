import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHmac } from "node:crypto";
import {
  isValidRecipeGitHubWebhookSignature,
  matchesRecipeGitHubPullRequest,
  MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES,
  readRecipeGitHubWebhookBody,
} from "../lib/recipe-github-webhook.mjs";

function readableBody(chunks) {
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(chunk);
      controller.close();
    },
  });
}

// Exercise the actual streamed-body limit, including multibyte UTF-8 split
// across chunks, exact-boundary acceptance, declared-length rejection, and
// chunked/unknown-length overflow.
assert.equal(MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES, 1_000_000);
assert.equal(await readRecipeGitHubWebhookBody(null, null), "");
assert.equal(await readRecipeGitHubWebhookBody(readableBody([Buffer.from("small")]), "5"), "small");
const unicode = Buffer.from("नमस्ते");
assert.equal(
  await readRecipeGitHubWebhookBody(readableBody([unicode.subarray(0, 2), unicode.subarray(2)]), null),
  "नमस्ते",
);
assert.equal(
  (await readRecipeGitHubWebhookBody(readableBody([new Uint8Array(MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES)]), null)).length,
  MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES,
);
assert.equal(
  await readRecipeGitHubWebhookBody(readableBody([new Uint8Array(MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES + 1)]), null),
  null,
);
assert.equal(
  await readRecipeGitHubWebhookBody(readableBody([Buffer.from("ignored")]), "1000001"),
  null,
);
assert.equal(
  await readRecipeGitHubWebhookBody(readableBody([Buffer.from("small")]), "invalid"),
  "small",
);
const cancelFailure = new ReadableStream({
  start(controller) {
    controller.enqueue(new Uint8Array(MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES + 1));
  },
  cancel() {
    throw new Error("simulated stream cancellation failure");
  },
});
assert.equal(await readRecipeGitHubWebhookBody(cancelFailure, null), null);

// Verify the HTTP handler distinguishes deterministic source conflicts from
// transient verification failures so GitHub webhook redelivery can recover.
const webhookRoute = await readFile(new URL("../app/api/webhooks/github-recipe-sync/route.ts", import.meta.url), "utf8");
assert.match(webhookRoute, /readRecipeGitHubWebhookBody\(request\.body, request\.headers\.get\("content-length"\)\)/);
assert.match(webhookRoute, /status: 413/);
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
