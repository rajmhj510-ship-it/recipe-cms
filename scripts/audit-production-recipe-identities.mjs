import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";
import { auditRecipeSourceIdentities } from "../lib/recipe-source-identity-audit.mjs";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";

const cookbookRoot = path.resolve("content/cookbook");
const dataRoot = path.join(cookbookRoot, "data");
const masterPath = path.join(dataRoot, "index.json");
const connectionString = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!connectionString) {
  console.error("Set DATABASE_URL_UNPOOLED or DATABASE_URL to run this read-only audit.");
  process.exit(1);
}

function readJson(file) {
  const source = fs.readFileSync(file, "utf8");
  const duplicates = findDuplicateJsonKeys(source);
  if (duplicates.length) {
    const details = duplicates.map(({ key, line }) => `"${key}" at line ${line}`).join(", ");
    throw new Error(`Duplicate JSON object key(s) in ${file}: ${details}`);
  }
  return JSON.parse(source);
}

function safePath(root, relativePath) {
  const resolved = path.resolve(root, relativePath);
  const relative = path.relative(root, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Source path escapes cookbook root: ${relativePath}`);
  }
  return resolved;
}

const master = readJson(masterPath);
if (!Array.isArray(master)) throw new Error("Cookbook master index must be an array.");

const sourceRecords = [];
for (const cuisine of master) {
  if (!cuisine || typeof cuisine.file !== "string") {
    throw new Error("Cookbook master index contains an invalid cuisine entry.");
  }
  const indexPath = safePath(cookbookRoot, cuisine.file);
  const entries = readJson(indexPath);
  if (!Array.isArray(entries)) throw new Error(`${cuisine.file} must contain an array.`);
  sourceRecords.push(...entries);
}

const client = new Client({ connectionString });
let databaseRows;
try {
  await client.connect();
  await client.query("BEGIN READ ONLY");
  const result = await client.query(
    'SELECT id, title, slug, "githubId" FROM public."Recipe" ORDER BY id',
  );
  databaseRows = result.rows;
  await client.query("COMMIT");
} catch (error) {
  try {
    await client.query("ROLLBACK");
  } catch {
    // Preserve the original read-only audit error.
  }
  throw error;
} finally {
  await client.end();
}

const report = auditRecipeSourceIdentities(databaseRows, sourceRecords);
console.log("Read-only production recipe source identity audit");
console.log(`Database rows: ${report.databaseRowCount}`);
console.log(`Current source records: ${report.sourceRecordCount}`);
console.log(`Rows with githubId: ${report.linkedRowCount}`);
console.log(`Unique slug/file matches already aligned: ${report.counts.aligned}`);
console.log(`Linked source-ID mismatches: ${report.counts.mismatched}`);
console.log(`  Candidate target occupied: ${report.counts.mismatchedTargetOccupied}`);
console.log(`  Candidate target unoccupied: ${report.counts.mismatchedTargetFree}`);
console.log(`Unlinked unique slug/file matches: ${report.counts.unlinked}`);
console.log(`Ambiguous slug/file matches: ${report.counts.ambiguous}`);
console.log(`Linked IDs absent from source index: ${report.counts.unmatchedLinked}`);
console.log(`Additional legacy rows occupying candidate IDs: ${report.counts.externalTargetOccupants}`);

if (report.mismatched.length) {
  console.log("\\nLinked mismatches:");
  for (const row of report.mismatched) {
    const target = row.targetOccupied
      ? `occupied by ${row.targetOccupants.map((item) => `#${item.databaseId} ${item.title}`).join("; ")}`
      : "unoccupied";
    console.log(
      `- DB #${row.databaseId} ${row.title}: ${row.currentGithubId} -> ${row.candidateGithubId} (${row.sourceFile}; target ${target})`,
    );
  }
}

if (report.ambiguous.length) {
  console.log("\\nAmbiguous slug matches:");
  for (const row of report.ambiguous) {
    console.log(`- DB #${row.databaseId} ${row.title} (${row.slug}): ${row.candidates.map((item) => `${item.id} ${item.file}`).join("; ")}`);
  }
}

if (report.unmatchedLinked.length) {
  console.log("\\nLinked IDs absent from current source index:");
  for (const row of report.unmatchedLinked) {
    console.log(`- DB #${row.databaseId} ${row.title}: githubId ${row.githubId}`);
  }
}

if (report.externalTargetOccupants.length) {
  console.log("\\nAdditional legacy rows occupying candidate IDs (not filename-matched mismatches):");
  for (const row of report.externalTargetOccupants) {
    console.log(
      `- DB #${row.databaseId} ${row.title} (slug ${row.slug}): githubId ${row.githubId}; current source ${row.currentSourceTitle ?? "not in current index"}`,
    );
  }
}

console.log("\\nNo database writes were performed.");
