# Production recipe source-identity candidate audit

> **Historical snapshot warning (2026-12-28):** This report records the 2026-12-21 production snapshot of 428 rows and 363 source records. It is superseded for current identity status by [Production source-to-database drift audit](production-source-to-database-drift-audit-2026-12-28.md), which rechecked the live production branch and found 365/365 current source IDs linked exactly once, zero source-ID mismatches, and one filename ambiguity resolved by the linked source ID. The 42-row collision chain below is historical, not a current production repair queue.

Audit date: 2026-12-21

## Scope and method

This is a read-only comparison of the production `public."Recipe"` rows on Neon branch `br-wispy-breeze-awbseixd` with all 363 recipe records in the 15 current GitHub cuisine indexes on `main`.

The primary candidate key is the normalized database `slug` matched to the basename of the source JSON `file` field. Normalization applies Unicode decomposition, removes combining marks, lowercases, and collapses punctuation/spacing. A candidate is treated as unique only when exactly one source index record has that normalized filename. The current `githubId` is then compared with that candidate's source `id`.

This method does not infer identity from a similar title or image basename. It is a candidate audit, not permission to update production.

The repeatable local command is `npm run cookbook:audit-source-identities`. It reads `DATABASE_URL_UNPOOLED` (preferred) or `DATABASE_URL`, starts a PostgreSQL read-only transaction, and prints the candidate/collision report. It never writes to the database. The pure matching logic is covered by `npm run test:recipe-source-identity-audit` and the project quality workflow.

## Results

- Production recipe rows: 428.
- Current GitHub source records: 363.
- Rows with a non-null production `githubId`: 220.
- Linked production IDs absent from the current source index: 6.
- Unique database-slug/source-filename matches: 269.
  - Already have the matching source ID: 103.
  - Have a different non-null source ID: 42.
  - Have a null source ID: 124.
- Two database slugs are ambiguous because each matches two different source filenames:
  - Production row 315, `Potato Chili`: Chinese source ID 221 (`data/chinese/potato-chili.json`) and Indo-Chinese source ID 1005 (`data/indo-chinese/potato-chili.json`).
  - Production row 336, `Tomato Sauce`: Continental source ID 390 (`data/continental/tomato-sauce.json`) and Italian source ID 903 (`data/italian/tomato-sauce.json`).

Of the 42 uniquely matched rows with a different non-null `githubId`, 27 candidate target IDs are currently occupied by another production row and 15 are unoccupied. Nineteen of those 27 occupying rows are also in the 42-row mismatch set; eight are outside that set and need their own legacy slug/title identity review before the collision chains can be considered complete. The 27 occupied targets require a complete, one-to-one reassignment plan; updating them individually would violate the unique constraint or assign a source ID to the wrong row. The 15 unoccupied targets are candidates only and still require content/image review before any production write.

## The 42 linked source-ID mismatches

| DB row | Production title | Current ID | Current source record | Candidate ID | Candidate source file | Candidate target |
| ---: | --- | ---: | --- | ---: | --- | --- |
| 51 | Aloo Gobi | 484 | Chicken Shahi Korma | 477 | `data/indian/aloo-gobi.json` | occupied by row 118 |
| 52 | Aloo Matar Bhaji | 475 | Baingan Bharta | 467 | `data/indian/aloo-matar-bhaji.json` | unoccupied |
| 55 | Baingan Bharta | 482 | Vegetable Jhalfrezi | 475 | `data/indian/baingan-bharta.json` | occupied by row 52 |
| 58 | Bhature | 515 | Kashmiri Pulao | 507 | `data/indian/bhature.json` | occupied by row 107 |
| 59 | Boondi Raita | 69 | Not in current source index | 462 | `data/indian/boondi-raita.json` | occupied by row 92 |
| 64 | Chicken Biryani | 498 | Mutton Rogan Josh | 489 | `data/indian/chicken-biryani.json` | occupied by row 93 |
| 67 | Chicken Curry | 494 | Fish Amritsari | 485 | `data/indian/chicken-curry.json` | unoccupied |
| 69 | Chicken Shahi Korma | 492 | Tandoori Chicken | 484 | `data/indian/chicken-shahi-korma.json` | occupied by row 51 |
| 71 | Chicken Tandoori | 500 | Ragi Mudde | 491 | `data/indian/chicken-tandoori.json` | occupied by row 130 |
| 72 | Chicken Tikka Masala | 495 | Chicken 65 | 486 | `data/indian/chicken-tikka-masala.json` | unoccupied |
| 75 | Churma Ladoo | 452 | Gajar Ka Halwa | 449 | `data/indian/churma-ladoo.json` | occupied by row 88 |
| 76 | Classic Bengali Sandesh | 443 | Kalakand | 442 | `data/indian/classic-bengali-sandesh.json` | occupied by row 94 |
| 78 | Coconut Chutney | 71 | Not in current source index | 464 | `data/indian/coconut-chutney.json` | unoccupied |
| 83 | Fish Amritsari | 502 | Idiyappam | 494 | `data/indian/fish-amritsari.json` | occupied by row 67 |
| 84 | Fish Curry | 504 | Neer Dosa | 496 | `data/indian/fish-curry.json` | unoccupied |
| 85 | Fried Green Chili | 70 | Not in current source index | 463 | `data/indian/fried-green-chili.json` | unoccupied |
| 86 | Gajar Ka Halwa | 455 | Medu Vada | 452 | `data/indian/gajar-ka-halwa.json` | occupied by row 75 |
| 87 | Gobi Masala | 483 | Malai Kofta Curry | 476 | `data/indian/gobi-masala.json` | occupied by row 77 |
| 88 | Gulab Jamun | 449 | Churma Ladoo | 448 | `data/indian/gulab-jamun.json` | occupied by row 119 |
| 91 | Jalebi | 438 | Kulfi | 437 | `data/indian/jalebi.json` | occupied by row 104 |
| 92 | Kachumber Salad | 462 | Boondi Raita | 459 | `data/indian/kachumber-salad.json` | occupied by row 102 |
| 93 | Kadai Mushroom | 489 | Chicken Biryani | 527 | `data/indian/kadai-mushroom.json` | unoccupied |
| 99 | Kulfi | 439 | Badam Barfi | 438 | `data/indian/kulfi.json` | occupied by row 91 |
| 103 | Mixed Vegetable Salad | 468 | Classic Chole | 460 | `data/indian/mixed-vegetable-salad.json` | occupied by row 81 |
| 104 | Motichoor Ladoo | 437 | Jalebi | 436 | `data/indian/motichoor-ladoo.json` | occupied by row 112 |
| 106 | Mysore Pak | 454 | Shahi Tukda | 451 | `data/indian/mysore-pak.json` | unoccupied |
| 107 | Nargisi Kofta | 507 | Bhature | 499 | `data/indian/nargisi-kofta.json` | occupied by row 74 |
| 108 | Paneer Shami Kebab | 425 | Tomato Shorba | 424 | `data/indian/paneer-shami-kebab.json` | unoccupied |
| 109 | Pani Puri (Golgappa) | 429 | Rasam | 430 | `data/indian/pani-puri-golgappa.json` | unoccupied |
| 112 | Peda | 436 | Motichoor Ladoo | 435 | `data/indian/peda.json` | occupied by row 56 |
| 113 | Poriyal (Michelin-Style) | 73 | Not in current source index | 466 | `data/indian/poriyal-michelin-style.json` | unoccupied |
| 114 | Poriyal | 72 | Not in current source index | 465 | `data/indian/poriyal.json` | unoccupied |
| 117 | Raita | 469 | Rajma Masala | 461 | `data/indian/raita.json` | occupied by row 128 |
| 118 | Rajma Masala | 477 | Aloo Gobi | 469 | `data/indian/rajma-masala.json` | occupied by row 117 |
| 119 | Rasmalai | 448 | Gulab Jamun | 447 | `data/indian/rasmalai.json` | occupied by row 127 |
| 120 | Rava Coconut Laddu | 453 | Kheer | 450 | `data/indian/rava-coconut-laddu.json` | unoccupied |
| 121 | Rava Kesari | 433 | Sandesh | 432 | `data/indian/rava-kesari.json` | unoccupied |
| 125 | Sandesh | 434 | Bengali Chenna Rasgulla | 433 | `data/indian/sandesh.json` | occupied by row 121 |
| 126 | Shahi Tukda | 457 | Dhaniya Chutney | 454 | `data/indian/shahi-tukda.json` | occupied by row 106 |
| 128 | Tomato Chutney | 461 | Raita | 458 | `data/indian/tomato-chutney.json` | occupied by row 101 |
| 130 | Vegetable Jhalfrezi | 491 | Chicken Tandoori | 482 | `data/indian/vegetable-jhalfrezi.json` | occupied by row 55 |
| 131 | Vegetable Korma | 490 | Chicken Vindaloo | 481 | `data/indian/vegetable-korma.json` | unoccupied |

## Six linked IDs absent from the current source index

A separate read-only check identified these six production rows whose current non-null `githubId` does not exist in any of the 363 current source records:

| DB row | Production title | Current ID | Slug-based source candidate | Candidate ID | Candidate image matches current path |
| ---: | --- | ---: | --- | ---: | --- |
| 59 | Boondi Raita | 69 | `data/indian/boondi-raita.json` | 462 | Yes |
| 78 | Coconut Chutney | 71 | `data/indian/coconut-chutney.json` | 464 | Yes |
| 85 | Fried Green Chili | 70 | `data/indian/fried-green-chili.json` | 463 | Yes |
| 113 | Poriyal (Michelin-Style) | 73 | `data/indian/poriyal-michelin-style.json` | 466 | Yes |
| 114 | Poriyal | 72 | `data/indian/poriyal.json` | 465 | Yes |
| 151 | Hokkien Mee (Hokkien Noodles) | 809 | No unique filename match found | — | Not assessed |

The first five rows also appear in the 42-row mismatch table because their database slugs uniquely match current source filenames. Their existing IDs are legacy values absent from the current index; the candidate IDs are not production-approved changes. Four candidate IDs are unoccupied and one is occupied by another mismatched row, so the same full collision-chain safeguards apply. Row 151 needs a source-history or legacy-content investigation; do not guess a replacement ID from its title or image path.

## Candidate metadata cross-check

A second read-only comparison checked each of the 42 candidate records' cuisine-index metadata against the production row. This does not replace review of the full source JSON, but it provides another safety signal:

- 35 of 42 production titles normalize to the candidate source title; 7 have a title difference (often an added or removed descriptive parenthetical).
- Only 9 of 42 production image paths match the candidate source image path; 33 differ.
- A title match alone is not proof that ingredients, method, or provenance match. An image-path mismatch is a reason to inspect the canonical source asset and production rendering before any repair.

This comparison used the 15 current cuisine index files and a read-only SELECT of the production rows. It did not fetch or modify the full production recipe content, and it did not change production data.

## Eight additional legacy occupants in collision chains

The following eight production rows occupy candidate IDs for the 42 filename-matched mismatches but are not themselves part of that mismatch set. Their database slugs do not uniquely match a current source filename, so their own identity cannot be inferred from the occupied ID. The current source title below describes what that ID points to today; it does not establish the legacy row's true recipe identity.

| DB row | Legacy production title | DB slug | Current ID | Current source record | Current source file |
| ---: | --- | --- | ---: | --- | --- |
| 94 | Kaju Katli (Cashew Fudge) | `kaju-katli-cashew-fudge` | 442 | Classic Bengali Sandesh | `data/indian/classic-bengali-sandesh.json` |
| 77 | Classic Indian Chole | `classic-indian-chole` | 476 | Gobi Masala (Cauliflower Masala) | `data/indian/gobi-masala.json` |
| 102 | Mint Chutney (Pudina Chutney) | `mint-chutney-pudina-chutney` | 459 | Kachumber Salad | `data/indian/kachumber-salad.json` |
| 81 | Dhaniya Chutney (Coriander Chutney) | `dhaniya-chutney-coriander-chutney` | 460 | Mixed Vegetable Salad | `data/indian/mixed-vegetable-salad.json` |
| 74 | Chicken Vindaloo (Goan-Style) | `chicken-vindaloo-goan-style` | 499 | Nargisi Kofta (Egg-Stuffed Meatballs) | `data/indian/nargisi-kofta.json` |
| 56 | Bengali Chenna Rasgulla (Angoor) | `bengali-chenna-rasgulla-angoor` | 435 | Peda | `data/indian/peda.json` |
| 127 | Suji Halawa (Semolina Dessert) | `suji-halawa-semolina-dessert` | 447 | Rasmalai | `data/indian/rasmalai.json` |
| 101 | Medu Vada (Savory Donuts) | `medu-vada-savory-donuts` | 458 | Tomato Chutney | `data/indian/tomato-chutney.json` |

The read-only audit command now emits these rows separately as "additional legacy rows occupying candidate IDs." They must be reviewed as part of the full collision-chain plan; they must not be automatically reassigned simply because their current source IDs conflict with another row's filename-derived candidate.

## Safety decision

No production data was changed during this audit. Do not bulk-update the 42 rows or run the production cookbook importer based on this table alone. Before any write:

1. Review the 42 source JSON files and verify each recipe's identity and canonical image.
2. Build a complete one-to-one mapping for all 27 occupied target IDs, including every row in each collision chain.
3. Review the 15 unoccupied-target candidates separately; confirm recipe title, content, and image before changing their source IDs.
4. Resolve the two ambiguous filename matches and the six IDs absent from the current source index.
5. Test the proposed mapping against a disposable database copy, including uniqueness constraints and importer dry-run output.
6. Keep production cookbook imports disabled until the complete reconciliation is reviewed.

The 10 rows previously corrected under the guarded repair are not part of these 42 mismatches.
