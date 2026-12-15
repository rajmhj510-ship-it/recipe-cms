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

  const successfulImport = runImporter(["--apply"]);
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

  // Simulate a legacy Unicode slug that differs from the current slugger.
  await client.query(
    'UPDATE "Recipe" SET "githubId" = NULL, slug = $1 WHERE slug = $2',
    ["i-skender-kebab", "iskender-kebab"],
  );
  const legacyUnicodeReimport = runImporter(["--apply"]);
  assert.equal(legacyUnicodeReimport.status, 0, legacyUnicodeReimport.output);
  assert.match(legacyUnicodeReimport.output, /Legacy source IDs linked: 1/);
  const legacyUnicodeIdentity = await client.query(
    'SELECT COUNT(*)::int AS total, MIN(slug) AS slug, MIN("githubId")::int AS source_id FROM "Recipe" WHERE title = $1',
    ["İskender Kebab"],
  );
  assert.deepEqual(legacyUnicodeIdentity.rows[0], {
    total: 1,
    slug: "i-skender-kebab",
    source_id: 900003,
  });
  console.log("PASS: exact-title fallback links a legacy Unicode slug without changing its URL or creating a duplicate.");
  assert.deepEqual(await counts(), {
    recipes: 1,
    categories: 1,
    ingredient_sections: 1,
    ingredient_items: 1,
    instruction_sections: 1,
    instruction_steps: 1,
  });
  console.log("PASS: successful import persists the full recipe graph.");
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

  // Generated estimates may be refreshed from reviewed cookbook data, including
  // removing fields for which the updated estimator has no reliable cue.
  await client.query(
    'UPDATE "Recipe" SET "prepTime" = 25, "cookTime" = 12, "timeIsEstimated" = true WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, prepTime: undefined, cookTime: 44, timeIsEstimated: true }, null, 2),
  );
  const refreshedEstimateImport = runImporter(["--apply"]);
  assert.equal(refreshedEstimateImport.status, 0, refreshedEstimateImport.output);
  const refreshedEstimate = await client.query(
    'SELECT "prepTime", "cookTime", "timeIsEstimated" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.deepEqual(refreshedEstimate.rows[0], {
    prepTime: null,
    cookTime: 44,
    timeIsEstimated: true,
  });
  console.log("PASS: importer refreshes generated estimates and supports partial timings.");

  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, prepTime: undefined, cookTime: undefined, timeIsEstimated: false }, null, 2),
  );
  const clearedEstimateImport = runImporter(["--apply"]);
  assert.equal(clearedEstimateImport.status, 0, clearedEstimateImport.output);
  const clearedEstimate = await client.query(
    'SELECT "prepTime", "cookTime", "timeIsEstimated" FROM "Recipe" WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );
  assert.deepEqual(clearedEstimate.rows[0], {
    prepTime: null,
    cookTime: null,
    timeIsEstimated: false,
  });
  console.log("PASS: importer clears unsupported generated estimates.");

  await client.query(
    'UPDATE "Recipe" SET "prepTime" = 77, "cookTime" = 88, "timeIsEstimated" = false WHERE slug = $1',
    ["atomic-import-rollback-fixture"],
  );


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

  // A stable source ID must win over a changed title/slug; do not create a duplicate.
  writeFileSync(
    path.join(fixtureDir, "atomic-import-rollback-fixture.json"),
    JSON.stringify({ ...fixture, image: "assets/images/test/final-image.webp", title: "Atomic Import Fixture — Renamed" }, null, 2),
  );
  const renamedImport = runImporter(["--apply"]);
  assert.equal(renamedImport.status, 0, renamedImport.output);
  assert.match(renamedImport.output, /Skipped: 3/);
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
  console.log("PASS: changed source title with the same GitHub ID does not create a duplicate.");
  console.log("All cookbook importer integration tests passed.");
} finally {
  await client.end().catch(() => {});
  rmSync(fixtureDir, { recursive: true, force: true });
}
