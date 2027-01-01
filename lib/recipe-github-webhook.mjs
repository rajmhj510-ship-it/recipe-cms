import { createHmac, timingSafeEqual } from "node:crypto";

export const MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES = 1_000_000;

export async function readRecipeGitHubWebhookBody(body, contentLength) {
  const declaredLength = contentLength === null ? null : Number(contentLength);
  if (declaredLength !== null && Number.isFinite(declaredLength) &&
      declaredLength > MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES) return null;
  if (!body) return "";
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let totalBytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_RECIPE_GITHUB_WEBHOOK_BODY_BYTES) {
        await reader.cancel().catch(() => {});
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } finally {
    reader.releaseLock();
  }
}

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
    /^recipe-sync\\/[a-zA-Z0-9-]+$/.test(pull.head.ref);
}
