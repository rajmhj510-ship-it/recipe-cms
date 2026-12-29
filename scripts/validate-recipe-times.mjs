import fs from "node:fs";
import path from "node:path";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";

const root = path.resolve(process.env.COOKBOOK_DATA_DIR ?? path.join(process.cwd(), "content/cookbook/data"));
const files = [];
function visit(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) visit(full);
    else if (entry.isFile() && entry.name.endsWith(".json")) files.push(full);
  }
}
visit(root);

let recipes = 0;
const errors = [];
for (const file of files) {
  let value;
  try {
    const source = fs.readFileSync(file, "utf8");
    const duplicates = findDuplicateJsonKeys(source);
    if (duplicates.length) {
      const details = duplicates.map(({ key, line }) => `"${key}" at line ${line}`).join(", ");
      throw new Error(`duplicate JSON object key(s): ${details}`);
    }
    value = JSON.parse(source);
  } catch (error) {
    errors.push(path.relative(process.cwd(), file) + ": invalid JSON (" + error.message + ")");
    continue;
  }
  if (!value || Array.isArray(value) || typeof value !== "object" ||
      typeof value.title !== "string" || !Array.isArray(value.ingredients) ||
      !Array.isArray(value.instruction)) continue;

  recipes++;
  const isEstimated = value.timeIsEstimated === true;
  const hasPrepValue = value.prepTime !== undefined && value.prepTime !== null;
  const hasCookValue = value.cookTime !== undefined && value.cookTime !== null;
  const hasPrepTime = Number.isInteger(value.prepTime) && value.prepTime >= 0;
  const hasCookTime = Number.isInteger(value.cookTime) && value.cookTime >= 0;

  for (const key of ["prepTime", "cookTime"]) {
    const missingValue = value[key] === undefined || value[key] === null;
    if (missingValue && (isEstimated || (!hasPrepValue && !hasCookValue))) continue;
    if (!Number.isInteger(value[key]) || value[key] < 0) {
      errors.push(path.relative(process.cwd(), file) + ": " + key + " must be a non-negative integer when present");
    }
  }

  if (isEstimated && !hasPrepTime && !hasCookTime) {
    errors.push(path.relative(process.cwd(), file) + ": estimated timing must include at least one supported duration");
  } else if (!isEstimated && (hasPrepValue || hasCookValue) && (!hasPrepTime || !hasCookTime)) {
    errors.push(path.relative(process.cwd(), file) + ": editor-entered timing requires both prepTime and cookTime");
  }
}

console.log("Cookbook recipe JSON files checked: " + recipes);
console.log("JSON files scanned: " + files.length);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log("All recipe prep/cook times are valid non-negative minute values.");
}
