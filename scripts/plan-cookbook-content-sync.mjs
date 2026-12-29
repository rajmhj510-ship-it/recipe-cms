import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";
import { buildCookbookContentSyncPlan } from "../lib/cookbook-content-sync-plan.mjs";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";

const cookbookRoot = path.resolve("content/cookbook");
const dataRoot = path.join(cookbookRoot, "data");
const connectionString = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!connectionString) {
  console.error("Set DATABASE_URL_UNPOOLED or DATABASE_URL to run this read-only sync plan.");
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

function safeSourcePath(relativePath) {
  const resolved = path.resolve(cookbookRoot, relativePath);
  const relative = path.relative(cookbookRoot, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error(`Source path escapes cookbook root: ${relativePath}`);
  }
  return resolved;
}

const master = readJson(path.join(dataRoot, "index.json"));
if (!Array.isArray(master)) throw new Error("Cookbook master index must be an array.");

const sourceRecords = [];
for (const cuisine of master) {
  const indexFile = safeSourcePath(cuisine.file);
  const entries = readJson(indexFile);
  if (!Array.isArray(entries)) throw new Error(`${cuisine.file} must contain an array.`);
  for (const entry of entries) {
    const recipeFile = safeSourcePath(entry.file);
    const recipe = readJson(recipeFile);
    sourceRecords.push({ ...recipe, file: entry.file });
  }
}

const client = new Client({ connectionString });
let databaseRows;
try {
  await client.connect();
  await client.query("BEGIN READ ONLY");
  const result = await client.query(`
    SELECT
      r.id,
      r."githubId",
      r.title,
      r.slug,
      r.description,
      r.servings,
      r."yieldLabel",
      r."servingSuggestions",
      r."chefTips",
      c.name AS category,
      COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'title', s.title,
            'items', COALESCE((
              SELECT jsonb_agg(i.text ORDER BY i.position)
              FROM public."IngredientItem" i
              WHERE i."sectionId" = s.id
            ), '[]'::jsonb)
          ) ORDER BY s.position
        )
        FROM public."IngredientSection" s
        WHERE s."recipeId" = r.id
      ), '[]'::jsonb) AS "ingredientSections",
      COALESCE((
        SELECT jsonb_agg(
          jsonb_build_object(
            'title', s.title,
            'steps', COALESCE((
              SELECT jsonb_agg(i.text ORDER BY i.position)
              FROM public."InstructionStep" i
              WHERE i."sectionId" = s.id
            ), '[]'::jsonb)
          ) ORDER BY s.position
        )
        FROM public."InstructionSection" s
        WHERE s."recipeId" = r.id
      ), '[]'::jsonb) AS "instructionSections"
    FROM public."Recipe" r
    LEFT JOIN public."Category" c ON c.id = r."categoryId"
    ORDER BY r.id
  `);
  databaseRows = result.rows.map((row) => ({
    ...row,
    category: row.category ? { name: row.category } : null,
  }));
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

const plan = buildCookbookContentSyncPlan(databaseRows, sourceRecords);
const focusIds = process.argv.includes("--focus-five")
  ? new Set([112, 404, 406, 524, 708])
  : null;
if (focusIds) {
  plan.matched = plan.matched.filter((row) => focusIds.has(row.sourceId));
  plan.missingDatabase = plan.missingDatabase.filter((row) => focusIds.has(row.sourceId));
  plan.changedRecipeCount = plan.matched.filter((row) => row.changes.length > 0).length;
  plan.unchangedRecipeCount = plan.matched.length - plan.changedRecipeCount;
  plan.changedFields = {};
  for (const row of plan.matched) {
    for (const change of row.changes) {
      plan.changedFields[change.field] = (plan.changedFields[change.field] ?? 0) + 1;
    }
  }
}

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(plan, null, 2));
} else {
  console.log("Read-only cookbook content synchronization plan");
  console.log(`Database recipes: ${plan.databaseRecipeCount}`);
  console.log(`Source recipes: ${plan.sourceRecipeCount}`);
  console.log(`Exact-ID matches: ${plan.matchedCount}`);
  console.log(`Changed matched recipes: ${plan.changedRecipeCount}`);
  console.log(`Unchanged matched recipes: ${plan.unchangedRecipeCount}`);
  console.log(`Source recipes without a DB match: ${plan.missingDatabaseCount}`);
  console.log(`DB recipes without a current source ID: ${plan.unmatchedDatabaseCount}`);
  console.log(`Unlinked legacy DB rows: ${plan.unlinkedDatabaseCount}`);
  console.log(`Unlinked rows with a unique slug candidate: ${plan.unlinkedSlugCandidateCount}`);
  console.log(`Unlinked rows with ambiguous slug candidates: ${plan.ambiguousUnlinkedDatabaseCount}`);
  console.log(`Linked rows with source-ID/slug conflicts: ${plan.identityConflictCount}`);
  console.log("Field differences:");
  for (const [field, count] of Object.entries(plan.changedFields)) {
    console.log(`  ${field}: ${count}`);
  }
  for (const row of plan.matched.filter((item) => item.changes.length)) {
    console.log(`\\n- ${row.title} (DB #${row.databaseId}, source ID ${row.sourceId})`);
    for (const change of row.changes) {
      console.log(`  ${change.field} [${change.ownership}]`);
      console.log(`    database: ${JSON.stringify(change.current)}`);
      console.log(`    source:   ${JSON.stringify(change.source)}`);
    }
  }
  if (plan.unlinkedSlugCandidates.length) {
    console.log("\\nUnlinked legacy rows with unique slug candidates (manual review only):");
    for (const row of plan.unlinkedSlugCandidates) {
      console.log(`- DB #${row.databaseId} ${row.title}: candidate source ID ${row.candidateSourceId} (${row.candidateSourceFile}); target ${row.candidateTargetOccupied ? `occupied by DB #${row.candidateTargetDatabaseId}` : "free"}`);
    }
  }
  if (plan.identityConflicts.length) {
    console.log("\\nLinked source-ID/slug conflicts (manual review only):");
    for (const row of plan.identityConflicts) {
      console.log(`- DB #${row.databaseId} ${row.title}: linked ID ${row.currentSourceId}, slug candidate ID ${row.candidateSourceId} (${row.candidateSourceFile})`);
    }
  }
  console.log("\\nNo database writes were performed.");
  console.log("No slug, image, timing, difficulty, featured, or favorite fields are included in this plan.");
  console.log("No automatic apply mode exists; source-content differences require review.");
}
