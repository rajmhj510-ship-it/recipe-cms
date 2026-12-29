import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";
import { Client } from "pg";

const ALLOWED_FIELDS = new Set([
  "title",
  "description",
  "servings",
  "yieldLabel",
  "servingSuggestions",
  "chefTips",
  "ingredientSections",
  "instructionSections",
]);
const RECIPE_COLUMNS = new Set([
  "title",
  "description",
  "servings",
  "yieldLabel",
  "servingSuggestions",
  "chefTips",
]);

function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  }
  return value ?? null;
}

function same(left, right) {
  return JSON.stringify(stable(left)) === JSON.stringify(stable(right));
}

function assertExactKeys(value, allowed, label) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`${label} must be an object.`);
  const unexpected = Object.keys(value).find((key) => !allowed.has(key));
  if (unexpected) throw new Error(`${label} contains unsupported property: ${unexpected}.`);
}

function validateFieldValue(field, value, label) {
  if (field === "title" && (typeof value !== "string" || !value.trim())) throw new Error(`${label} must be a non-empty string.`);
  if (field === "description" && value !== null && typeof value !== "string") throw new Error(`${label} must be a string or null.`);
  if (field === "servings" && value !== null && (!Number.isInteger(value) || value <= 0)) throw new Error(`${label} must be a positive integer or null.`);
  if (field === "yieldLabel" && value !== null && (typeof value !== "string" || !value.trim())) throw new Error(`${label} must be a non-empty string or null.`);
  if (field === "servingSuggestions" && value !== null) {
    assertExactKeys(value, new Set(["title", "items"]), label);
    if (typeof value.title !== "string" || !value.title.trim() || !Array.isArray(value.items) || !value.items.length || value.items.some((item) => typeof item !== "string" || !item.trim())) throw new Error(`${label} must contain a non-empty title and non-empty string items.`);
  }
  if (field === "chefTips" && value !== null && (!Array.isArray(value) || value.some((tip) => typeof tip !== "string" || !tip.trim()))) throw new Error(`${label} must be an array of non-empty strings or null.`);
  if (field === "ingredientSections") validateSections(value, "items", label);
  if (field === "instructionSections") validateSections(value, "steps", label);
}
function validateSections(value, childKey, label) {
  if (!Array.isArray(value) || value.length === 0) throw new Error(`${label} must be a non-empty array.`);
  for (const [index, section] of value.entries()) {
    if (!section || typeof section !== "object" || Array.isArray(section)) {
      throw new Error(`${label}[${index}] must be an object.`);
    }
    if (typeof section.title !== "string" || !section.title.trim()) {
      throw new Error(`${label}[${index}].title must be a non-empty string.`);
    }
    if (!Array.isArray(section[childKey]) || section[childKey].length === 0) {
      throw new Error(`${label}[${index}].${childKey} must be an array.`);
    }
    for (const [itemIndex, item] of section[childKey].entries()) {
      if (typeof item !== "string" || !item.trim()) {
        throw new Error(`${label}[${index}].${childKey}[${itemIndex}] must be a non-empty string.`);
      }
    }
    const allowed = new Set(["title", childKey]);
    if (Object.keys(section).some((key) => !allowed.has(key))) {
      throw new Error(`${label}[${index}] contains an unsupported property.`);
    }
  }
}

export function validateSyncManifest(manifest) {
  assertExactKeys(manifest, new Set(["schemaVersion", "approval", "entries"]), "Manifest");
  if (manifest.schemaVersion !== 1) throw new Error("Manifest schemaVersion must be 1.");
  assertExactKeys(manifest.approval, new Set(["status", "approvedBy", "reason"]), "Manifest approval");
  if (manifest.approval?.status !== "approved"
    || typeof manifest.approval.approvedBy !== "string"
    || !manifest.approval.approvedBy.trim()
    || typeof manifest.approval.reason !== "string"
    || !manifest.approval.reason.trim()) {
    throw new Error("Manifest requires explicit approval status, approver and reason.");
  }
  if (!Array.isArray(manifest.entries) || manifest.entries.length === 0) {
    throw new Error("Manifest entries must be a non-empty array.");
  }

  const databaseIds = new Set();
  const sourceIds = new Set();
  let previousDatabaseId = 0;
  for (const [index, entry] of manifest.entries.entries()) {
    const label = `entries[${index}]`;
    assertExactKeys(entry, new Set(["databaseId", "sourceId", "expectedBefore", "desired"]), label);
    if (!Number.isInteger(entry.databaseId) || entry.databaseId <= 0
      || !Number.isInteger(entry.sourceId) || entry.sourceId <= 0) {
      throw new Error(`${label} requires positive integer databaseId and sourceId.`);
    }
    if (databaseIds.has(entry.databaseId) || sourceIds.has(entry.sourceId)) {
      throw new Error(`${label} duplicates a databaseId or sourceId.`);
    }
    if (entry.databaseId <= previousDatabaseId) {
      throw new Error("Manifest entries must be ordered by ascending databaseId to keep lock order deterministic.");
    }
    previousDatabaseId = entry.databaseId;
    databaseIds.add(entry.databaseId);
    sourceIds.add(entry.sourceId);

    assertExactKeys(entry.expectedBefore, ALLOWED_FIELDS, `${label}.expectedBefore`);
    assertExactKeys(entry.desired, ALLOWED_FIELDS, `${label}.desired`);
    const beforeKeys = Object.keys(entry.expectedBefore).sort();
    const desiredKeys = Object.keys(entry.desired).sort();
    if (!beforeKeys.length || !same(beforeKeys, desiredKeys)) {
      throw new Error(`${label} expectedBefore and desired must contain the same non-empty field set.`);
    }
    for (const field of beforeKeys) {
      validateFieldValue(field, entry.expectedBefore[field], `${label}.expectedBefore.${field}`);
      validateFieldValue(field, entry.desired[field], `${label}.desired.${field}`);
    }
  }
  return manifest;
}

async function readRecipeSnapshot(client, databaseId) {
  const recipeResult = await client.query(`
    SELECT id, "githubId", title, description, servings, "yieldLabel",
      "servingSuggestions", "chefTips"
    FROM public."Recipe"
    WHERE id = $1
    FOR UPDATE
  `, [databaseId]);
  const row = recipeResult.rows[0];
  if (!row) return null;

  // Lock existing section/item rows as well as the parent recipe. The parent
  // FOR UPDATE lock blocks new child inserts through their foreign-key check.
  await client.query(
    'SELECT id FROM public."IngredientSection" WHERE "recipeId" = $1 ORDER BY id FOR UPDATE',
    [databaseId],
  );
  await client.query(
    'SELECT i.id FROM public."IngredientItem" i JOIN public."IngredientSection" s ON s.id = i."sectionId" WHERE s."recipeId" = $1 ORDER BY i.id FOR UPDATE OF i',
    [databaseId],
  );
  await client.query(
    'SELECT id FROM public."InstructionSection" WHERE "recipeId" = $1 ORDER BY id FOR UPDATE',
    [databaseId],
  );
  await client.query(
    'SELECT i.id FROM public."InstructionStep" i JOIN public."InstructionSection" s ON s.id = i."sectionId" WHERE s."recipeId" = $1 ORDER BY i.id FOR UPDATE OF i',
    [databaseId],
  );

  const [ingredientResult, instructionResult] = await Promise.all([
    client.query(`
      SELECT s.title,
        COALESCE(jsonb_agg(i.text ORDER BY i.position)
          FILTER (WHERE i.id IS NOT NULL), '[]'::jsonb) AS items
      FROM public."IngredientSection" s
      LEFT JOIN public."IngredientItem" i ON i."sectionId" = s.id
      WHERE s."recipeId" = $1
      GROUP BY s.id
      ORDER BY s.position
    `, [databaseId]),
    client.query(`
      SELECT s.title,
        COALESCE(jsonb_agg(i.text ORDER BY i.position)
          FILTER (WHERE i.id IS NOT NULL), '[]'::jsonb) AS steps
      FROM public."InstructionSection" s
      LEFT JOIN public."InstructionStep" i ON i."sectionId" = s.id
      WHERE s."recipeId" = $1
      GROUP BY s.id
      ORDER BY s.position
    `, [databaseId]),
  ]);

  return {
    id: row.id,
    githubId: row.githubId,
    title: row.title,
    description: row.description,
    servings: row.servings,
    yieldLabel: row.yieldLabel,
    servingSuggestions: row.servingSuggestions,
    chefTips: row.chefTips,
    ingredientSections: ingredientResult.rows,
    instructionSections: instructionResult.rows,
  };
}

function selectedSnapshot(snapshot, fields) {
  return Object.fromEntries(fields.map((field) => [field, snapshot[field] ?? null]));
}

async function replaceSections(client, databaseId, sections, table, childTable, childKey) {
  const recipeColumn = '"recipeId"';
  const sectionTable = `public."${table}"`;
  const itemTable = `public."${childTable}"`;
  await client.query(`DELETE FROM ${sectionTable} WHERE ${recipeColumn} = $1`, [databaseId]);
  for (const [sectionIndex, section] of sections.entries()) {
    const inserted = await client.query(
      `INSERT INTO ${sectionTable} (title, position, "recipeId") VALUES ($1, $2, $3) RETURNING id`,
      [section.title.trim(), sectionIndex, databaseId],
    );
    const sectionId = inserted.rows[0].id;
    for (const [itemIndex, text] of section[childKey].entries()) {
      await client.query(
        `INSERT INTO ${itemTable} (text, position, "sectionId") VALUES ($1, $2, $3)`,
        [text.trim(), itemIndex, sectionId],
      );
    }
  }
}

export function hasSectionOnlyChanges(entry) {
  const hasSectionChanges = Object.hasOwn(entry.desired, "ingredientSections")
    || Object.hasOwn(entry.desired, "instructionSections");
  const hasRecipeColumnChanges = Object.keys(entry.desired).some((field) => RECIPE_COLUMNS.has(field));
  return hasSectionChanges && !hasRecipeColumnChanges;
}

export async function applyEntry(client, entry) {
  const columns = Object.keys(entry.desired).filter((field) => RECIPE_COLUMNS.has(field));
  if (columns.length) {
    const values = columns.map((field) => entry.desired[field]);
    const assignments = columns.map((field, index) => {
      const column = field === "yieldLabel" ? '"yieldLabel"'
        : field === "servingSuggestions" ? '"servingSuggestions"'
          : field === "chefTips" ? '"chefTips"' : `"${field}"`;
      const cast = field === "servingSuggestions" || field === "chefTips" ? "::jsonb" : "";
      return `${column} = $${index + 1}${cast}`;
    });
    const params = values.map((value, index) =>
      columns[index] === "servingSuggestions" || columns[index] === "chefTips"
        ? value === null ? null : JSON.stringify(value)
        : value);
    params.push(entry.databaseId);
    await client.query(
      `UPDATE public."Recipe" SET ${assignments.join(", ")}, "updatedAt" = NOW() WHERE id = $${params.length}`,
      params,
    );
  }
  if (Object.hasOwn(entry.desired, "ingredientSections")) {
    await replaceSections(client, entry.databaseId, entry.desired.ingredientSections,
      "IngredientSection", "IngredientItem", "items");
  }
  if (Object.hasOwn(entry.desired, "instructionSections")) {
    await replaceSections(client, entry.databaseId, entry.desired.instructionSections,
      "InstructionSection", "InstructionStep", "steps");
  }
  if (hasSectionOnlyChanges(entry)) {
    await client.query(
      'UPDATE public."Recipe" SET "updatedAt" = NOW() WHERE id = $1',
      [entry.databaseId],
    );
  }
}

async function main() {
  const apply = process.argv.includes("--apply");
  const manifestArg = process.argv.find((arg) => arg.startsWith("--manifest="));
  if (!manifestArg) throw new Error("Pass --manifest=/absolute/or/relative/path.json.");
  const manifestPath = path.resolve(manifestArg.slice("--manifest=".length));
  const manifestSource = fs.readFileSync(manifestPath, "utf8");
  const duplicateKeys = findDuplicateJsonKeys(manifestSource);
  if (duplicateKeys.length) {
    const details = duplicateKeys.map(({ key, line }) => `"${key}" at line ${line}`).join(", ");
    throw new Error(`Duplicate JSON object key(s) in sync manifest: ${details}`);
  }
  const manifest = validateSyncManifest(JSON.parse(manifestSource));

  if (!apply) {
    console.log("Manifest validation passed. No database connection or writes were attempted.");
    console.log(`Approved entries in manifest: ${manifest.entries.length}`);
    console.log("To apply, the operator must separately pass --apply and set RECIPE_CONTENT_SYNC_APPROVED=true.");
    return;
  }
  if (process.env.RECIPE_CONTENT_SYNC_APPROVED !== "true") {
    throw new Error("Refusing to write: set RECIPE_CONTENT_SYNC_APPROVED=true only for an explicitly approved operation.");
  }
  const connectionString = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Set DATABASE_URL_UNPOOLED or DATABASE_URL.");
  const client = new Client({ connectionString });
  await client.connect();
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL lock_timeout = '5s'");
    await client.query("SET LOCAL statement_timeout = '60s'");

    const current = [];
    for (const entry of manifest.entries) {
      const snapshot = await readRecipeSnapshot(client, entry.databaseId);
      if (!snapshot) throw new Error(`Database row ${entry.databaseId} no longer exists.`);
      if (snapshot.githubId !== entry.sourceId) {
        throw new Error(`Identity mismatch for database row ${entry.databaseId}: expected githubId ${entry.sourceId}, found ${snapshot.githubId}.`);
      }
      const fields = Object.keys(entry.expectedBefore);
      if (!same(selectedSnapshot(snapshot, fields), entry.expectedBefore)) {
        throw new Error(`Before-state mismatch for database row ${entry.databaseId}; aborting the entire transaction.`);
      }
      current.push({ entry, snapshot });
    }

    for (const { entry } of current) await applyEntry(client, entry);

    for (const { entry } of current) {
      const snapshot = await readRecipeSnapshot(client, entry.databaseId);
      if (!snapshot || snapshot.githubId !== entry.sourceId
        || !same(selectedSnapshot(snapshot, Object.keys(entry.desired)), entry.desired)) {
        throw new Error(`Post-write verification failed for database row ${entry.databaseId}; rolling back the entire transaction.`);
      }
    }

    await client.query("COMMIT");
    console.log(`Verified and committed ${current.length} approved recipe content updates.`);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    await client.end();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
  main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
