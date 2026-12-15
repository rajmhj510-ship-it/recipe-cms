import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "recipe-time-validation-"));
const validator = path.resolve("scripts/validate-recipe-times.mjs");

function runCase(name, timing, expectedSuccess) {
  const directory = path.join(root, name);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(
    path.join(directory, "recipe.json"),
    JSON.stringify({
      title: "Validation fixture",
      ingredients: [],
      instruction: [],
      ...timing,
    }),
  );

  const result = spawnSync(process.execPath, [validator], {
    cwd: process.cwd(),
    encoding: "utf8",
    env: { ...process.env, COOKBOOK_DATA_DIR: directory },
  });
  assert.equal(
    result.status === 0,
    expectedSuccess,
    name + ":\n" + result.stdout + result.stderr,
  );
  console.log("PASS:", name);
}

try {
  runCase("estimated prep time may be omitted when unsupported", {
    cookTime: 30,
    timeIsEstimated: true,
  }, true);
  runCase("estimated cook time may be omitted when unsupported", {
    prepTime: 12,
    timeIsEstimated: true,
  }, true);
  runCase("estimated recipes need at least one supported duration", {
    timeIsEstimated: true,
  }, false);
  runCase("recipes with no supported timing data remain valid", {}, true);
  runCase("editor-entered timing requires both durations", {
    prepTime: 12,
  }, false);
  runCase("complete editor-entered timing remains valid", {
    prepTime: 12,
    cookTime: 30,
  }, true);
  runCase("negative estimated durations are rejected", {
    prepTime: -1,
    cookTime: 30,
    timeIsEstimated: true,
  }, false);
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
