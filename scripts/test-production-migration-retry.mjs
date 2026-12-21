import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync, chmodSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const directory = mkdtempSync(join(tmpdir(), "recipe-migration-retry-"));
const fakePrisma = join(directory, "prisma");
const fakeImporter = join(directory, "fake-importer.mjs");
const counterFile = join(directory, "attempts");
const importMarker = join(directory, "import-ran");
const fakeImporterCode = [
  "import { writeFileSync } from 'node:fs';",
  "writeFileSync(process.env.COOKBOOK_IMPORT_MARKER, process.argv.slice(2).join(' '));",
  "console.log('Cookbook import completed');",
].join("\n");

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
  writeFileSync(fakeImporter, fakeImporterCode);

  const result = spawnSync(
    process.execPath,
    ["scripts/deploy-production-migrations.mjs"],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${directory}:${process.env.PATH ?? ""}`,
        PRISMA_MIGRATE_RETRY_BASE_MS: "1",
        NODE_ENV: "test",
        ENABLE_PRODUCTION_COOKBOOK_IMPORT: "true",
        COOKBOOK_IMPORT_SCRIPT_FOR_TESTS: fakeImporter,
        COOKBOOK_IMPORT_MARKER: importMarker,
      },
    },
  );

  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.equal(readFileSync(counterFile, "utf8"), "3");
  assert.match(result.stderr, /retrying/);
  assert.match(result.stdout, /Migration completed/);
  assert.match(result.stdout, /Cookbook import completed/);
  assert.equal(readFileSync(importMarker, "utf8"), "--apply");

  // Production imports are opt-in so ordinary deployments cannot mutate
  // recipe data before the source identity reconciliation has been reviewed.
  rmSync(importMarker, { force: true });
  const skippedImport = spawnSync(
    process.execPath,
    ["scripts/deploy-production-migrations.mjs"],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${directory}:${process.env.PATH ?? ""}`,
        PRISMA_MIGRATE_RETRY_BASE_MS: "1",
        NODE_ENV: "test",
        COOKBOOK_IMPORT_SCRIPT_FOR_TESTS: fakeImporter,
        COOKBOOK_IMPORT_MARKER: importMarker,
      },
    },
  );
  assert.equal(skippedImport.status, 0, skippedImport.stderr || skippedImport.stdout);
  assert.match(skippedImport.stdout, /Skipping production cookbook import/);
  assert.equal(existsSync(importMarker), false);
  console.log("PASS: production cookbook import is skipped unless explicitly enabled.");

  console.log("PASS: retries transient P1002 advisory-lock failures and runs the cookbook importer after migrations");
  rmSync(importMarker, { force: true });
  writeFileSync(fakePrisma, [
    "#!/usr/bin/env node",
    'console.error("Migration failed permanently");',
    "process.exit(42);",
    "",
  ].join("\n"));
  chmodSync(fakePrisma, 0o755);
  const failedMigration = spawnSync(
    process.execPath,
    ["scripts/deploy-production-migrations.mjs"],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${directory}:${process.env.PATH ?? ""}`,
        PRISMA_MIGRATE_RETRY_BASE_MS: "1",
        NODE_ENV: "test",
        COOKBOOK_IMPORT_SCRIPT_FOR_TESTS: fakeImporter,
        COOKBOOK_IMPORT_MARKER: importMarker,
      },
    },
  );
  assert.equal(failedMigration.status, 42);
  assert.equal(existsSync(importMarker), false);
  console.log("PASS: does not run cookbook import when migrations fail.");
} finally {
  rmSync(directory, { recursive: true, force: true });
}
