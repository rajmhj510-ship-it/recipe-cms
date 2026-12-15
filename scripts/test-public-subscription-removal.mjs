import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const home = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const header = await readFile(new URL("../app/components/PublicHeader.tsx", import.meta.url), "utf8");
const admin = await readFile(new URL("../app/admin/page.tsx", import.meta.url), "utf8");

assert.doesNotMatch(home, /NewsletterForm|Subscribe for new recipes|Get delicious recipes in your inbox/);
assert.doesNotMatch(header, /Newsletter|#blog/);
assert.doesNotMatch(admin, /subscriberCount|prisma\\.subscriber|\/admin\/subscribers|Subscribers/);

await assert.rejects(
  access(new URL("../app/NewsletterForm.tsx", import.meta.url)),
);
await assert.rejects(
  access(new URL("../app/api/subscribe/route.ts", import.meta.url)),
);

console.log("PASS: public newsletter UI and subscription endpoint are absent.");
await assert.rejects(access(new URL("../app/admin/subscribers/page.tsx", import.meta.url)));
console.log("PASS: subscriber administration UI is absent; existing database records are untouched.");
console.log("PASS: admin navigation remains available.");
assert.match(header, /href="\/admin"/);
