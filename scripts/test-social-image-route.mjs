import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import pg from "pg";

const { Client } = pg;
const databaseUrl = process.env.DATABASE_URL;
assert.ok(databaseUrl, "DATABASE_URL must point to the disposable CI database.");

const client = new Client({ connectionString: databaseUrl });
const slug = "social-image-route-integration-fixture";
const port = 3210;
const url = `http://127.0.0.1:${port}/recipes/${slug}/social-image`;
let server;

try {
  await client.connect();
  await client.query(
    `INSERT INTO "Recipe" ("title", "slug", "image", "updatedAt")
     VALUES ($1, $2, $3, NOW())
     ON CONFLICT ("slug") DO UPDATE
       SET "title" = EXCLUDED."title",
           "image" = EXCLUDED."image",
           "updatedAt" = NOW()`,
    ["Social Image Integration Fixture", slug, "/logo.png"],
  );

  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
      stdio: "inherit",
    },
  );

  let response;
  let lastError;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`Next.js server exited before becoming ready (code ${server.exitCode}).`);
    }
    try {
      response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      break;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  assert.ok(response, `Next.js server did not become ready: ${lastError}`);
  assert.equal(response.status, 200, `Social image endpoint returned HTTP ${response.status}.`);
  assert.match(response.headers.get("content-type") ?? "", /^image\/png\b/i);

  const image = Buffer.from(await response.arrayBuffer());
  assert.ok(image.length > 1_000, `Generated social image was unexpectedly small: ${image.length} bytes.`);
  assert.deepEqual(
    [...image.subarray(0, 8)],
    [137, 80, 78, 71, 13, 10, 26, 10],
    "Social image response must contain a valid PNG signature.",
  );

  console.log(`PASS: generated recipe social image returned a valid PNG (${image.length} bytes).`);
} finally {
  if (server && server.exitCode === null) {
    server.kill("SIGTERM");
    await new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve();
      };
      const timeout = setTimeout(() => {
        server.kill("SIGKILL");
        finish();
      }, 5_000);
      server.once("exit", finish);
    });
  }

  if (client._connected) {
    try {
      await client.query('DELETE FROM "Recipe" WHERE "slug" = $1', [slug]);
    } finally {
      await client.end();
    }
  }
}
