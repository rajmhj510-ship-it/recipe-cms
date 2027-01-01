import "server-only";
import { after } from "next/server";
import { cookies } from "next/headers";
import { COOKIE_NAME } from "@/lib/admin-auth";
import { isRecipeGitHubSyncEnabled } from "@/lib/recipe-github-sync-feature-gate.mjs";

type TriggerOptions = { useBearerSecret?: boolean };

export async function scheduleRecipeGitHubSync(options: TriggerOptions = {}) {
  if (!isRecipeGitHubSyncEnabled()) return;
  const requestHeaders: Record<string, string> = {};
  if (options.useBearerSecret) {
    const secret = process.env.RECIPE_GITHUB_SYNC_SECRET;
    if (!secret) return;
    requestHeaders.Authorization = "Bearer " + secret;
  } else {
    const session = (await cookies()).get(COOKIE_NAME)?.value;
    if (!session) return;
    requestHeaders.Cookie = COOKIE_NAME + "=" + session;
  }
  const baseUrl = process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "http://localhost:3000";
  after(async () => {
    try {
      await fetch(baseUrl + "/api/admin/recipe-github-sync", { method: "POST", headers: requestHeaders, cache: "no-store" });
    } catch {
      // The durable outbox event remains pending/failed and can be retried from admin.
    }
  });
}
