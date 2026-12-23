# Production recipe source-sync audit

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

No production SQL writes were performed. The Neon connector explicitly requires a user request that unambiguously identifies the production write target before destructive SQL can be run. The general cookbook importer remains disabled; do not run a broad import to repair these six fields.

## Evidence

- GitHub source indexes: all 15 cuisine index JSON files on `main`.
- Git image tree: recursive `main` tree, with blob SHA comparison for alternate files.
- Production Neon query: `public."Recipe"` read-only SELECT for row counts, linked IDs, titles, image, and imagePath.
- Historical snapshot branch `pre-import-snapshot-2026-12-21`: read-only count comparison only.

No production data, recipe JSON, index, or physical image asset was modified by this audit.


## `imagePath` field convention

The current `scripts/import-recipes.ts` importer stores the source recipe's `image` value in `imagePath` as well as storing the normalized `image` URL. For canonical cookbook records, both fields should therefore contain the same `/cookbook/images/<cuisine>/<filename>` path. Older production rows may still contain legacy `assets/images/...` or bare relative values in `imagePath`; those legacy values were not included in the 12/13/6 classification above, which compares only the user-facing `image` field. A guarded repair of the six missing image records should set both columns to the exact canonical source path.
