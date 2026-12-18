import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [page, api] = await Promise.all([
  readFile(new URL("../app/auth/reset-password/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/api/auth/[...path]/route.ts", import.meta.url), "utf8"),
]);

assert.match(page, /notFound\(\)/);
assert.doesNotMatch(page, /PasswordRecoveryForm|searchParams/);
assert.match(api, /status: 404/);
assert.doesNotMatch(api, /getAuth|createNeonAuth/);

console.log("PASS: public password recovery and member-auth API endpoints are disabled.");
