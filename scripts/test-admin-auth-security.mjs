import assert from "node:assert/strict";
import { createAdminSession, verifyAdminSession } from "../lib/admin-auth.ts";

const originalSecret = process.env.ADMIN_SESSION_SECRET;

try {
  process.env.ADMIN_SESSION_SECRET = "too-short";
  assert.equal(await createAdminSession(), null, "short signing secrets must be rejected");
  assert.equal(await verifyAdminSession("1.nonce.signature"), false, "short signing secrets must not verify sessions");

  process.env.ADMIN_SESSION_SECRET = "s".repeat(32);
  const session = await createAdminSession();
  assert.ok(session, "a session should be created with a 32-byte secret");
  assert.equal(await verifyAdminSession(session), true, "a newly created session should verify");

  const [expiresAt, nonce, signature] = session.split(".");
  assert.equal(await verifyAdminSession(`${expiresAt}.${nonce}.invalid`), false, "tampered signatures must be rejected");
  assert.equal(await verifyAdminSession("1.nonce.signature"), false, "expired sessions must be rejected");

  console.log("PASS: admin session signing requires a 32-byte secret and rejects tampered or expired sessions.");
} finally {
  if (originalSecret === undefined) delete process.env.ADMIN_SESSION_SECRET;
  else process.env.ADMIN_SESSION_SECRET = originalSecret;
}
