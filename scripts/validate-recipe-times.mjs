import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd(), "content/cookbook/data");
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
    value = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(path.relative(process.cwd(), file) + ": invalid JSON (" + error.message + ")");
    continue;
  }
  if (!value || Array.isArray(value) || typeof value !== "object" ||
      typeof value.title !== "string" || !Array.isArray(value.ingredients) ||
      !Array.isArray(value.instruction)) continue;

  recipes++;
  for (const key of ["prepTime", "cookTime"]) {
    if (!Number.isInteger(value[key]) || value[key] < 0) {
      errors.push(path.relative(process.cwd(), file) + ": " + key + " must be a non-negative integer");
    }
  }
  if (value.timeIsEstimated !== true && (!Number.isInteger(value.prepTime) || !Number.isInteger(value.cookTime))) {
    errors.push(path.relative(process.cwd(), file) + ": incomplete estimated timing metadata");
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
