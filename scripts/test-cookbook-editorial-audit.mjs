import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "recipe-editorial-audit-"));
try {
  const cuisineDir = path.join(tempRoot, "nepali");
  fs.mkdirSync(cuisineDir, { recursive: true });
  fs.writeFileSync(
    path.join(cuisineDir, "cross-section-duplicate.json"),
    JSON.stringify({
      id: 999001,
      title: "Audit fixture",
      description: "Fixture for the editorial audit test.",
      time: "10 min",
      difficulty: "Easy",
      servings: "2 servings",
      ingredients: [
        { title: "Dough", items: ["1 tsp salt"] },
        { title: "Filling", items: ["1 tsp salt"] },
      ],
      instruction: [
        { title: "Prepare", steps: ["Mix the filling thoroughly."] },
        { title: "Finish", steps: ["Mix the filling thoroughly."] },
      ],
    }),
  );

  const result = spawnSync(
    process.execPath,
    [path.resolve("scripts/audit-cookbook-editorial.mjs")],
    {
      cwd: process.cwd(),
      env: { ...process.env, COOKBOOK_DATA_DIR: tempRoot },
      encoding: "utf8",
    },
  );

  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Exact repeated steps: 1; exact repeated ingredient entries: 0\./);
  assert.match(
    result.stderr + result.stdout,
    /repeated instruction across recipe sections "Prepare" and "Finish"/,
  );
  console.log("Editorial audit detects repeated steps across sections without flagging repeated ingredients across sections.");

  fs.writeFileSync(
    path.join(cuisineDir, "duplicate-key.json"),
    '{"id":999002,"title":"Ambiguous fixture","title":"Shadowed title"}',
  );
  const ambiguous = spawnSync(
    process.execPath,
    [path.resolve("scripts/audit-cookbook-editorial.mjs")],
    {
      cwd: process.cwd(),
      env: { ...process.env, COOKBOOK_DATA_DIR: tempRoot },
      encoding: "utf8",
    },
  );
  assert.equal(ambiguous.status, 1, ambiguous.stderr || ambiguous.stdout);
  assert.match(
    ambiguous.stderr + ambiguous.stdout,
    /invalid or ambiguous JSON \(duplicate JSON object key/,
  );
  console.log("Editorial audit fails closed when recipe JSON is malformed or contains duplicate keys.");
} finally {
  fs.rmSync(tempRoot, { recursive: true, force: true });
}
