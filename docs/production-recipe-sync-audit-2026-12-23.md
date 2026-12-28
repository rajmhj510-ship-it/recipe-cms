# Production recipe source-sync audit

> **Current-state follow-up (2026-12-28):** The checks and nine guarded corrections recorded here were verified on 2026-12-23. Source editorial updates since then have introduced additional title, description, time, and yield drift. The current read-only comparison is documented in [Production source-to-database drift audit](production-source-to-database-drift-audit-2026-12-28.md); do not assume the 2026-12-23 field-difference counts remain current.

Audit date: 2026-12-23  
Database: Neon project `neon-citrine-dog`, production branch `main`  
Method: read-only SQL queries plus comparison with all 15 GitHub cuisine indexes and the tracked Git image tree.

## Current row identity snapshot

| Check | Current production | GitHub source |
| --- | ---: | ---: |
| Recipe rows / source records | 365 | 365 |
| Rows with a GitHub source ID | 365 | 365 |
| Rows without a GitHub source ID | 0 | — |
| Distinct linked GitHub IDs | 365 | 365 |
| Duplicate linked GitHub IDs | 0 | 0 |
| Source IDs without a production row | 0 | 0 |
| Exact trimmed title differences | 1 | — |

Every current source ID is linked to exactly one production row. This is materially different from the historical 2026-12-21 snapshot (428 rows, 220 linked IDs, 208 unlinked rows). The retained `pre-import-snapshot-2026-12-21` branch still returns those historical counts. The read-only comparison establishes the current state, but does not establish which later operation changed the production row set.

## Title difference

| DB row | GitHub ID | Production title | GitHub title | Assessment |
| ---: | ---: | --- | --- | --- |
| 454 | 112 | Lebanese Tabouleh | Lebanese Tabbouleh | Minor spelling difference; same source slug and same image. |

No source-ID collision or duplicate linked ID was found in the current 365-row production table.

## Image path audit

Compared every production `image` field for the 365 linked rows against the corresponding GitHub source-index image path, after URL decoding and checking the actual tracked Git blob path and SHA.

| Classification | Count | Meaning |
| --- | ---: | --- |
| Image paths exactly equal | 334 | Production path equals source path. |
| URL-encoding-only differences | 12 | Decoding the production URL yields the exact source path; not broken images. |
| Different paths, byte-identical image files | 13 | Production points to an alternate file with exactly the same blob SHA as the canonical source image. |
| Production path points to a missing file | 6 | Real broken-path candidates; the canonical source image exists. |
| Different existing image bytes | 0 | No linked row was found pointing to a different existing image file. |

The 13 byte-identical alternate paths include American Mac and Cheese, Continental Chicken à la King, Chilled Watermelon & Feta Soup, Classic Caesar Salad, two grilled-chicken dishes, Niçoise Salad, Vegetable Jalfrezi, Fettuccine Alfredo, Spaghetti Bolognese, Mexican Street Corn Salad, Nachos with Roasted Tomato Salsa, and Vietnamese Fresh Spring Rolls. These are canonical path/cuisine-attribution differences, not different displayed image content.

### Six broken production image paths

Each row has a production GitHub ID, title, and slug that match the current source record. The old production image path does not exist in the tracked Git tree; the canonical source image path does exist.

| DB row | GitHub ID | Recipe | Current production path | Canonical source path |
| ---: | ---: | --- | --- | --- |
| 555 | 346 | Mini Chicken Shashliks | `/cookbook/images/continental/mini-chicken-sashlics.jpg` | `/cookbook/images/continental/mini-chicken-shashliks.jpg` |
| 613 | 427 | Chicken Shorba | `/cookbook/images/indian/chicken-sorba.jpg` | `/cookbook/images/indian/chicken-shorba.jpg` |
| 619 | 449 | Churma Ladoo | `/cookbook/images/indian/churmaladoo.jpg` | `/cookbook/images/indian/churma-ladoo.jpg` |
| 674 | 428 | Paya Shorba | `/cookbook/images/indian/paya-sorba.jpg` | `/cookbook/images/indian/paya-shorba.jpg` |
| 697 | 520 | South Indian Coconut-Based Gravy | `/cookbook/images/indian/south-indian-cbg.jpg` | `/cookbook/images/indian/south-indian-coconut-based-gravy.jpg` |
| 711 | 521 | White Gravy for Paneer or Chicken | `/cookbook/images/indian/white-gravy-cc.jpg` | `/cookbook/images/indian/white-gravy-for-paneer-or-chicken.jpg` |

The Vietnamese Fresh Spring Rolls row (DB ID 798, GitHub ID 1403) is in the byte-identical-alternate category: the Thai and Vietnamese files have the same blob SHA, so the displayed image is visually correct even though the stored path uses the wrong cuisine directory.

## Safe follow-up

A narrow, reversible correction is identifiable for the six missing image paths because all six rows match their GitHub IDs and exact source titles/slugs. The correction should update only `image` and `imagePath`, with a guarded `WHERE` clause that checks row ID, GitHub ID, title, slug, and the exact previously observed image values. Verify exactly six affected rows and re-read them afterward.

The user explicitly authorized the necessary production corrections on 2026-12-23. Nine narrowly guarded field updates were executed against the Neon production `main` branch: six broken image-path pairs, one Mustang Aloo numeric serving count, the Lebanese Tabbouleh spelling, and the Vietnamese Fresh Spring Rolls canonical cuisine image path. Each statement matched exactly one expected row per update group; all nine rows were re-read and verified. The general cookbook importer remains disabled; no broad import was used.

## Evidence

- GitHub source indexes: all 15 cuisine index JSON files on `main`.
- Git image tree: recursive `main` tree, with blob SHA comparison for alternate files.
- Production Neon query: `public."Recipe"` read-only SELECT for row counts, linked IDs, titles, image, and imagePath.
- Historical snapshot branch `pre-import-snapshot-2026-12-21`: read-only count comparison only.

Production data was modified only by the nine narrowly guarded field updates documented in this report. No recipe JSON, index, or physical image asset was modified; all existing images were left untouched.


## `imagePath` field convention

The current `scripts/import-recipes.ts` importer stores the source recipe's `image` value in `imagePath` as well as storing the normalized `image` URL. For canonical cookbook records, both fields should therefore contain the same `/cookbook/images/<cuisine>/<filename>` path. Older production rows may still contain legacy `assets/images/...` or bare relative values in `imagePath`; those legacy values were not included in the 12/13/6 classification above, which compares only the user-facing `image` field. A guarded repair of the six missing image records should set both columns to the exact canonical source path.


## Exact guarded SQL statement (executed 2026-12-23)

The six current production values were re-read immediately before the write and matched the old values in the table above. The following statement was executed on the Neon production `main` branch. It was guarded by row ID, source ID, title, slug, and both previously observed path values. It returned exactly six rows, all of which were re-read and verified after the transaction.

```sql
WITH expected(id, github_id, title, slug, old_image, old_image_path, new_path) AS (
  VALUES
    (555, 346, 'Mini Chicken Shashliks', 'mini-chicken-shashliks',
     '/cookbook/images/continental/mini-chicken-shashlics.jpg',
     'assets/images/continental/mini-chicken-shashlics.jpg',
     '/cookbook/images/continental/mini-chicken-shashliks.jpg'),
    (613, 427, 'Chicken Shorba', 'chicken-shorba',
     '/cookbook/images/indian/chicken-sorba.jpg',
     'assets/images/indian/chicken-sorba.jpg',
     '/cookbook/images/indian/chicken-shorba.jpg'),
    (619, 449, 'Churma Ladoo', 'churma-ladoo',
     '/cookbook/images/indian/churmaladoo.jpg',
     'assets/images/indian/churmaladoo.jpg',
     '/cookbook/images/indian/churma-ladoo.jpg'),
    (674, 428, 'Paya Shorba', 'paya-shorba',
     '/cookbook/images/indian/paya-sorba.jpg',
     'assets/images/indian/paya-sorba.jpg',
     '/cookbook/images/indian/paya-shorba.jpg'),
    (697, 520, 'South Indian Coconut-Based Gravy', 'south-indian-coconut-based-gravy',
     '/cookbook/images/indian/south-indian-cbg.jpg',
     'assets/images/indian/south-indian-cbg.jpg',
     '/cookbook/images/indian/south-indian-coconut-based-gravy.jpg'),
    (711, 521, 'White Gravy for Paneer or Chicken', 'white-gravy-for-paneer-or-chicken',
     '/cookbook/images/indian/white-gravy-cc.jpg',
     'assets/images/indian/white-gravy-cc.jpg',
     '/cookbook/images/indian/white-gravy-for-paneer-or-chicken.jpg')
)
UPDATE public."Recipe" AS r
SET image = e.new_path,
    "imagePath" = e.new_path,
    "updatedAt" = NOW()
FROM expected AS e
WHERE r.id = e.id
  AND r."githubId" = e.github_id
  AND r.title = e.title
  AND r.slug = e.slug
  AND r.image = e.old_image
  AND r."imagePath" = e.old_image_path
RETURNING r.id, r."githubId", r.title, r.image, r."imagePath";
```

Execution result: exactly 6 rows returned. Post-write verification confirmed both `image` and `imagePath` now equal the canonical GitHub source path for all six rows. No WHERE condition was broadened.


## Timing, yield, and image-path metadata audit

A second read-only production pass checked all 365 linked recipe rows against the current schema and importer behavior.

| Field check | Production result | Interpretation |
| --- | ---: | --- |
| Non-empty combined `time` labels | 365 / 365 | Every published row retains its source's human-readable total-time label. |
| Numeric `prepTime` or `cookTime` | 0 / 365 | No split durations are currently stored. This is not evidence of missing total-time data: the source records use the combined `time` field, and the importer only copies split values when the JSON explicitly provides integer `prepTime` and `cookTime`. |
| Numeric `servings` | 68 / 365 | Explicit numeric serving counts are available for ingredient scaling. |
| Text `yieldLabel` | 296 / 365 | Batch/item yields and non-numeric serving ranges are preserved as labels. |
| Both yield fields empty | 1 / 365 | One source-linked row needs an editorial yield decision; do not infer a yield from ingredient quantities. |
| Both yield fields populated | 0 / 365 | Numeric servings and text yield labels are not duplicated. |

The public recipe detail page displays the combined `time` label. It only publishes schema.org `prepTime`, `cookTime`, and `totalTime` when verified split minute values exist; the current absence of split values therefore avoids inventing structured durations. The separate timing estimator is deliberately conservative and is not run automatically during production builds.

### `imagePath` normalization

All 365 rows have a non-empty `imagePath`. The stored forms are:

| Stored form | Count |
| --- | ---: |
| Legacy `assets/images/...` | 352 |
| Bare relative Nepali paths | 10 |
| Canonical `/cookbook/images/...` paths | 3 |

Of the 352 legacy paths, 334 normalize to the same public `image` path after removing the legacy prefix; the remaining 18 differ only because the public `image` field URI-encodes reserved characters and accented characters. The 10 bare Nepali paths also resolve to the matching public path when the `/cookbook/images/` prefix is applied. Thus the path-format difference is metadata normalization, not 362 missing image files. The six broken production image candidates remain the separate, confirmed issue listed above.

The current importer preserves editor-selected custom images and only updates an importer-managed image pair when the normalized public `image` value changes. It does not proactively rewrite a legacy `imagePath` when the public `image` already resolves correctly. Do not mass-normalize these 362 legacy/bare values without first confirming that no admin or migration workflow relies on the stored raw form.

The seven narrowly guarded production corrections described in this report were executed and verified; no bulk sync or broad importer was run.


### Confirmed missing numeric serving count: Mustang Aloo

The one row with both production yield fields empty is not an unknown yield. Its source JSON (`content/cookbook/data/nepali/mustang-aloo.json`, GitHub ID 708) explicitly specifies `"servings": "4 servings"`. The current importer parser recognizes this format as numeric `servings = 4`, but the production row (DB ID 773) still has both `servings` and `yieldLabel` set to NULL. This is a confirmed source-to-production metadata omission.

Guarded SQL executed on production `main` (2026-12-23):

```sql
UPDATE public."Recipe"
SET servings = 4,
    "updatedAt" = NOW()
WHERE id = 773
  AND "githubId" = 708
  AND title = 'Mustang Aloo (Thakali Ghee & Jimbu Potatoes)'
  AND slug = 'mustang-aloo-thakali-ghee-jimbu-potatoes'
  AND servings IS NULL
  AND "yieldLabel" IS NULL
RETURNING id, "githubId", title, servings, "yieldLabel";
```

Execution result: exactly one row returned. A post-write read confirmed `servings = 4` and `yieldLabel` remains NULL, preserving the source's numeric serving representation. The WHERE condition was not broadened. This was applied in the same transaction as the six image-path repairs.


## Additional guarded metadata corrections (executed 2026-12-23)

Two further source-alignment corrections were applied after the initial seven-row verification:

- **Lebanese Tabbouleh** (DB row 454, GitHub ID 112): corrected the production title spelling from `Lebanese Tabouleh` to the exact GitHub source title `Lebanese Tabbouleh`. The update was guarded by row ID, GitHub ID, slug, and both unchanged image fields. Exactly one row returned and was verified.
- **Vietnamese Fresh Spring Rolls (Gỏi Cuốn)** (DB row 798, GitHub ID 1403): corrected both `image` and `imagePath` from the Thai-folder path to `/cookbook/images/vietnamese/fresh-vietnamese-spring-rolls.jpg`, matching the GitHub source index. The Thai and Vietnamese image files are byte-identical; no physical image was replaced. The update was guarded by row ID, GitHub ID, title, slug, and both old path values. Exactly one row returned and was verified.

All nine affected rows (six broken image pairs, Mustang Aloo servings, Tabbouleh title, and Vietnamese Spring Rolls image paths) were re-read after the writes. The production recipe count remains 365. A post-write aggregate reports 69 numeric serving counts, 296 text yield labels, zero rows missing both yield fields, and zero empty image URLs. No broad importer, recipe-content sync, image replacement, or deletion was performed.
