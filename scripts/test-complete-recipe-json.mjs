import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const root = mkdtempSync(path.join(os.tmpdir(), "recipe-json-completion-"));
const cuisine = path.join(root, "nepali");
mkdirSync(cuisine, { recursive: true });
const validFile = path.join(cuisine, "valid.json");
const duplicateFile = path.join(cuisine, "duplicate.json");
const valid = {
  title: "Completion fixture",
  category: "Nepali",
  ingredients: [{ title: "Ingredients", items: ["1 tbsp salt"] }],
  instruction: [{ title: "Method", steps: ["Mix the ingredients."] }],
};
const original = JSON.stringify(valid, null, 2) + "\n";
writeFileSync(validFile, original);
writeFileSync(
  duplicateFile,
  '{"title":"Ambiguous fixture","title":"Shadowed title","ingredients":[],"instruction":[]}',
);

function run() {
  return spawnSync(process.execPath, ["scripts/complete-recipe-json.mjs"], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: { ...process.env, COOKBOOK_DATA_DIR: root },
  });
}

try {
  const ambiguous = run();
  assert.notEqual(ambiguous.status, 0, ambiguous.stdout);
  assert.match(ambiguous.stderr + ambiguous.stdout, /duplicate JSON object key/);
  assert.equal(readFileSync(validFile, "utf8"), original, "dry-run and failed scan must not modify valid recipe data");

  rmSync(duplicateFile);
  const malformedFile = path.join(cuisine, "malformed.json");
  writeFileSync(malformedFile, '{"title":"Truncated recipe"');
  const malformed = run();
  assert.notEqual(malformed.status, 0, malformed.stdout);
  assert.match(malformed.stderr + malformed.stdout, /Invalid or ambiguous recipe JSON/);
  rmSync(malformedFile);

  const clean = run();
  assert.equal(clean.status, 0, clean.stderr || clean.stdout);
  assert.match(clean.stdout, /Recipe records reviewed: 1/);
  assert.equal(readFileSync(validFile, "utf8"), original, "default mode must remain read-only");

  console.log("PASS: metadata completion rejects duplicate-key JSON and remains read-only by default.");
} finally {
  rmSync(root, { recursive: true, force: true });
}
