# Production source-to-database drift audit

Audit date: 2026-12-28  
Repository: `rajmhj510-ship-it/recipe-cms`  
Production database: Neon project `recipe-cms`, default production branch `main`  
Source: current GitHub `main`, all 15 cuisine index JSON files

## Safety and scope

This was a read-only comparison. All database statements were `SELECT` statements; no production rows, categories, image references, or schema objects were changed. No cookbook importer was run. No recipe or image assets were added, replaced, moved, or deleted.

The comparison covered the current source-index fields available in all 365 cuisine-index records: source ID, title, category, description, combined time label, difficulty, serving/yield value, and image path. Production rows were matched by their stable `githubId`, not by title or filename. Image-path differences were checked against the recursive Git tree and exact blob SHA.

This is an index-level source drift audit. It does **not** compare all ingredient sections and instruction steps against the 365 individual recipe JSON files. Use the existing read-only `npm run cookbook:sync-plan -- --json` command from the linked local checkout for that complete field-level comparison before considering any data synchronization.

## Current source identity

| Check | Production | GitHub source |
| --- | ---: | ---: |
| Recipe records | 365 | 365 |
| Rows with a non-null source ID | 365 | 365 |
| Distinct linked source IDs | 365 | 365 |
| Duplicate linked source IDs | 0 | 0 |
| Source IDs without a production row | 0 | 0 |
| Linked production IDs absent from source | 0 | 0 |
| Linked ID/source-record mismatches | 0 | 0 |

All 365 current source IDs map to exactly one production row. This supersedes the historical 2026-12-21 identity candidate report, which described an older 428-row database snapshot and 363 source records.

One filename/slug is ambiguous: production row 717, `Potato Chili`, has slug `potato-chili`, which matches both Chinese source ID 221 and Indo-Chinese source ID 1005. The production row is linked to source ID **1005**, so its identity is unambiguous when matched by `githubId`; it is the Indo-Chinese recipe. Do not use slug-only matching for this record.

## Source-index field differences

The following counts compare the current 365 source-index records with production rows matched by `githubId`. They do not authorize overwriting production editorial fields.

| Field | Rows differing | Notes |
| --- | ---: | --- |
| Title | 13 | Exact text differences listed below. |
| Description | 130 | Source descriptions differ; inspect before any update. |
| Combined time label | 4 | Differences listed below; some include meaningful fermentation/soaking or active-time detail. |
| Difficulty | 0 | All values match. |
| Category | 0 | All values match. |
| Yield/serving fields (raw parsed comparison) | 151 | 39 meaningfully different; 112 representation-only differences. |
| Image path | 12 | All 12 alternate paths resolve to byte-identical image content. |

### Thirteen title differences

| DB row | Source ID | Production title | Current source title |
| ---: | ---: | --- | --- |
| 599 | 434 | Bengali Chenna Rasgulla (Angoor) | Bengali-Style Chenna Rasgulla (Angoor) |
| 699 | 446 | Suji Halawa (Semolina Dessert) | Suji Halwa (Semolina Dessert) |
| 677 | 466 | Poriyal (Michelin-Style) | Poriyal (Restaurant-Style Presentation) |
| 606 | 495 | Chicken 65 (Crispy, Juicy, Authentic) | Chicken 65 (Crispy, Juicy, Restaurant-Style) |
| 558 | 336 | Mutton Broth | Mutton Stock (Clear Broth) |
| 551 | 337 | Lamb Stew Printanière | Navarin d'Agneau Printanier (French Spring Lamb Stew) |
| 555 | 346 | Mini Chicken Shashliks | Yogurt-Marinated Chicken Skewers (Shashlik-Inspired) |
| 538 | 358 | Fried Ravioli | St. Louis-Style Toasted Ravioli (Fried Ravioli) |
| 509 | 372 | Chicken Goulash | Hungarian Chicken Paprikash (Paprikás Csirke) |
| 583 | 390 | Tomate Sauce (French Tomato Mother Sauce) | French-Style Tomato Sauce (Sauce Tomate) |
| 730 | 909 | Neapolitan Pizza (Pizza Napoletana) | Neapolitan-Style Pizza (Home-Oven Adaptation) |
| 740 | 1402 | Malaysian Hokkien Mee (KL-Style) | Malaysian Hokkien Mee (KL-Inspired) |
| 792 | 3004 | Adana Kebab | Adana-Style Lamb Kebab (Home Variation) |

These are source/database differences, not an automatic instruction to rename production titles. Some are editorial clarifications that distinguish a home variation from a traditional dish; review the public title, canonical slug, and any metadata references before deciding whether to synchronize them.

### Four combined-time differences

| DB row | Source ID | Recipe | Production time | Current source time |
| ---: | ---: | --- | --- | --- |
| 465 | 247 | Chinese Chicken Salad with Sesame Dressing | 35 min | 35 min active, plus chilling if serving cold |
| 592 | 477 | Aloo Gobi | 35 min | About 45 min (about 35 min if the vegetables are parboiled) |
| 769 | 707 | Jeri | 12–16 hr fermentation, plus preparation and cooking | About 8–12 hr fermentation at 22–26°C, plus preparation and frying |
| 766 | 710 | Newari Bara (Wo) | About 1 hr 30 min, including 1 hr resting | About 7–9 hr, including 6–8 hr soaking and 30–60 min resting |

The Jeri and Bara differences materially affect planning time. The source labels include fermentation/soaking detail that is not present in the production labels.

### Yield/serving differences

The source and database differ in 151 parsed yield-field comparisons. A semantic normalization distinguishes **39 actual value/meaning differences** from **112 representation-only differences** (for example, a source numeric serving count stored as a text label such as `4 servings` in production).

Examples of actual differences requiring editorial review include:

- Chicken Kabsa: production 8; source 6 servings.
- Kofta: production 4; source 3 servings.
- Dosa: production about 10–12 dosas; source about 20–24 medium dosas.
- Pork Vindaloo: production 4–6 servings; source 5–6 servings.
- Restaurant-Style Mushroom Masala with Matar: production 6; source 3–4 servings.
- Italian Herb Seasoning: production about ½ cup; source about 1 cup.
- Gai Thod: production 4–6 servings; source 4 servings.
- Tom Kha Gai and Tom Yum Gai: production 4 servings; source 4 starter portions.
- Vietnamese Fresh Spring Rolls: production 8 servings; source 8 rolls.
- Lal Mohan: production 12 servings; source 12 pieces.

Do not coerce piece, roll, dosa, flatbread, or sauce yields into numeric serving counts. Keep numeric servings distinct from descriptive yield labels. Review the 39 semantic differences before any data write; do not infer or overwrite a yield solely from ingredient quantities.

### Twelve alternate image paths

Twelve production `image` paths differ from their source-index paths. For every one of the 12 pairs:

1. Both the production path and source path exist in the current Git tree.
2. The paths resolve to the **same Git blob SHA** (byte-identical image content).
3. No image content is missing or different.

These are path/cuisine-attribution or filename-spelling differences, not evidence that the displayed image content is wrong. Preserve the existing generated image assets. Do not mass-repoint paths or normalize legacy `imagePath` values without a separate reviewed decision.

## Release implications and safe next step

A Vercel application deployment does not synchronize the recipe rows. The production build runs schema migrations, but cookbook import remains separately opt-in; the current agreed local-first deployment plan explicitly excludes production imports. Therefore the title, description, time, and yield differences above will remain in the production database after a code-only deployment.

Before any production content sync:

1. Run `npm run cookbook:sync-plan -- --json` from `~/Projects/recipe-cms` using the existing production read-only database URL. The script reads the database in a read-only transaction and compares full source recipe JSON, including ingredient and instruction sections.
2. Review all proposed field changes, especially title/slug identity, ingredients, instructions, yields, and editor-owned values.
3. Prepare and validate a separate, explicit, narrowly scoped sync plan. Do not use the general importer as a blanket overwrite mechanism.
4. Obtain explicit approval for the exact production data operation before applying any writes.

Until that review and approval happen, keep the importer disabled and deploy application code only through the single locally validated Vercel CLI release.

## Conclusion

Production identity is now clean: **365/365 rows are linked to the correct current source IDs**. The remaining issue is not the old 42-row identity collision chain; that report is historical. The current pre-release concern is source-content drift in titles, descriptions, time labels, and yields. The 12 image-path differences are byte-identical aliases. No production writes were performed in this audit.
