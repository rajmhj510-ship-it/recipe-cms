import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import pg from "pg";

const { Client } = pg;
const databaseUrl = process.env.DATABASE_URL;

assert.ok(databaseUrl, "DATABASE_URL must point to the disposable CI database.");

const fixtureDir = mkdtempSync(path.join(os.tmpdir(), "cookbook-import-test-"));
const fixture = {
  id: 900001,
  title: "Atomic Import Rollback Fixture",
  category: "Atomic Rollback Test Category",
  image: "assets/images/test/atomic-import.jpg",
  prepTime: 25,
  cookTime: 12,
  timeIsEstimated: true,
  servings: 4,
  ingredients: [
    {
      title: "Ingredients",
      items: ["1 test ingredient"],
    },
  ],
  instruction: [
    {
      title: "Instructions",
      steps: ["Run the integration test."],
    },
  ],
};

mkdirSync(fixtureDir, { recursive: true });
writeFileSync(
  path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
  JSON.stringify(fixture, null, 2),
);

writeFileSync(
  path.join(fixtureDir, "incomplete-recipe.json"),
  JSON.stringify({ id: 900002, title: "Incomplete Recipe", category: "Test", ingredients: [], instruction: [] }, null, 2),
);

const unicodeRecipes = [
  {
    id: 900003,
    title: "İskender Kebab",
    category: "Turkish",
    image: "/cookbook/images/turkish/iskender-kebab.webp",
    ingredients: [{ title: "Ingredients", items: ["1 test ingredient"] }],
    instruction: [{ title: "Instructions", steps: ["Cook the test recipe."] }],
  },
  {
    id: 900004,
    title: "Künefe",
    category: "Turkish",
    image: "/cookbook/images/turkish/kunefe.webp",
    ingredients: [{ title: "Ingredients", items: ["1 test ingredient"] }],
    instruction: [{ title: "Instructions", steps: ["Cook the test recipe."] }],
  },
];
for (const recipe of unicodeRecipes) {
  writeFileSync(
    path.join(fixtureDir, `${recipe.id}.json`),
    JSON.stringify(recipe, null, 2),
  );
}

const client = new Client({ connectionString: databaseUrl });

function runImporter(args = []) {
  const result = spawnSync(
    "npx",
    [
      "--yes",
      "--package=tsx@4.23.15",
      "tsx",
      "scripts/import-recipes.ts",
      ...args,
    ],
    {
      encoding: "utf8",
      env: {
        ...process.env,
        COOKBOOK_DATA_DIR: fixtureDir,
      },
    },
  );

  if (result.error) throw result.error;
  return {
    status: result.status,
    output: `${result.stdout ?? ""}${result.stderr ?? ""}`,
  };
}

async function counts() {
  const result = await client.query(
    `SELECT
      (SELECT COUNT(*)::int FROM "Recipe" WHERE slug = $1) AS recipes,
      (SELECT COUNT(*)::int FROM "Category" WHERE slug = $2) AS categories,
      (SELECT COUNT(*)::int
        FROM "IngredientSection" s
        JOIN "Recipe" r ON r.id = s."recipeId"
        WHERE r.slug = $1) AS ingredient_sections,
      (SELECT COUNT(*)::int
        FROM "IngredientItem" i
        JOIN "IngredientSection" s ON s.id = i."sectionId"
        JOIN "Recipe" r ON r.id = s."recipeId"
        WHERE r.slug = $1) AS ingredient_items,
      (SELECT COUNT(*)::int
        FROM "InstructionSection" s
        JOIN "Recipe" r ON r.id = s."recipeId"
        WHERE r.slug = $1) AS instruction_sections,
      (SELECT COUNT(*)::int
        FROM "InstructionStep" i
        JOIN "InstructionSection" s ON s.id = i."sectionId"
        JOIN "Recipe" r ON r.id = s."recipeId"
        WHERE r.slug = $1) AS instruction_steps`,
    ["atomic-import-rollback-fixture", "atomic-rollback-test-category"],
  );

  return result.rows[0];
}

try {
  await client.connect();

  const dryRun = runImporter();
  assert.equal(dryRun.status, 0, dryRun.output);
  assert.match(dryRun.output, /Would import: Atomic Import Rollback Fixture/);
  assert.match(dryRun.output, /Would import: İskender Kebab/);
  assert.match(dryRun.output, /Would import: Künefe/);
  assert.match(dryRun.output, /Needs recipe content before import: Incomplete Recipe/);
  assert.match(dryRun.output, /Pending content review: 1/);
  const incompleteCount = await client.query('SELECT COUNT(*)::int AS total FROM "Recipe" WHERE slug = $1', ["incomplete-recipe"]);
  assert.equal(incompleteCount.rows[0].total, 0);
  assert.match(dryRun.output, /No database changes were made\./);
  assert.deepEqual(await counts(), {
    recipes: 0,
    categories: 0,
    ingredient_sections: 0,
    ingredient_items: 0,
    instruction_sections: 0,
    instruction_steps: 0,
  });
  console.log("PASS: dry-run reports work without writing records.");

  const duplicateKeyFile = path.join(fixtureDir, "duplicate-json-key.json");
  writeFileSync(
    duplicateKeyFile,
    '{"id":900010,"title":"Duplicate Key Fixture","title":"Conflicting Title","category":"Test","ingredients":[{"title":"Ingredients","items":["1 test ingredient"]}],"instruction":[{"title":"Instructions","steps":["Cook the test recipe."]}]}',
  );
  const duplicateKeyImport = runImporter();
  assert.equal(duplicateKeyImport.status, 1, duplicateKeyImport.output);
  assert.match(duplicateKeyImport.output, /duplicate JSON object key\(s\): "title"/);
  assert.match(duplicateKeyImport.output, /Failed: 1/);
  rmSync(duplicateKeyFile, { force: true });
  console.log("PASS: importer rejects duplicate JSON object keys before any recipe write.");

  await client.query(`
    CREATE FUNCTION reject_test_ingredient_item()
    RETURNS trigger
    LANGUAGE plpgsql
    AS $$
    BEGIN
      RAISE EXCEPTION 'intentional cookbook importer integration-test failure';
    END;
    $$;
    CREATE TRIGGER reject_test_ingredient_item
    BEFORE INSERT ON "IngredientItem"
    FOR EACH ROW EXECUTE FUNCTION reject_test_ingredient_item();
  `);

  const failedImport = runImporter(["--apply"]);
  assert.equal(failedImport.status, 1, failedImport.output);
  assert.match(failedImport.output, /Failed: .*atomic-import-rollback-fixture\.json/);
  assert.match(failedImport.output, /Failed: 3/);
  const failedUnicodeCounts = await client.query(
    'SELECT COUNT(*)::int AS total FROM "Recipe" WHERE slug IN ($1, $2)',
    ["iskender-kebab", "kunefe"],
  );
  assert.equal(failedUnicodeCounts.rows[0].total, 0);
  assert.deepEqual(await counts(), {
    recipes: 0,
    categories: 0,
    ingredient_sections: 0,
    ingredient_items: 0,
    instruction_sections: 0,
    instruction_steps: 0,
  });
  console.log("PASS: failed child-row insert rolls back category, recipe, and sections.");

  await client.query(`
    DROP TRIGGER reject_test_ingredient_item ON "IngredientItem";
    DROP FUNCTION reject_test_ingredient_item();
  `);

  const successfulImport = runImporter(["--apply", "--require-empty-database"]);
  assert.equal(successfulImport.status, 0, successfulImport.output);
  assert.match(successfulImport.output, /Imported: 3/);
  const unicodeSlugs = await client.query(
    `SELECT slug, COUNT(*)::int AS total FROM "Recipe"
     WHERE slug IN ($1, $2) GROUP BY slug ORDER BY slug`,
    ["iskender-kebab", "kunefe"],
  );
  assert.deepEqual(unicodeSlugs.rows, [
    { slug: "iskender-kebab", total: 1 },
    { slug: "kunefe", total: 1 },
  ]);
  console.log("PASS: Unicode recipe titles generate stable ASCII slugs.");
  assert.deepEqual(await counts(), {
    recipes: 1,
    categories: 1,
    ingredient_sections: 1,
    ingredient_items: 1,
    instruction_sections: 1,
    instruction_steps: 1,
  });
  console.log("PASS: successful import persists the full recipe graph.");

  const guardedImport = runImporter(["--apply", "--require-empty-database"]);
  assert.equal(guardedImport.status, 1, guardedImport.output);
  assert.match(
    guardedImport.output,
    /Refusing fresh cookbook import: database contains 3 recipe rows\. No records were changed\./,
  );
  const guardedRecipeCount = await client.query('SELECT COUNT(*)::int AS total FROM "Recipe"');
  assert.equal(guardedRecipeCount.rows[0].total, 3);
  console.log("PASS: fresh-import guard refuses a non-empty database without changing rows.");
  const importedTiming = await client.query(
    `SELECT "prepTime", "cookTime", "timeIsEstimated" FROM "Recipe" WHERE slug = $1`,
    ["atomic-import-rollback-fixture"],
  );
  assert.deepEqual(importedTiming.rows[0], {
    prepTime: 25,
    cookTime: 12,
    timeIsEstimated: true,
  });
  console.log("PASS: estimated timing values and provenance persist during import.");
  const importedServings = await client.query(
    'SELECT servings FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(importedServings.rows[0].servings, 4);
  console.log("PASS: explicit source serving counts persist during import.");
  await client.query(
    'UPDATE "Recipe" SET "prepTime" = 77, "cookTime" = 88, "timeIsEstimated" = false WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, prepTime: 30, cookTime: 18, timeIsEstimated: true }, null, 2),
  );
  const preservedTimingImport = runImporter(["--apply"]);
  assert.equal(preservedTimingImport.status, 0, preservedTimingImport.output);
  const preservedTiming = await client.query(
    'SELECT "prepTime", "cookTime", "timeIsEstimated" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.deepEqual(preservedTiming.rows[0], {
    prepTime: 77,
    cookTime: 88,
    timeIsEstimated: false,
  });
  console.log("PASS: re-import preserves editor-maintained recipe timings.");

  await client.query(
    'UPDATE "Recipe" SET servings = NULL WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, servings: 6 }, null, 2),
  );
  const dryRunServingUpdate = runImporter();
  assert.equal(dryRunServingUpdate.status, 0, dryRunServingUpdate.output);
  assert.match(dryRunServingUpdate.output, /Serving updates planned: 1/);
  const beforeServingApply = await client.query('SELECT servings FROM "Recipe" WHERE slug = $1', ["atomic-import-rollback-fixture"]);
  assert.equal(beforeServingApply.rows[0].servings, null);
  const appliedServingUpdate = runImporter(["--apply"]);
  assert.equal(appliedServingUpdate.status, 0, appliedServingUpdate.output);
  const afterServingApply = await client.query('SELECT servings FROM "Recipe" WHERE slug = $1', ["atomic-import-rollback-fixture"]);
  assert.equal(afterServingApply.rows[0].servings, 6);
  await client.query('UPDATE "Recipe" SET servings = 5 WHERE slug = $1', ["atomic-import-rollback-fixture"]);
  writeFileSync(path.join(fixtureDir, "atomic-import-rollback-fixture.json"), JSON.stringify({ ...fixture, servings: 8 }, null, 2));
  const preservedServingsImport = runImporter(["--apply"]);
  assert.equal(preservedServingsImport.status, 0, preservedServingsImport.output);
  const preservedServings = await client.query('SELECT servings FROM "Recipe" WHERE slug = $1', ["atomic-import-rollback-fixture"]);
  assert.equal(preservedServings.rows[0].servings, 5);
  console.log("PASS: source serving counts fill missing values but preserve editor-maintained values.");
  await client.query(
    'UPDATE "Recipe" SET "yieldLabel" = NULL WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, servings: "Makes 8 test rolls" }, null, 2),
  );
  const dryRunYieldUpdate = runImporter();
  assert.equal(dryRunYieldUpdate.status, 0, dryRunYieldUpdate.output);
  assert.match(dryRunYieldUpdate.output, /Yield label updates planned: 1/);
  const beforeYieldApply = await client.query(
    'SELECT "yieldLabel" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(beforeYieldApply.rows[0].yieldLabel, null);
  const appliedYieldUpdate = runImporter(["--apply"]);
  assert.equal(appliedYieldUpdate.status, 0, appliedYieldUpdate.output);
  const afterYieldApply = await client.query(
    'SELECT "yieldLabel" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(afterYieldApply.rows[0].yieldLabel, "8 test rolls");
  await client.query(
    'UPDATE "Recipe" SET "yieldLabel" = $1 WHERE slug = $2',
    ["Editor-maintained yield", "atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, servings: "Makes 10 test rolls" }, null, 2),
  );
  const preservedYieldImport = runImporter(["--apply"]);
  assert.equal(preservedYieldImport.status, 0, preservedYieldImport.output);
  const preservedYield = await client.query(
    'SELECT "yieldLabel" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(preservedYield.rows[0].yieldLabel, "Editor-maintained yield");
  console.log("PASS: source yield labels are imported without overwriting editor-maintained labels.");


  // Source JSON can correct an importer-managed image path without overwriting
  // an image selected independently by an editor.
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, image: "/cookbook/images/test/atomic-import.webp" }, null, 2),
  );
  const localImageMigration = runImporter(["--apply"]);
  assert.equal(localImageMigration.status, 0, localImageMigration.output);
  const migratedImage = await client.query(
    'SELECT image, "imagePath" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(migratedImage.rows[0].image, "/cookbook/images/test/atomic-import.webp");
  assert.equal(migratedImage.rows[0].imagePath, "/cookbook/images/test/atomic-import.webp");
  console.log("PASS: corrected source image migrates an importer-managed local image.");

  await client.query(
    'UPDATE "Recipe" SET image = $1 WHERE slug = $2',
    ["/uploads/editor-selected-image.webp", "atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, image: "assets/images/test/new-source-image.webp" }, null, 2),
  );
  const customImageImport = runImporter(["--apply"]);
  assert.equal(customImageImport.status, 0, customImageImport.output);
  const customImage = await client.query(
    'SELECT image FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(customImage.rows[0].image, "/uploads/editor-selected-image.webp");
  console.log("PASS: source updates preserve editor-selected custom images.");

  await client.query(
    'UPDATE "Recipe" SET image = $1 WHERE slug = $2',
    ["https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/assets/images/test/legacy.webp", "atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, image: "assets/images/test/final-image.webp" }, null, 2),
  );
  const legacyImageMigration = runImporter(["--apply"]);
  assert.equal(legacyImageMigration.status, 0, legacyImageMigration.output);
  const legacyImage = await client.query(
    'SELECT image FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(legacyImage.rows[0].image, "/cookbook/images/test/final-image.webp");
  console.log("PASS: retired cookbook-host images migrate to current local assets.");

  const repeatedImport = runImporter(["--apply"]);
  assert.equal(repeatedImport.status, 0, repeatedImport.output);
  assert.match(repeatedImport.output, /Skipped: 3/);
  assert.deepEqual(await counts(), {
    recipes: 1,
    categories: 1,
    ingredient_sections: 1,
    ingredient_items: 1,
    instruction_sections: 1,
    instruction_steps: 1,
  });
  console.log("PASS: repeat import skips existing recipe without duplicating rows.");

  // Legacy rows matched by slug must be linked to their stable source ID.
  await client.query(
    'UPDATE "Recipe" SET "githubId" = NULL WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  const plannedSourceIdLink = runImporter();
  assert.equal(plannedSourceIdLink.status, 0, plannedSourceIdLink.output);
  assert.match(plannedSourceIdLink.output, /Source ID links planned: 1/);
  const beforeSourceIdLink = await client.query(
    'SELECT "githubId" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(beforeSourceIdLink.rows[0].githubId, null);
  const appliedSourceIdLink = runImporter(["--apply"]);
  assert.equal(appliedSourceIdLink.status, 0, appliedSourceIdLink.output);
  assert.match(appliedSourceIdLink.output, /Existing source IDs linked: 1/);
  const afterSourceIdLink = await client.query(
    'SELECT "githubId" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.equal(afterSourceIdLink.rows[0].githubId, fixture.id);
  console.log("PASS: existing slug-matched recipes are linked to source IDs without changing editor content.");

  // A source ID linked to a different title is a conflict, not permission
  // to refresh another recipe's image or serving metadata.
  rmSync(path.join(fixtureDir, "atomic-import-rollback-fixture.json"), { force: true });
  writeFileSync(
    path.join(fixtureDir, "atomic-import-fixture-renamed.json"),
    JSON.stringify({ ...fixture, image: "assets/images/test/final-image.webp", title: "Atomic Import Fixture — Renamed" }, null, 2),
  );
  const renamedImport = runImporter(["--apply"]);
  assert.equal(renamedImport.status, 0, renamedImport.output);
  assert.match(
    renamedImport.output,
    /Source ID\/title conflict; manual review required: source ID 900001 is linked to database title "Atomic Import Rollback Fixture" but the source title is "Atomic Import Fixture — Renamed"/,
  );
  assert.match(renamedImport.output, /Skipped: 3/);
  const identityRecord = await client.query(
    'SELECT title, "imagePath" FROM "Recipe" WHERE "githubId" = $1',
    [fixture.id],
  );
  assert.deepEqual(identityRecord.rows, [
    { title: fixture.title, imagePath: "assets/images/test/final-image.webp" },
  ]);
  const identityCounts = await client.query(
    'SELECT COUNT(*)::int AS total FROM "Recipe" WHERE "githubId" = $1',
    [fixture.id],
  );
  assert.equal(identityCounts.rows[0].total, 1);
  const renamedSlug = await client.query(
    'SELECT COUNT(*)::int AS total FROM "Recipe" WHERE slug = $1',
    ["atomic-import-fixture-renamed"],
  );
  assert.equal(renamedSlug.rows[0].total, 0);
  rmSync(path.join(fixtureDir, "atomic-import-fixture-renamed.json"), { force: true });
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify(fixture, null, 2),
  );
  console.log("PASS: source ID/title conflicts are skipped without changing recipe metadata or creating duplicates.");

  // Editorial title suffixes are accepted when the stable JSON filename
  // still matches the existing recipe slug.
  const titleVariant = {
    id: 900009,
    title: "Legacy Title Variant",
    category: "Test",
    image: "assets/images/test/legacy-title-original.webp",
    ingredients: [{ title: "Ingredients", items: ["1 test ingredient"] }],
    instruction: [{ title: "Instructions", steps: ["Cook the test recipe."] }],
  };
  const titleVariantFile = path.join(fixtureDir, "legacy-title-variant.json");
  writeFileSync(titleVariantFile, JSON.stringify(titleVariant, null, 2));
  const titleVariantFirstImport = runImporter(["--apply"]);
  assert.equal(titleVariantFirstImport.status, 0, titleVariantFirstImport.output);
  writeFileSync(
    titleVariantFile,
    JSON.stringify({
      ...titleVariant,
      title: "Legacy Title Variant (Home Style)",
      image: "assets/images/test/legacy-title-updated.webp",
    }, null, 2),
  );
  const titleVariantSecondImport = runImporter(["--apply"]);
  assert.equal(titleVariantSecondImport.status, 0, titleVariantSecondImport.output);
  const titleVariantRows = await client.query(
    'SELECT title, "imagePath" FROM "Recipe" WHERE "githubId" = $1',
    [titleVariant.id],
  );
  assert.deepEqual(titleVariantRows.rows, [
    { title: titleVariant.title, imagePath: "assets/images/test/legacy-title-updated.webp" },
  ]);
  console.log("PASS: stable source filenames allow legitimate editorial title variants without duplicate recipes.");

  // A slug match must not overwrite a row that already carries a
  // different GitHub source ID.
  await client.query(
    'INSERT INTO "Recipe" (title, slug, "githubId", image, "imagePath", "updatedAt") VALUES ($1, $2, $3, $4, $5, CURRENT_TIMESTAMP)',
    [
      "Slug Identity Conflict",
      "slug-identity-conflict",
      900007,
      "/cookbook/images/test/original.jpg",
      "assets/images/test/original.jpg",
    ],
  );
  const slugConflictFixture = {
    id: 900008,
    title: "Slug Identity Conflict",
    category: "Test",
    image: "assets/images/test/replacement.jpg",
    ingredients: [{ title: "Ingredients", items: ["1 test ingredient"] }],
    instruction: [{ title: "Instructions", steps: ["Cook the test recipe."] }],
  };
  writeFileSync(
    path.join(fixtureDir, "slug-identity-conflict.json"),
    JSON.stringify(slugConflictFixture, null, 2),
  );
  const slugConflictApply = runImporter(["--apply"]);
  assert.equal(slugConflictApply.status, 0, slugConflictApply.output);
  assert.match(
    slugConflictApply.output,
    /Database source ID conflict; manual review required: Slug Identity Conflict \(database source ID 900007, file source ID 900008\)/,
  );
  const slugConflictRecord = await client.query(
    'SELECT "githubId", "imagePath" FROM "Recipe" WHERE slug = $1',
    ["slug-identity-conflict"],
  );
  assert.deepEqual(slugConflictRecord.rows, [
    { githubId: 900007, imagePath: "assets/images/test/original.jpg" },
  ]);
  const conflictingSourceRows = await client.query(
    'SELECT COUNT(*)::int AS total FROM "Recipe" WHERE "githubId" = $1',
    [slugConflictFixture.id],
  );
  assert.equal(conflictingSourceRows.rows[0].total, 0);
  console.log("PASS: slug matches with conflicting source IDs are skipped without changing recipe metadata.");

  // Older database rows can have a legacy slug that differs from the
  // importer's current Unicode-normalized slug. A unique exact title is a
  // safe identity fallback; the existing slug and editor content stay intact.
  await client.query(
    'INSERT INTO "Recipe" (title, slug, "updatedAt") VALUES ($1, $2, CURRENT_TIMESTAMP)',
    ["Béchamel Sauce (White Sauce)", "legacy-bechamel-slug"],
  );
  const legacyTitleFixture = {
    id: 900005,
    title: "Béchamel Sauce (White Sauce)",
    category: "Continental",
    ingredients: [{ title: "Ingredients", items: ["1 test ingredient"] }],
    instruction: [{ title: "Instructions", steps: ["Cook the test recipe."] }],
  };
  writeFileSync(
    path.join(fixtureDir, "legacy-bechamel-match.json"),
    JSON.stringify(legacyTitleFixture, null, 2),
  );
  const legacyTitleDryRun = runImporter();
  assert.equal(legacyTitleDryRun.status, 0, legacyTitleDryRun.output);
  assert.match(legacyTitleDryRun.output, /Source ID links planned: 1/);
  const beforeLegacyLink = await client.query(
    'SELECT "githubId", slug FROM "Recipe" WHERE title = $1',
    [legacyTitleFixture.title],
  );
  assert.deepEqual(beforeLegacyLink.rows, [
    { githubId: null, slug: "legacy-bechamel-slug" },
  ]);
  const legacyTitleApply = runImporter(["--apply"]);
  assert.equal(legacyTitleApply.status, 0, legacyTitleApply.output);
  assert.match(legacyTitleApply.output, /Existing source IDs linked: 1/);
  const afterLegacyLink = await client.query(
    'SELECT "githubId", slug FROM "Recipe" WHERE title = $1',
    [legacyTitleFixture.title],
  );
  assert.deepEqual(afterLegacyLink.rows, [
    { githubId: legacyTitleFixture.id, slug: "legacy-bechamel-slug" },
  ]);
  console.log("PASS: unique exact-title fallback links legacy Unicode slugs without creating a duplicate or changing the slug.");

  // Duplicate legacy titles are deliberately not guessed or merged.
  await client.query(
    'INSERT INTO "Recipe" (title, slug, "updatedAt") VALUES ($1, $2, CURRENT_TIMESTAMP), ($1, $3, CURRENT_TIMESTAMP)',
    ["Ambiguous Import Match", "ambiguous-import-match-a", "ambiguous-import-match-b"],
  );
  const ambiguousFixture = {
    id: 900006,
    title: "Ambiguous Import Match",
    category: "Test",
    ingredients: [{ title: "Ingredients", items: ["1 test ingredient"] }],
    instruction: [{ title: "Instructions", steps: ["Cook the test recipe."] }],
  };
  writeFileSync(
    path.join(fixtureDir, "ambiguous-import-match.json"),
    JSON.stringify(ambiguousFixture, null, 2),
  );
  const ambiguousDryRun = runImporter();
  assert.equal(ambiguousDryRun.status, 0, ambiguousDryRun.output);
  assert.match(ambiguousDryRun.output, /Ambiguous legacy title match; manual review required: Ambiguous Import Match/);
  const ambiguousApply = runImporter(["--apply"]);
  assert.equal(ambiguousApply.status, 0, ambiguousApply.output);
  assert.match(ambiguousApply.output, /Ambiguous legacy title match; manual review required: Ambiguous Import Match/);
  const ambiguousRows = await client.query(
    'SELECT COUNT(*)::int AS total, COUNT("githubId")::int AS linked FROM "Recipe" WHERE title = $1',
    [ambiguousFixture.title],
  );
  assert.deepEqual(ambiguousRows.rows[0], { total: 2, linked: 0 });
  console.log("PASS: ambiguous legacy title matches are skipped without adding or linking records.");

  console.log("All cookbook importer integration tests passed.");
} finally {
  await client.end().catch(() => {});
  rmSync(fixtureDir, { recursive: true, force: true });
}
