import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const directory = mkdtempSync(join(tmpdir(), "recipe-migration-retry-"));
const fakePrisma = join(directory, "prisma");
const counterFile = join(directory, "attempts");

try {
  writeFileSync(fakePrisma, `#!/usr/bin/env node
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const file = ${JSON.stringify(counterFile)};
const attempts = existsSync(file) ? Number(readFileSync(file, "utf8")) + 1 : 1;
writeFileSync(file, String(attempts));
if (attempts < 3) {
  console.error("Error: P1002: timed out trying to acquire a postgres advisory lock");
  process.exit(1);
}
console.log("Migration completed");
`);
  chmodSync(fakePrisma, 0o755);

  const result = spawnSync(
    process.execPath,
    ["scripts/deploy-production-migrations.mjs"],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${directory}:${process.env.PATH ?? ""}`,
        PRISMA_MIGRATE_RETRY_BASE_MS: "1",
      },
    },
  );

  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.equal(readFileSync(counterFile, "utf8"), "3");
  assert.match(result.stderr, /retrying/);
  assert.match(result.stdout, /Migration completed/);
  console.log("PASS: retries transient P1002 advisory-lock failures and succeeds");
} finally {
  rmSync(directory, { recursive: true, force: true });
}
