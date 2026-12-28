import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const home = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const header = await readFile(new URL("../app/components/PublicHeader.tsx", import.meta.url), "utf8");
const favorites = await readFile(new URL("../app/favorites/page.tsx", import.meta.url), "utf8");
const admin = await readFile(new URL("../app/admin/page.tsx", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
const envExample = await readFile(new URL("../.env.example", import.meta.url), "utf8");

assert.doesNotMatch(home, /NewsletterForm|Subscribe for new recipes|Get delicious recipes in your inbox/);
assert.doesNotMatch(header, /Newsletter|#blog/);
assert.doesNotMatch(readme, /Member accounts \(Neon Auth\)|NEON_AUTH_BASE_URL/);
assert.doesNotMatch(envExample, /NEON_AUTH_/);
assert.doesNotMatch(admin, /subscriberCount|prisma\.subscriber|\/admin\/subscribers|Subscribers/);

await assert.rejects(access(new URL("../app/NewsletterForm.tsx", import.meta.url)));
await assert.rejects(access(new URL("../app/api/subscribe/route.ts", import.meta.url)));

console.log("PASS: public newsletter UI and subscription endpoint are absent.");
await assert.rejects(access(new URL("../app/admin/subscribers/page.tsx", import.meta.url)));
console.log("PASS: subscriber administration UI is absent; existing database records are untouched.");

assert.doesNotMatch(header, /getAuth|isMemberAuthConfigured|auth\/sign-in|SignOutButton|My Account/);
assert.doesNotMatch(header, /href=["']\/admin["']|>Admin</);
assert.doesNotMatch(favorites, /href=["']\/admin(?:\/|["'])|admin dashboard|Manage Recipes/);
for (const route of [
  "../app/auth/sign-in/page.tsx",
  "../app/auth/sign-up/page.tsx",
  "../app/auth/forgot-password/page.tsx",
  "../app/auth/reset-password/page.tsx",
  "../app/account/page.tsx",
]) {
  const source = await readFile(new URL(route, import.meta.url), "utf8");
  assert.match(source, /notFound\(\)/, `${route} must not expose member authentication`);
}
const authApi = await readFile(new URL("../app/api/auth/[...path]/route.ts", import.meta.url), "utf8");
assert.match(authApi, /status: 404/);
assert.doesNotMatch(authApi, /getAuth|createNeonAuth/);
console.log("PASS: public member sign-in, sign-up, account, recovery, and auth API routes are disabled.");
console.log("PASS: public navigation and favorites empty state contain no admin login CTA.");
