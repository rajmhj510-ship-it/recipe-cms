import { createHmac, timingSafeEqual } from "node:crypto";

export function isValidRecipeGitHubWebhookSignature(body, signature, secret) {
  if (typeof body !== "string" || typeof secret !== "string" || !secret ||
      typeof signature !== "string" || !/^sha256=[a-f0-9]{64}$/i.test(signature)) return false;
  const expected = Buffer.from("sha256=" + createHmac("sha256", secret).update(body).digest("hex"));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export function matchesRecipeGitHubPullRequest(payload, repository) {
  if (!payload || typeof payload !== "object" || typeof repository !== "string" || !repository.trim()) return false;
  const pull = payload.pull_request;
  return payload.repository?.full_name === repository &&
    pull?.base?.repo?.full_name === repository &&
    pull?.head?.repo?.full_name === repository &&
    typeof pull?.head?.ref === "string" &&
    /^recipe-sync\/[a-zA-Z0-9-]+$/.test(pull.head.ref);
}
