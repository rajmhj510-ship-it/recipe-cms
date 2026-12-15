import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [page, config] = await Promise.all([
  readFile(new URL("../app/auth/reset-password/page.tsx", import.meta.url), "utf8"),
  readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
]);

assert.match(page, /robots:\s*\{\s*index:\s*false,\s*follow:\s*false\s*\}/);
assert.match(page, /referrer:\s*"no-referrer"/);

const resetRouteHeader = config.indexOf('source: "/auth/reset-password"');
const globalHeader = config.indexOf('source: "/(.*)"');
assert.notEqual(resetRouteHeader, -1, "password reset route must have a dedicated header rule");
assert.ok(globalHeader < resetRouteHeader, "route-specific referrer policy must override the global policy");
assert.match(config.slice(resetRouteHeader), /key: "Referrer-Policy", value: "no-referrer"/);

console.log("PASS: password reset pages are noindex and never send reset tokens in Referer headers.");
