# Production source-to-database drift audit

Audit date: 2026-12-29 (includes a 2026-12-29 read-only recheck)  
Repository: `rajmhj510-ship-it/recipe-cms`  
Production database: Neon project `recipe-cms`, default production branch `main`  
Source: current GitHub `main`, all 15 cuisine index JSON files

> **Current-vs-historical note:** The 2026-12-29 source-index and full-JSON comparison sections in this report are authoritative. Later sections dated 2026-12-28 preserve earlier user-supplied plan excerpts and focused reviews; their 10-record/28-field and 9-record/19-field counts are historical subsets and are superseded by the full 365-record, 271-changed-recipe, 615-field comparison above. Do not use the old subset counts or allowlists for a current sync.

## Safety and scope

This was a read-only comparison. All database statements were `SELECT` statements; no production rows, categories, image references, or schema objects were changed. No cookbook importer was run. No recipe or image assets were added, replaced, moved, or deleted. The 2026-12-29 follow-up rechecked source-index metadata, exact-ID coverage, production section integrity and image-path blob identity, then reconstructed the complete content comparison from all 365 current recipe JSON files and their matching production rows using the field mapping and normalization in `lib/cookbook-content-sync-plan.mjs`. The full comparison is current as of this audit date; no approved apply manifest was created.

The comparison covered the current source-index fields available in all 365 cuisine-index records: source ID, title, category, description, combined time label, difficulty, serving/yield value, and image path. Production rows were matched by their stable `githubId`, not by title or filename. Image-path differences were checked against the recursive Git tree and exact blob SHA.

The source-index comparison is followed by a fresh full JSON content comparison completed on 2026-12-29. All 365 recipe JSON files in current GitHub `main` were read, and their matching production rows were queried by exact `githubId`. The comparison uses the same field mapping and normalization as `lib/cookbook-content-sync-plan.mjs`: title, description, category, ingredient sections/items, instruction sections/steps, serving suggestions, chef tips, numeric servings and descriptive yield labels. Timing, difficulty, image references, slugs and other excluded fields remain covered by the separate index/image audit or are intentionally excluded from the content plan.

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
| Combined time label | 7 | Current source-index differences listed below; several include material fermentation/soaking or active-time context. |
| Difficulty | 0 | All values match. |
| Category | 0 | All values match. |
| Yield/serving fields (raw parsed comparison) | 151 | 39 meaningfully different; 112 representation-only differences. |
| Image path | 12 | All 12 alternate file-path pairs resolve to byte-identical image content. |

Raw image-path strings differ in 24 records: 12 are URL-encoding-only differences; the remaining 12 use alternate paths whose Git blob SHAs were checked and found byte-identical. No image replacement is indicated. A separate read-only check resolved all 365 production recipe image paths to tracked assets in current `main`; zero paths were missing or unparseable.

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

### Seven combined-time differences

| DB row | Source ID | Recipe | Production time | Current source time |
| ---: | ---: | --- | --- | --- |
| 443 | 110 | Khubz (Arabic Flatbread) | 1 hr 30 min | About 1 hr 45 min–2 hr 15 min |
| 447 | 116 | Maklouba (Upside-Down Rice with Meat & Vegetables) | 2 hr 30 min | About 2 hr 30 min with lamb or 1 hr 45 min with chicken |
| 449 | 117 | Mansaf – Lamb with Jameed Yogurt Sauce | 2 hr 30 min | About 2 hr 30 min, plus overnight soaking if using dried jameed |
| 465 | 247 | Chinese Chicken Salad with Sesame Dressing | 35 min | 35 min active, plus chilling if serving cold |
| 592 | 477 | Aloo Gobi | 35 min | About 45 min (about 35 min if the vegetables are parboiled) |
| 769 | 707 | Jeri | 12–16 hr fermentation, plus preparation and cooking | About 8–12 hr fermentation at 22–26°C, plus preparation and frying |
| 766 | 710 | Newari Bara (Wo) | About 1 hr 30 min, including 1 hr resting | About 7–9 hr, including 6–8 hr soaking and 30–60 min resting |

The Jeri and Bara differences materially affect planning time. Khubz, Maklouba and Mansaf also have source labels that better preserve preparation or meat-dependent context. The source labels include fermentation/soaking detail that is not present in several production labels.

## Full JSON content-sync comparison — 2026-12-29

The 365 recipe JSON files were compared with all 365 production rows in batches, with each database row selected by exact `githubId`. The comparison reproduced the current sync-plan script's `cleanSections`, `sourceYield` and stable JSON equality rules.

| Measure | Result |
| --- | ---: |
| Current source recipe JSON files | 365 |
| Production recipe rows | 365 |
| Exact source-ID matches | 365 |
| Missing production matches | 0 |
| Changed matched recipes | 271 |
| Unchanged matched recipes | 94 |
| Total changed field comparisons | 615 |

| Compared field | Differences |
| --- | ---: |
| Title | 13 |
| Description | 130 |
| Category | 0 |
| Ingredients (section titles/items) | 70 |
| Instructions (section titles/steps) | 82 |
| Serving suggestions | 8 |
| Chef tips | 22 |
| Numeric servings | 142 |
| Descriptive yield labels | 148 |

The 142 numeric-serving and 148 descriptive-yield field differences overlap; they are not additive recipe counts. The earlier 39-row yield review remains the manual review set: 112 of the 151 yield-affected records are representation-only differences, while 39 require editorial judgement about quantity, unit or context.

These are source/database differences, not instructions to overwrite production. Ingredient and instruction differences in particular require review because a source update may be a correction, an alternate method, or a materially different recipe variant. Existing holds for Kadai Mushroom and Churros remain in force. No source JSON was changed during this comparison, no production content was written, and no approved sync manifest exists.



## Nepali recipe-JSON inspection batch

All 10 recipe JSON files referenced by `content/cookbook/data/nepali.json` were opened and their ingredient lists and instruction steps reviewed directly on GitHub main. This batch focused on internal consistency, yield wording, timing context, and duplicate method steps; it is not a claim that the other 355 recipes have received a new line-by-line review in this batch.

| Source ID | Recipe | Review result |
| ---: | --- | --- |
| 701 | Jhol Mo:Mo (Soup Mo:Mo) | 40 prepared momos are explicitly listed and portioned as 10 per serving across 4 bowls. The 30-minute time correctly scopes itself to making the jhol with prepared momos. |
| 702 | Buff Steamed Mo:Mo | Index yield, description, and method agree on about 40 momos / 4 servings. The 6-serving production value remains a source/database drift candidate; no production write was made. |
| 703 | Chicken Kurkure (Cornflake-Crusted) | The 90-minute label excludes optional overnight marination; the method gives a minimum one-hour refrigerated marination and an overnight option. The label should remain qualified as it is. |
| 704 | Chicken Kurkure (Breadcrumb-Crusted) | The 90-minute label is compatible with the stated 30–60-minute marination plus preparation and frying. |
| 705 | Lal Mohan | The source yield is 12 pieces and the method divides the dough into 12 portions. A repeated serving instruction was removed in a separate correction commit (details below). |
| 706 | Malpuwa | The recipe has a 30-minute batter rest and a separate syrup/frying process. The six-serving yield has no explicit pancake count; do not infer one. |
| 707 | Jeri | The source timing and fermentation method agree: 8–12 hours at 22–26°C, with conditional adjustments for cooler/warmer rooms. |
| 708 | Mustang Aloo (Thakali Ghee & Jimbu Potatoes) | The 800 g potato quantity and serving guidance explicitly state 4 side portions of about 200 g raw potato each. |
| 709 | Traditional Newari Yomari | The descriptive yield is about 21 yomari, while the method does not state a fixed portion count. Preserve the descriptive yield; do not coerce it to servings. |
| 710 | Newari Bara (Wo) | The 6–8-hour soak and 30–60-minute batter rest support the 7–9-hour total time label. The about-13-bara yield remains descriptive. |

### Confirmed duplicate-step correction

In `content/cookbook/data/nepali/lal-mohan.json`, “Serve warm or at room temperature.” appeared once at the end of the syrup-soaking instructions and again in the following “Serve” section. The latter duplicate was removed; the serving guidance remains in the syrup-soaking section and serving suggestions. No ingredient, quantity, timing, yield, image, or other instruction was changed.

Correction commit: `6226a4c31c20cfb666f1966cdf86792a2c5a008e`.

## Nepali-first evidence review of source JSON

The following four Nepali records were opened and checked directly in the current recipe JSON files, including their ingredient lists and method steps. This is a focused review of the candidates most relevant to the Nepali-first editorial priority; it is not a substitute for the full 365-record field-level sync plan.

| Recipe / source ID | Source JSON evidence | Drift interpretation |
| --- | --- | --- |
| Newari Bara (Wo) / 710 | The source label is about 7–9 hr. The ingredients require 6–8 hr soaking; the method then rests the ground batter 30–60 min before cooking. | The production label of about 1 hr 30 min omits the essential overnight soak. The source time is supported by its own method and should be retained as the editorial reference. |
| Jeri / 707 | The source label specifies 8–12 hr fermentation at 22–26°C. Its method says cooler rooms can require 12–16 hr and warmer rooms should be checked earlier. | Production's generic 12–16 hr label is a conservative cooler-room estimate, but it loses the temperature condition. Preserve the source's conditional wording rather than treating either value as universally correct. |
| Buff Steamed Mo:Mo / 702 | The description says approximately 40 momos or 4 servings of 10 pieces. The shaping step divides the dough into about 40 portions; the chef tip repeats 10 pieces per person; the source yield is 4 servings. | Production's value of 6 conflicts with several mutually consistent source statements. The source record supports 4 servings; do not silently overwrite production until the approved sync review. |
| Lal Mohan / 705 | The source yield is 12 pieces and the shaping step explicitly divides the dough into 12 equal portions. | Production's numeric 12 matches the count but drops the unit. Treat this as a representation issue: preserve “12 pieces,” not “12 servings.” |

No source recipe was changed and no production data was written during this review.

## Arabic cuisine yield-candidate review

All five Arabic candidates were checked against their full recipe JSON, including quantities, yield labels and method steps.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 115 | Chicken Kabsa | One 1.5–2 kg chicken and 2 cups basmati rice; source yield 6 servings. Method marinates, poaches and roasts the chicken, then cooks rice in reserved stock. | Production's 8 versus source 6 is a meaningful serving-range mismatch; the source recipe's 6-serving label is the review reference. |
| 110 | Khubz (Arabic Flatbread) | 500 g bread flour; method divides dough into 8 equal balls and explicitly makes 8 flatbreads. | Production's bare 8 loses the flatbread unit. This is not 8 servings. |
| 119 | Kofta | 500 g minced lamb (or lamb/beef mix); source yield 3 servings. | Production's 4 versus source 3 is a substantive yield difference. The 500 g meat quantity supports reviewing the source's 3-serving label, but do not infer a correction from quantity alone. |
| 116 | Maklouba | 1.5 kg lamb or bone-in chicken, 3 cups rice and vegetables; source yield 8 servings. Method explicitly allows either meat version. | Production and source both say 8 servings; no yield drift remains for this candidate. |
| 118 | Mandi | 1.5–2 kg chicken or lamb and 3 cups basmati rice; source yield 6–8 servings. The time label distinguishes chicken and lamb. | Production and source both say 6–8 servings; retain the source's meat-dependent time label. |

No recipe or production row was changed in this batch.

## Indian cuisine yield-candidate review — batch 5

The final two Indian records in the current 39-row candidate set were checked at full JSON level.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 492 | Tandoori Chicken (Two-Stage Marinade) | The recipe uses one approximately 1.2 kg chicken and serves 4. Its 8 hr 45 min label accounts for the 15-minute initial rest, 30-minute first marinade, and 6–8-hour second marinade; tandoor, oven and grill are separate alternatives. | Production's 3–4 versus source 4 is a small range difference. The source time is consistent with its staged marination. |
| 449 | Churma Ladoo | Source yield is 15 ladoos. The recipe separates 4 tbsp ghee for the dough from ¾ cup binding ghee for the jaggery mixture. | Production's bare 15 loses the ladoo unit; no evidence supports 15 servings. |

No recipe or production record was changed in this batch.

## Indian cuisine yield-candidate review — batch 4

Five more Indian recipe JSON records were inspected, including ingredient quantities and all titled method sections.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 422 | Reshmi Kabab | 700 g chicken; source yield 4 servings. Method gives a 20-minute first tenderizing rest, then 4–6 hours or overnight in the main marinade. Tandoor/grill, oven and stovetop are separate alternative cooking sections. | Production 4–5 versus source 4 is a modest range mismatch. The method's 6–8-hour total label is consistent with the marinade and preparation stages. |
| 433 | Sandesh | 1 L milk is converted to chhena, then kneaded, sweetened and shaped; source yield 12 pieces. The shaping method does not specify a count. | Production's bare 12 is a unit-loss difference only; preserve 12 pieces, not 12 servings. |
| 450 | Rava Coconut Laddu | Source yield 18 ladoos. The four tablespoons of ghee are accounted for across roasting rava, roasting nuts/coconut and greasing hands. | The source yield is descriptive and ingredient allocation is internally accounted for. Do not interpret 18 as servings. |
| 445 | Kopra Paak (Coconut Burfi) | Source yield 20 pieces; ingredients use fresh coconut, khoya, sugar and milk. The method sets the slab and cuts it after cooling. | Production's bare 20 loses the unit; this is not 20 servings. |
| 438 | Kulfi | Source yield 8 kulfi; the method fills molds and freezes at least 6–8 hours or overnight. | Production's bare 8 loses the frozen-unit label. Preserve “8 kulfi,” not 8 servings. |

No recipe or production record was changed in this batch.

## Indian cuisine yield-candidate review — batch 3

Five further Indian candidates were checked against their complete source JSON. The yield differences in this batch are principally unit-preservation or modest range differences; no automatic production correction is justified.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 443 | Kalakand (Milk Cake) | The recipe uses 1 L milk for reduction plus a separate optional 1 L only when making paneer from scratch; source yield is 15 pieces. | The method explicitly distinguishes the optional paneer milk from the milk used for reduction. Preserve this distinction and the 15-piece yield. |
| 436 | Motichoor Ladoo | Source yield is 25 small ladoos; the method forms small boondi, absorbs syrup, then shapes small balls. | Production's bare 25 loses the “small ladoos” unit. This is not 25 servings. |
| 451 | Mysore Pak | Source yield is 16 pieces; the method pours a slab and cuts it into desired shapes but does not count them separately. | Preserve 16 pieces; do not reinterpret as 16 servings. |
| 431 | Pani Puri Masala | The recipe prepares 1.5 L pani and labels the yield about 10 servings; instructions mix the prepared spice blend into chilled water and chill before service. | The source's approximate 10-pani-serving label is plausible as a beverage/condiment yield. Keep it descriptive rather than coercing it into food servings. |
| 420 | Seekh Kebab | The recipe uses 1 kg minced meat and gives a source yield of 6 servings. Grill/tandoor and oven cooking are already separated into distinct titled method sections. | The production 6–8 versus source 6 is a range difference. The two cooking sections are alternative methods, not sequential stages; preserve their separate headings. |

No recipe or production record was changed in this batch.

## Indian cuisine yield-candidate review — batch 2

Five Indian sweet recipes were opened and checked at the full JSON level. In all five, the source yield includes a unit (pieces) while the production values in the drift table are bare counts. These are representation-only differences, not evidence of a serving-count mismatch.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 444 | Besan Barfi | 200 g besan, 150 g ghee and 300 g sugar; source yield 20 pieces. The method sets the slab before cutting into squares/diamonds but does not specify a count in the cutting step. | Preserve the source's 20-piece label; do not translate it to 20 servings. |
| 442 | Classic Bengali Sandesh | 1.5 L milk is curdled into chenna; source yield 14 pieces. The method divides the cooked chenna into equal portions but does not repeat the count there. | The 14-piece label is descriptive; the database's bare 14 is a unit-loss issue only. |
| 440 | Doodh Barfi | 1 L milk is reduced to milk solids; source yield 20 pieces. The method cuts the cooled slab into squares without specifying a count. | Preserve 20 pieces as the source yield; the recipe does not establish 20 servings. |
| 439 | Badam Barfi | 250 g almonds and 200 g sugar; source yield 20 pieces. The method spreads the slab to 1–1.5 cm and cuts diamonds but does not independently count them. | The bare production value 20 loses the piece unit; no evidence supports treating it as servings. |
| 441 | Kaju Katli | 250 g cashews and 125 g sugar; source yield 24 pieces. The method rolls to 3–5 mm and cuts diamonds without stating a separate count. | Preserve 24 pieces; do not infer a serving count from the number of diamonds. |

No recipe source or production data was changed in this batch.

## Indian cuisine yield-candidate review — batch 1

Five high-impact Indian candidates were opened at the full recipe-JSON level. Ingredients and method steps were checked against the source-index yield and time labels. The production values below come from the existing 39-row drift table; source values come from the current recipe JSON/index records.

| Source ID | Recipe | Source evidence | Assessment |
| ---: | --- | --- | --- |
| 506 | Dosa | The batter uses 4 cups combined rice, 1 cup urad dal, chana dal and poha; the index says about 20–24 medium dosas. The method includes 4–6 hours soaking and 8–12 hours fermentation. | The source's 20–24 dosa count and 14–18-hour elapsed-time label are internally consistent. Production's 10–12 dosas is a substantive yield mismatch; do not infer a new count from batter volume alone. |
| 488 | Hyderabadi Dum Biryani (Chicken) | The JSON specifies 1 kg chicken and 2 cups basmati rice, with a 2-hour-or-overnight marinade and staged cooking. The index says 4 servings. | Source quantity/time guidance is internally coherent. Production's 4–5 servings is a modest difference requiring editorial choice, not a clear source error. |
| 524 | Restaurant-Style Mushroom Masala with Matar | The recipe uses 200 g mushrooms and ½ cup peas with a 30-minute method; source yield is 3–4 servings. | Production's 6 servings is not supported by the source's stated yield. Keep the 3–4-serving source value as the review reference. |
| 493 | Pork Vindaloo | The JSON uses 1 kg pork and states 5–6 servings; the method includes at least 4 hours marination and 60–90 minutes gentle cooking. | The source's 5–6 servings and prep/cook time are internally consistent. Production's 4–6 servings is a range mismatch; review before any write. |
| 430 | Pani Puri (Golgappa) | The source yield is 4 servings (about 20–24 puris). The dough is rolled into small 3–4 cm rounds and the finished puris are filled immediately before serving. | Keep the piece count alongside servings. Do not collapse 20–24 puris into a numeric 20–24 serving count. The recipe time includes dough resting, frying and chutney/filling preparation. |

No source recipe or production row was changed in this batch. These findings are evidence for the controlled content-sync review, not authorization to synchronize the production database.

### Yield/serving differences

The source and database differ in 151 parsed yield-field comparisons. Normalizing straightforward numeric labels such as `4 servings` distinguishes **112 representation-only differences** from **39 remaining review candidates**. The latter bucket includes true quantity/count differences as well as cases where one side adds context or piece-count detail; it is not a claim that all 39 are incorrect.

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



The complete 39-row review-candidate set is below. Production values are not automatically preferred over source values, or vice versa.

| DB row | Source ID | Recipe | Production value | Current source value |
| ---: | ---: | --- | --- | --- |
| 600 | 444 | Besan Barfi (Gram Flour Fudge) | 20 | 20 pieces |
| 620 | 442 | Classic Bengali Sandesh | 14 | 14 pieces |
| 629 | 440 | Doodh Barfi (Milk Fudge) | 20 | 20 pieces |
| 630 | 506 | Dosa | About 10–12 dosas | About 20–24 medium dosas |
| 639 | 488 | Hyderabadi Dum Biryani (Chicken) | 4–5 servings | 4 servings |
| 596 | 439 | Badam Barfi (Almond Fudge) | 20 | 20 pieces |
| 646 | 441 | Kaju Katli (Cashew Fudge) | 24 | 24 pieces |
| 647 | 443 | Kalakand (Milk Cake) | 15 | 15 pieces |
| 661 | 436 | Motichoor Ladoo | 25 | 25 small ladoos |
| 664 | 451 | Mysore Pak | 16 | 16 pieces |
| 672 | 430 | Pani Puri (Golgappa) | 4 | 4 servings (about 20–24 puris) |
| 673 | 431 | Pani Puri Masala | 10 | About 10 servings of pani |
| 679 | 493 | Pork Vindaloo | 4–6 servings | 5–6 servings |
| 687 | 450 | Rava Coconut Laddu | 18 | 18 ladoos |
| 690 | 422 | Reshmi Kabab | 4–5 servings | 4 servings |
| 693 | 433 | Sandesh | 12 | 12 pieces |
| 694 | 420 | Seekh Kebab | 6–8 servings | 6 servings |
| 696 | 524 | Restaurant-Style Mushroom Masala with Matar | 6 | 3–4 servings |
| 700 | 492 | Tandoori Chicken (Two-Stage Marinade) | 3–4 servings | 4 servings |
| 650 | 445 | Kopra Paak (Coconut Burfi) | 20 | 20 pieces |
| 652 | 438 | Kulfi | 8 | 8 kulfi |
| 619 | 449 | Churma Ladoo | 15 | 15 ladoos |
| 436 | 115 | Chicken Kabsa (Spiced Rice with Chicken) | 8 | 6 servings |
| 443 | 110 | Khubz (Arabic Flatbread) | 8 | 8 flatbreads |
| 445 | 119 | Kofta | 4 | 3 servings |
| 447 | 116 | Maklouba (Upside-Down Rice with Meat & Vegetables) | 8 servings (chicken version) | 8 servings |
| 448 | 118 | Mandi – Spiced Rice with Meat | 6–8 servings (chicken version) | 6–8 servings |
| 463 | 214 | Chicken Fried Rice | 3–4 servings | 3 servings |
| 554 | 320 | Meatballs with Tomato Sauce | 4–6 servings | 4 servings |
| 743 | 617 | Chicken Quesadillas | 2–4 servings (4 quesadillas) | 4 servings (4 quesadillas) |
| 552 | 392 | Mayonnaise | About 150 ml | About 180 ml |
| 780 | 814 | Gai Thod (Thai Fried Chicken) | 4–6 servings | 4 servings |
| 789 | 807 | Tom Kha Gai (Thai Coconut Chicken Soup) | 4 servings | 4 starter portions |
| 790 | 805 | Tom Yum Gai (Thai Spicy and Sour Chicken Soup) | 4 servings | 4 starter portions |
| 798 | 1403 | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | 8 servings | 8 rolls |
| 434 | 1401 | Baked Macaroni and Cheese | 4–6 | 4–6 servings |
| 728 | 921 | Italian Herb Seasoning | About ½ cup | About 1 cup |
| 767 | 702 | Buff Steamed Mo:Mo | 6 | 4 servings |
| 771 | 705 | Lal Mohan | 12 | 12 pieces |

### Review completion status

**39/39 yield/serving candidates have now been checked against their full source recipe JSON**, including ingredient quantities and instruction sections. Coverage: Nepali (2), Indian (22), Arabic (5), Chinese (1), Continental (2), Mexican (1), Thai (3), Vietnamese (1), American (1), and Italian (1).

The review separated unit/representation differences from actual count/range/volume differences. It did not authorize production overwrites. Two source JSON corrections were made where the method text had clear internal contradictions or repetition: the duplicate Lal Mohan serving step and the Tom Yum optional-milk wording. All other candidate records were left unchanged pending any required portion/yield measurement or editorial decision.

Do not coerce piece, roll, dosa, flatbread, or sauce yields into numeric serving counts. Keep numeric servings distinct from descriptive yield labels. Review the 39 semantic differences before any data write; do not infer or overwrite a yield solely from ingredient quantities.

## Remaining cuisine yield-candidate review

The remaining Chinese, Continental, Mexican, Thai, Vietnamese and American candidates were checked against their complete source JSON records.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 214 | Chicken Fried Rice | 450 g chicken and 3 cups cooked rice; source yield 3 servings. | Production's 3–4 versus source 3 is a small range difference. Keep the source label as the review reference. |
| 320 | Meatballs with Tomato Sauce | 600 g ground beef or beef/pork mix; source yield 4 servings. | Production's 4–6 versus source 4 is a range mismatch. Review the portion convention before synchronization. |
| 392 | Mayonnaise | 150 ml neutral oil plus a pasteurized egg yolk; source yield about 180 ml. | Production's about 150 ml versus source about 180 ml is a volume difference. The source estimate includes the emulsified yolk and other ingredients; do not replace it with the oil volume alone. |
| 617 | Chicken Quesadillas | Four large tortillas and 4 assembled quesadillas; source yield 4 servings (4 quesadillas). | Production's 2–4 servings is broader than the source. Preserve the explicit four-quesadilla count in any display or sync review. |
| 814 | Gai Thod (Thai Fried Chicken) | 1 kg chicken; source yield 4 servings. | Production's 4–6 versus source 4 is a range difference; no source quantity or method contradiction was identified. |
| 807 | Tom Kha Gai | Source yield 4 starter portions; 300 g chicken with 600 ml stock and 400 ml coconut milk. | Production's 4 servings loses the starter-portion context. Preserve “4 starter portions.” |
| 805 | Tom Yum Gai | Source yield 4 starter portions; 200–250 g chicken with 500 ml stock and 250 ml water. The description explicitly says coconut milk is not used in this version. | A method step incorrectly mentioned coconut milk although the ingredients offered only evaporated milk for the optional creamy variation. Corrected the step to mention only listed evaporated milk; the description and ingredient list remain unchanged. |
| 1403 | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | Eight rice-paper wrappers and eight shrimp; source yield 8 rolls. | Production's “8 servings” loses the unit and should not be interpreted as eight full meal portions. Preserve “8 rolls.” |
| 1401 | Baked Macaroni and Cheese | 400 g pasta and the listed cheese sauce; source yield 4–6 servings. | Production and source both say 4–6 servings; no yield drift remains for this candidate. |

### Confirmed Thai recipe correction

In `content/cookbook/data/thai/tom-yam-kai.json`, the optional Tom Yum Nam Khon step said “evaporated milk or coconut milk,” although the ingredient list includes evaporated milk only and the recipe description explicitly distinguishes this version from coconut-milk soups. The step now refers only to evaporated milk. No ingredient, quantity, yield, image, or other method step was changed.

Correction commit: `d67dbc9f8ea8e35dc6b98318a00b26b740340d1b`.

No production database records were changed in this review.

## Italian cuisine yield-candidate review

The remaining source ID 921 was checked directly in `content/cookbook/data/italian/italian-seasoning.json`.

| Source ID | Recipe | Source JSON evidence | Assessment |
| ---: | --- | --- | --- |
| 921 | Italian Herb Seasoning | The source yield is about 1 cup. The JSON lists measured weights for oregano, basil, thyme, marjoram, rosemary and sage, with savory, chilli and garlic optional. The method mixes the dried herbs and stores them in an airtight jar. | Production's about ½ cup differs from the source's about 1 cup. Since dried-herb density and cut size affect volume, the source yield should be measured after mixing rather than inferred from ingredient weights. Keep this as an unresolved editorial check; do not halve or double ingredients automatically. |

No source recipe or production row was changed for this candidate.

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

## Production recipe-structure integrity check (2026-12-28)

A separate read-only structural check was run against the current production Neon branch using SELECT-only SQL. It covered all 365 recipe rows and their relational ingredient/instruction section tables.

| Check | Result |
| --- | ---: |
| Production recipes | 365 |
| Recipes without ingredient sections | 0 |
| Recipes without instruction sections | 0 |
| Ingredient sections with no nonblank items | 0 |
| Instruction sections with no nonblank steps | 0 |
| Duplicate ingredient positions within a section | 0 |
| Duplicate instruction positions within a section | 0 |
| Null source IDs | 0 |
| Blank yield labels | 0 |

This confirms that every production recipe has at least one populated ingredient section and instruction section, with no empty sections or duplicate item/step ordering positions detected by these checks. It does **not** establish that the production ingredient text, section titles, or instruction wording matches the current source JSON; the exact-ID full-content comparison remains outstanding. No data was changed.

The repository sync-plan test currently exercises field-level ingredient and instruction differences, section ordering, exact-ID matching, duplicate IDs, and safety exclusions. It does not replace running the plan against the complete production dataset.


## Full production sync-plan run — additional content-drift evidence (2026-12-28)

The user successfully ran `npm run cookbook:sync-plan -- --json` from `~/Projects/recipe-cms` against the production read-only database configuration. The supplied output confirms the safety block: `writesPerformed: false`, `automaticApply: false`, exact `githubId` matching, and manual review required for unlinked rows and identity conflicts. The output reports empty arrays for `missingDatabase`, `unmatchedDatabase`, `unlinkedDatabase`, `unlinkedSlugCandidates`, `ambiguousUnlinkedDatabase`, and `identityConflicts`.

The supplied output excerpt begins partway through a record, so the Churros record's database ID, source ID, and path are not visible in the captured text. Its visible differences are nevertheless significant and must not be auto-applied:

- Production currently describes and implements an egg-enriched choux-style dough with milk, butter, oil, sugar, eggs, vanilla and optional orange zest; the current source describes traditional flour-and-water dough with salt only.
- Production ingredient groups include a richer cinnamon-sugar coating and the same chocolate sauce; the source has a simpler sugar coating and the same chocolate sauce.
- Production instructions include stovetop dough drying, egg incorporation, and restaurant-style finishing; the source method is a simple flour-and-water dough, piping, frying, coating and serving.
- Production chef tips reinforce the choux-style method; source tips explicitly state that traditional Spanish churros do not need eggs or milk.

This is a recipe-method identity divergence, not cosmetic wording drift. Preserve it as a high-priority editorial decision; do not synchronize either version over the other until the intended catalogue recipe is confirmed.

Other visible source-content differences in the supplied excerpt:

| Recipe | Visible production/source difference | Review disposition |
| --- | --- | --- |
| Tulumba (source ID 3001) | Description differs in framing and method detail; source explicitly describes semolina/starch variation and hot-pastry/cold-syrup contrast. | Editorial description review; no automatic overwrite. |
| İskender Kebab (source ID 3003) | Source clarifies this is a home-style adaptation and distinguishes it from the traditional vertical-spit Bursa method. | Prefer transparent adaptation framing after editorial review. |
| Adana-style Lamb Kebab (source ID 3004) | Source title and description clarify this is a home variation, not the protected Adana kebabı formula. | Important regional-authenticity clarification; review title/description together. |
| Pistachio Baklava (source ID 3005) | Source clarifies ready-made filo is a home shortcut and rosewater is optional, not required for Antep Baklava. Ingredient and instruction differences are limited to those clarifications. | Preserve optionality and home-adaptation context; no quantity change shown. |
| Künefe (source ID 3006) | Source distinguishes traditional fresh unsalted Antakya künefe cheese from low-moisture mozzarella as a substitute, and marks rosewater optional. | Ingredient choice and optionality clarification; review before sync. |
| Malaysian Hokkien Mee (source ID 1402) | Source clarifies KL-inspired home-style preparation, describes the lighter variation, and marks squid optional. | Editorial accuracy review; do not overwrite blindly. |
| Vietnamese Fresh Spring Rolls (source ID 1403) | Source adds a raw-sprout food-safety warning and vulnerable-diner advice that are absent from production instructions. | Safety-relevant source improvement; review for a narrowly scoped production update if/when a separately approved sync is prepared. |

Visible yield differences that are primarily representation rather than a proven quantity change:

- Hünkar Beğendi (source ID 3002): production has `yieldLabel: "4 servings"` and null numeric servings; source has numeric servings 4 and no yield label.
- İskender Kebab (source ID 3003): same 4-serving representation difference.
- Künefe (source ID 3006): production has `yieldLabel: "6 servings"` and null numeric servings; source has numeric servings 6 and no yield label.
- Baked Macaroni and Cheese (source ID 1401): production label `"4–6"`; source label `"4–6 servings"`.
- Malaysian Hokkien Mee (source ID 1402): production has `"2 servings"` as a label and null numeric servings; source has numeric servings 2.
- Vietnamese Fresh Spring Rolls (source ID 1403): production has numeric servings 8; source has descriptive yield `"8 rolls"`. Preserve the unit “rolls”; do not silently treat eight rolls as eight full meal servings.

The supplied excerpt also shows a final Tibetan Thenthuk record (source ID 208) with no differences.

This run provides direct evidence that the full sync-plan compares ingredients and instruction sections, not just metadata. It also exposes content changes that require recipe-level editorial judgement. It is not approval to import. No production rows, recipe assets, or source JSON files were changed by this run.


## Full recipe-JSON review — additional source-content batch (2026-12-28)

The following current-main JSON files were fetched and reviewed directly, including ingredient sections, quantities, instructions, yields, adaptation framing, and food-safety wording. This batch follows the full sync-plan differences supplied by the user. It is a focused review of the listed records, not a claim that every one of the 365 production JSON files has now been compared line-by-line.

| Source ID | Recipe | Review findings | Disposition |
| ---: | --- | --- | --- |
| 3001 | Tulumba | Ingredient groups include semolina and cornstarch; the method cooks the flour/semolina panade, incorporates eggs, pipes ridged pieces, fries in stages, and transfers hot pastry to chilled lemon syrup. The title/description accurately frame a home-style variant and explain the hot-pastry/cold-syrup contrast. | No source correction identified in this pass. |
| 3003 | İskender Kebab | The description explicitly distinguishes the home-style pan-seared meat method from the traditional Bursa vertical-spit preparation. Ingredient groups and steps align with the adaptation framing; the 4-serving label is explicit. | No source correction identified. Keep the adaptation distinction. |
| 3004 | Adana-Style Lamb Kebab (Home Variation) | The title and description avoid presenting the recipe as the protected Adana kebabı formula. The 700 g lamb plus 100 g tail fat is divided into four kebabs; the method includes chilling, shaping, charcoal grilling and a stated internal-temperature check. | No source correction identified. Preserve the home-variation wording and the 4-kebab yield. |
| 3006 | Künefe | Ingredients identify fresh unsalted Antakya cheese as traditional and low-moisture mozzarella as a substitute; rosewater is explicitly optional. Instructions consistently treat rosewater as optional and the yield is 6 servings. | No source correction identified. Preserve ingredient distinction and optionality. |
| 1402 | Malaysian Hokkien Mee (KL-Inspired) | The description distinguishes a lighter home variation from KL-style characteristics and says squid is optional. The ingredient list and method both mark squid optional; pork, prawns, vegetables and sauce are used consistently. Pork and seafood cooking steps include temperature guidance. | No source correction identified. Keep the KL-inspired/lighter-variation framing. |
| 1403 | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | The ingredient list includes raw bean sprouts; the method adds a specific raw-sprout food-safety warning for higher-risk diners and offers omission or thorough-cooking alternatives. Cooked shrimp, chilled noodles, assembly and refrigeration guidance are consistent with the recipe. Yield is explicitly 8 rolls, not 8 meal servings. | No source correction identified. Preserve the safety warning and descriptive roll yield. |

### Outstanding method-identity decision: Churros

The production/source comparison shows two materially different dough formulas: the production record is an enriched egg-and-milk choux-style preparation, while the current source JSON describes a traditional flour-and-water preparation. These are distinct recipe methods, not formatting variants. The current source record is internally consistent with its own traditional-style description and method. Do not rewrite it to match production or overwrite production automatically. Keep this as an explicit editorial/catalogue identity decision for the release review.

### Review boundary

This batch made no source JSON edits, production database writes, image changes, or deletions. The sync-plan remains read-only and production import remains disabled. The additional records above passed this focused internal-consistency review; the remaining work is to finish the complete per-record source/production difference inventory and classify each difference before any approved data synchronization.


## Full recipe-JSON review — Turkish catalogue and Churros (2026-12-28)

Additional source files were opened directly from the current GitHub main branch and checked through their ingredient groups, quantities, method steps, yields, and index references.

| Source ID | Recipe | Review findings | Disposition |
| ---: | --- | --- | --- |
| 2001 | Churros | The source JSON is internally coherent as a traditional flour-and-water recipe: 250 ml water, 250 g flour and salt; no egg or milk; star-nozzle shaping; controlled frying; sugar coating; chocolate sauce. Its yield explicitly says 20–24 medium churros (about 5–6 servings), and serving suggestions state 3–4 churros per person. | Keep the current source version. The production choux-style recipe is a distinct method variant; do not overwrite either version without an explicit catalogue decision. |
| 3002 | Hünkar Beğendi | Source yield is 4 servings. The lamb stew and smoky eggplant purée have separate ingredient groups and method sections; the method uses the listed stock, cheese, milk and butter. | No source correction identified. The production/source yield difference is representation-only (label versus numeric servings), not a different quantity. |
| 3005 | Pistachio Baklava | The source explicitly frames this as a home-style filo shortcut rather than traditional Gaziantep Antep Baklava. The ingredient and instruction wording consistently marks rosewater optional and says it is not required for Antep Baklava. Yield is about 24 pieces. | No source correction identified. Preserve the home-style and optional-rosewater distinctions. |

The Turkish index record for IDs 3001–3006 was also checked against the corresponding source files fetched in this review. Titles, cuisine assignment, source paths, descriptions, timing labels, and yield labels are aligned for the reviewed records.

No source JSON or index edits were needed in this batch. No production rows, images, or other assets were changed.


## Full recipe-JSON review — American and Tibetan records (2026-12-28)

The two additional records visible in the supplied sync-plan excerpt were fetched from their exact source paths and reviewed in full.

| Source ID | Recipe | Review findings | Disposition |
| ---: | --- | --- | --- |
| 1401 | Baked Macaroni and Cheese | The 400 g pasta, cheese sauce and panko topping quantities align with the five method sections. The method undercooks pasta before baking, removes the sauce from heat before adding cheese, and rests the baked dish before serving. Source yield is explicitly 4–6 servings. | No source correction identified. Production's abbreviated label `4–6` is a representation-only difference. |
| 208 | Chicken Thenthuk (Tibetan Hand-Pulled Noodle Soup) | The source clearly identifies chicken as a lighter home-style variation and notes traditional mutton/yak versions. Dough is rested before hand-pulling directly into simmering broth; chicken is cooked to 74°C (165°F), then noodles cook until no longer floury. Source yield is 4–6 servings. | No source correction identified in this pass. Preserve the chicken-variation framing and hand-pulled method. |

No source JSON, production data, images, or other assets were changed in this batch.


## Complete changed-record inventory from the supplied sync-plan output (2026-12-28)

A fresh line-by-line inventory of the user's complete 42,629-byte pasted sync-plan output identified 11 records in its `changes` array: 10 records with one or more differences and one unchanged record (Chicken Thenthuk, source ID 208). The excerpt starts inside the first record, so Churros' production database ID was not visible in the pasted copy; a separate read-only production lookup later confirmed database row 776, source ID 2001, and exact source path `content/cookbook/data/spanish/churros.json`. The remaining ten records and their IDs are visible in full.

| Source ID | Recipe | Fields reported as different |
| ---: | --- | --- |
| 2001 | Churros | description, ingredients, instructions, chefTips |
| 3001 | Tulumba | description |
| 3002 | Hünkar Beğendi | servings, yieldLabel |
| 3003 | İskender Kebab | description, servings, yieldLabel |
| 3004 | Adana-Style Lamb Kebab (Home Variation) | title, description |
| 3005 | Pistachio Baklava | description, ingredients, instructions |
| 3006 | Künefe | description, ingredients, instructions, servings, yieldLabel |
| 1401 | Baked Macaroni and Cheese | yieldLabel |
| 1402 | Malaysian Hokkien Mee (KL-Inspired) | title, description, servings, yieldLabel |
| 1403 | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | instructions, servings, yieldLabel |
| 208 | Chicken Thenthuk (Tibetan Hand-Pulled Noodle Soup) | none |

The 10 changed records account for 28 field-level differences in the pasted output (including Churros' four fields); the unchanged Thenthuk record is included in the plan's record list but has an empty `changes` array. The supplied output also confirms zero missing database rows, unmatched database rows, unlinked database rows, slug candidates, ambiguous unlinked rows, and identity conflicts. The plan's safety block confirms no writes and no automatic apply.

### Churros identity clarification

The source-side identity is confirmed: source ID 2001, Spanish cuisine index, `data/spanish/churros.json`. The production row was independently resolved by a read-only query: database ID 776, source ID 2001, title `Churros`. The method divergence remains unresolved and is not eligible for automatic synchronization.

### Completion boundary

This establishes the complete difference inventory represented in the supplied sync-plan output; it does not establish that the production data should be overwritten. Source files have been opened and internally reviewed for the listed records. Recipe content changes, especially the Churros method divergence and the Vietnamese sprout safety addition, remain subject to a deliberate data-release decision. No production writes were performed.


## Editorial classification of the 28 reported field differences (2026-12-28)

The field inventory is classified below to separate genuine recipe-content decisions from schema/display representation differences.

| Classification | Fields | Treatment |
| --- | ---: | --- |
| Recipe-content differences | 17 | Review source wording/content as the editorial reference; do not blindly overwrite production. Includes the four-field Churros method divergence, adaptation/authenticity framing, optionality clarifications and the Vietnamese sprout-safety instruction. |
| Yield/servings representation differences | 11 | Preserve descriptive units and distinguish numeric servings from yield labels. Four records (Hünkar Beğendi, İskender Kebab, Künefe, Malaysian Hokkien Mee) move the same numeric count between `servings` and `yieldLabel`; Baked Macaroni and Cheese only adds the word “servings”; Vietnamese Fresh Spring Rolls must preserve “8 rolls” rather than reinterpret it as eight meal servings. |
| **Total** | **28** | 17 recipe-content fields plus 11 yield/servings fields. |

### Record-level disposition

- **Hold for explicit editorial decision:** Churros (2001). The production and source records describe different dough methods. Neither should be overwritten based only on sync-plan precedence.
- **Source clarification suitable for a reviewed future update:** Tulumba (3001), İskender Kebab (3003), Adana-style Lamb Kebab (3004), Pistachio Baklava (3005), Künefe (3006), and Malaysian Hokkien Mee (1402). These clarify home adaptations, regional identity, ingredient substitutions or optionality; preserve exact ingredient quantities and method details during any future sync.
- **Safety wording to preserve in any future update:** Vietnamese Fresh Spring Rolls (1403), whose source adds raw-sprout handling advice for higher-risk diners. Preserve the explicit descriptive yield “8 rolls.”
- **Representation-only normalization:** Hünkar Beğendi (3002), Baked Macaroni and Cheese (1401), plus the representation component of İskender Kebab (3003), Künefe (3006), and Malaysian Hokkien Mee (1402). Do not convert pieces, rolls, or other item yields into meal servings.

### Current-snapshot comparison status

The supplied production sync-plan is a full-dataset, exact-`githubId` comparison for the 365-recipe production catalogue. Its identity exception arrays are empty; the reported diff inventory contains 10 changed records (28 fields) and one no-difference record (Thenthuk, source ID 208). All other records have no field differences reported by this plan. The 10 changed source JSON records have been fetched and reviewed internally. This closes the current source-to-production difference inventory; it does not approve a production sync or remove the Churros editorial hold.

No source data or production rows were changed during this comparison. Production importer remains disabled. The next release decision is whether to authorize a narrowly scoped update for the accepted source clarifications and safety wording, while excluding Churros pending a decision and preserving the yield semantics above.


## Sync-plan implementation and test review (2026-12-28)

The implementation at `scripts/plan-cookbook-content-sync.mjs` was opened and reviewed on current `main`, together with `lib/cookbook-content-sync-plan.mjs` and `scripts/test-cookbook-content-sync-plan.mjs`.

- The script loads the master cookbook index, every cuisine index, and each recipe JSON referenced by those indexes; it does not select a subset of cuisines or recipes for the normal full run.
- The production query is a `SELECT` of recipe rows plus ordered ingredient sections/items and instruction sections/steps. It starts a PostgreSQL `BEGIN READ ONLY` transaction, commits the read-only transaction, and has rollback handling on error.
- Matching uses exact `githubId`; title/slug are not used to choose a source record. Slug is only inspected afterward to report manual-review candidates or identity conflicts.
- The comparison covers title, description, category, ingredients, instructions, serving suggestions, chef tips, numeric servings and yield labels. It deliberately excludes image/imagePath, prep/cook time, time-estimation provenance, difficulty, combined time, featured/favorite flags and slug; the separate index and image audits cover relevant source-index fields.
- The library declares `mode: read-only-dry-run`, `writesPerformed: false` and `automaticApply: false`; it exposes no apply operation.
- The focused test covers exact-ID matching, differences in ingredient and instruction sections, serving-yield conversion, unchanged records, missing/unlinked rows, duplicate IDs, slug candidates, identity conflicts and excluded image/featured fields.

This implementation review supports the safety and scope statements for the full comparison. It does not replace CI execution; the current code commit's latest successful quality workflow is recorded earlier in the project status, while the commits in this audit section are documentation-only and the workflow ignores Markdown-only changes.


### Churros production row identity resolved (read-only)

A separate SELECT-only query against the production `main` branch returned exactly one row for `githubId = 2001`: database ID `776`, `githubId` `2001`, title `Churros`. This resolves the missing identifier from the truncated terminal excerpt without relying on slug or title matching. No data was changed.


## Proposed narrowly scoped production content-sync allowlist (not applied)

For a future explicitly approved production operation, the candidate allowlist below excludes the unresolved Churros record entirely. It is a review proposal, not an authorization or an executable import command.

| Production row | Source ID | Candidate fields | Rationale |
| ---: | ---: | --- | --- |
| 797 | 3001 | description | Clarify the semolina/starch home-style variant and cold-syrup method. |
| 794 | 3002 | servings, yieldLabel | Normalize the existing 4-serving meaning into numeric `servings: 4`, with no descriptive label. |
| 795 | 3003 | description, servings, yieldLabel | Preserve the home-style pan-seared adaptation distinction; normalize the existing 4-serving meaning. |
| 792 | 3004 | title, description | Clearly identify the home variation and avoid presenting it as the protected Adana kebabı formula. |
| 793 | 3005 | description, ingredients, instructions | Retain store-bought filo as a home shortcut and rosewater as optional; no quantity change. |
| 796 | 3006 | description, ingredients, instructions, servings, yieldLabel | Preserve traditional cheese versus mozzarella substitute and optional rosewater; normalize 6 servings. |
| 434 | 1401 | yieldLabel | Expand `4–6` to `4–6 servings` without changing quantity. |
| 740 | 1402 | title, description, servings, yieldLabel | Preserve KL-inspired lighter-variation framing and optional squid; normalize 2 servings. |
| 798 | 1403 | instructions, servings, yieldLabel | Add raw-sprout safety advice and preserve “8 rolls” rather than “8 servings.” |

This proposal covers 24 of the 28 reported fields across 9 production rows. The four excluded fields are all Churros (row 776 / source ID 2001): description, ingredients, instructions and chefTips. Do not synchronize those fields until the recipe-method identity is explicitly decided. The unchanged Thenthuk row (source ID 208) requires no action.

Any implementation must update only the listed fields, retain production-owned image paths and other excluded fields, and be tested against a fresh read-only plan before and after the write. It must not use the general importer as a blanket overwrite. The exact SQL/data operation, target production branch and expected before/after values must be presented for explicit approval before any production write. No part of this proposal has been applied.

## Churros identity decision — exact row and source verified (2026-12-28)

A follow-up SELECT-only production query and direct GitHub source fetch resolved the previously obscured identity:

- Production row: `Recipe.id = 776`, `githubId = 2001`, title `Churros`.
- Canonical source: `content/cookbook/data/spanish/churros.json`, source ID 2001.
- Both records use the same image path and descriptive yield: `20–24 medium churros (about 5–6 servings)`.
- The production recipe is a richer, egg-enriched choux-style dough (water, milk, butter, oil, sugar, salt, flour and about two eggs), dried on the stove and finished with a large closed-star nozzle. The source recipe is the traditional flour-and-water dough (water, flour and salt), mixed with boiling water and rested before piping.
- Both versions include the same dark-chocolate dipping sauce concept and use controlled hot-oil frying. The source's simple dough is not an incomplete or internally contradictory record; the production method is also internally coherent as a restaurant-style variation.

**Disposition:** keep both records unchanged for now. The source should remain explicitly traditional; the production record should not be overwritten by a blind sync. The safest eventual catalogue treatment is to distinguish the variants with explicit titles (for example, “Traditional Spanish Churros” for the source and “Restaurant-Style Churros (Egg-Enriched)” for the production variant) and decide whether they should be separate catalogue entries before any production write. Because that could affect public title, slug, canonical URL, and source identity, it is not safe to implement as an unattended metadata edit. The sync allowlist continues to exclude Churros.

The follow-up query was SELECT-only. No production rows or source JSON were changed.


## Fresh production target re-verification (2026-12-28)

A second read-only query was run against the Neon production branch `main` after the allowlist proposal was documented. It selected the ten proposed/held recipe rows by their database primary keys and returned each row's `id`, `githubId`, title, description, servings, yield label, serving suggestions, chef tips, category, ingredient sections/items and instruction sections/steps. The query returned exactly 10 rows and was not truncated.

| Production row | Source ID | Current production title | Current yield representation | Disposition |
| ---: | ---: | --- | --- | --- |
| 797 | 3001 | Tulumba | descriptive pastry count | Allowlist candidate; description only |
| 794 | 3002 | Hünkar Beğendi | `4 servings` label; numeric servings null | Allowlist candidate; normalize to numeric 4 |
| 795 | 3003 | İskender Kebab | `4 servings` label; numeric servings null | Allowlist candidate; description plus numeric 4 |
| 792 | 3004 | Adana Kebab | `4 kebabs (4 servings)` label; numeric servings null | Allowlist candidate; title and description only; preserve the item yield |
| 793 | 3005 | Pistachio Baklava | `About 24 pieces` | Allowlist candidate; description, ingredients and instructions |
| 796 | 3006 | Künefe | `6 servings` label; numeric servings null | Allowlist candidate; description, ingredients, instructions and numeric 6 |
| 434 | 1401 | Baked Macaroni and Cheese | `4–6` | Allowlist candidate; expand label to `4–6 servings` |
| 740 | 1402 | Malaysian Hokkien Mee (KL-Style) | `2 servings` label; numeric servings null | Allowlist candidate; title, description and numeric 2 |
| 798 | 1403 | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | numeric servings 8; no yield label | Allowlist candidate; add the source's raw-sprout safety wording and convert to descriptive `8 rolls` |
| 776 | 2001 | Churros | `20–24 medium churros (about 5–6 servings)` | Explicitly excluded; preserve the production choux-style variant |

All ten returned rows still carry the expected exact `githubId` values. The fresh query therefore confirms the target row identities and that the reviewed yield representation differences remain present. It also reconfirms that the Churros production record is the egg-enriched method and must not be treated as a normal content overwrite.

This query is a current-state re-verification, not a write preview with optimistic-lock values. Before any future apply operation, a purpose-built guarded transaction must re-read every candidate row and compare all fields it intends to change against the approved baseline; it must abort the entire transaction if any target identity or precondition differs. It must update only the approved fields, leave image paths, slugs, timing, difficulty, featured/favorite flags, serving suggestions and chef tips untouched unless explicitly listed, and verify the post-write values in the same transaction. The general cookbook importer is not suitable for this targeted update.

No production data was changed by this query. No importer was run, no source file or image was modified, and no deployment was triggered.


## Guarded content-sync runner implementation

A separate runner now exists at `scripts/apply-approved-recipe-content-sync.mjs`. It is deliberately not connected to the general cookbook importer and does not contain a hard-coded production update list.

The runner accepts a versioned JSON manifest. Each entry must specify:
- the exact production `databaseId` and source `sourceId`;
- an `expectedBefore` object containing the exact current values to compare;
- a `desired` object with the same field set, limited to title, description, servings, yield label, serving suggestions, chef tips, ingredient sections and instruction sections.

The manifest must explicitly identify approval status, approver and reason. Entries must have unique database/source IDs and be ordered by database ID. Slugs, image URLs/paths, prep/cook times, time-estimation flags, difficulty, category, featured/favorite flags and unrelated metadata are not in the write allowlist.

Execution safeguards:
1. Without `--apply`, the command validates the manifest only and does not connect to the database.
2. Write mode additionally requires `RECIPE_CONTENT_SYNC_APPROVED=true`.
3. It opens one database transaction and locks each recipe and its existing ingredient/instruction section and item rows in deterministic order.
4. It verifies every source ID and every approved before-state before applying any update.
5. It applies the full batch in that same transaction and re-reads every target to verify all desired values.
6. Any identity mismatch, before-state drift, SQL error or post-write mismatch aborts and rolls back the entire transaction.

The manifest validator has a dedicated test command, `npm run test:approved-recipe-content-sync`, now included in the GitHub quality workflow.

**Important status:** no approved manifest has been created, no production write command has been run, and this runner has not been executed against production. The nine-record candidate list remains an editorial proposal, not an approved manifest. The runner's presence does not change the production data-write gate.

## Fresh exact-field production drift recheck — nine Indian records (2026-12-28)

A new read-only comparison was run against the current GitHub source files and Neon production rows for the nine Indian records previously reviewed. Source JSON was fetched from the 15-cuisine index paths; production metadata, serving fields, chef tips, ordered ingredient sections/items and ordered instruction sections/steps were selected by exact `githubId`. All nine source records matched exactly one production row. Object-key ordering was normalized before comparison, so JSON property order alone is not reported as drift.

| Source ID | DB row | Exact fields differing | Current interpretation |
| ---: | ---: | --- | --- |
| 435 Peda | 675 | ingredients | Source removes a duplicate 1 tbsp warm-milk ingredient already accounted for in the saffron-infused milk line; production retains the duplicate. |
| 443 Kalakand | 647 | ingredients, instructions, servings, yieldLabel | Source makes edible silver leaf optional and conditional. Source yield is 15 pieces; production stores numeric servings 15, losing the piece unit. Preserve the unit rather than assuming these are 15 full servings. |
| 446 Suji Halwa | 699 | title, ingredients | Source spelling is “Suji Halwa” (production “Suji Halawa”); source also marks saffron optional. The source “4 servings” and production numeric 4 normalize to the same serving count. |
| 456 Mint Chutney | 659 | instructions | Source consolidates duplicate freezing advice; production retains repeated instructions. |
| 501 Idli | 641 | instructions, chefTips | Source now includes refrigerated/short-room-temperature soak guidance, potable-water wording and a clearer salt/fermentation sequence. Production retains older soak and salt instructions. |
| 518 Plain Rice | 676 | chefTips | Source tightens cooked-rice handling to rapid cooling, refrigeration within one hour at 4°C or below, use within 24 hours and one reheating; production retains generic two-hour wording. |
| 519 Yellow Gravy | 713 | description | Source removes the overly narrow “North Indian-style” label and describes the gravy as Indian/kadhi-inspired. |
| 524 Mushroom Masala with Matar | 696 | description, instructions, servings, yieldLabel | Source clarifies a contemporary Indian restaurant-style variant and increases the mushroom cook window from 2–3 to 4–5 minutes with a tenderness cue. Source yield is 3–4 servings; production stores numeric 6, so the yield requires editorial review rather than automatic replacement. |
| 527 Kadai Mushroom | 645 | description, ingredients, instructions | This is a material method divergence: current source uses freshly roasted kadai masala and separately sautéed mushrooms; production retains the earlier blended onion-tomato paste method. Keep on manual editorial review; do not blind-sync. |

**Fresh subset result:** 9/9 exact-ID matches; all 9 rows have differences; 19 field-level differences (description 3, title 1, ingredients 4, instructions 5, chefTips 2, servings 2, yieldLabel 2). Serving-suggestion objects and category values match after stable JSON comparison. This is still a nine-record subset, not a regenerated full 365-row sync plan. The earlier 10-record/28-field full-plan snapshot remains stale.

### Identity, method and asset checks

- All nine source IDs were matched exactly once; the SELECT result contained exactly nine production rows and was not truncated.
- No source recipe JSON, index, image path or image asset was changed during this comparison.
- Kadai Mushroom's method difference is substantial enough to require an explicit editorial decision before any production sync.
- Kalakand and Mushroom Masala with Matar require yield-unit/range review; do not silently convert pieces or ranges into numeric serving counts.
- The comparison did not find serving-suggestion or category drift for these nine records.

### Disposition and safety

This was a SELECT-only comparison against production main. No production row, ingredient, instruction, category, image reference or migration record was modified. No importer was run. The prior 9-record proposed allowlist must not be reused; the current exact difference set is 19 fields and includes yield changes. The guarded sync runner still requires a newly reviewed exact before/after manifest and explicit approval of the exact production operation. Churros remains separately excluded pending its method-identity decision.

## Kadai Mushroom editorial hold — method comparison (2026-12-28)

A focused read-only review compared source ID `527` with production Recipe row `645`. The source recipe uses freshly roasted kadai masala, sautés mushrooms separately, then combines them with a more detailed onion-tomato base. The production recipe uses a blended onion-tomato-spice paste, cumin tempering, and cooks mushrooms directly in the curry. Both methods are internally coherent, but they are materially different approaches rather than a simple wording or duplicate-step correction.

**Disposition:** retain both records unchanged pending an explicit editorial choice. Do not use the guarded sync manifest to overwrite production ingredients or instructions for this record without a separately reviewed variant decision. No source file or production row was changed during this focused comparison; the query was read-only.

## Production identity inventory recheck (2026-12-28)

A fresh read-only aggregate SELECT against production main confirms 365 recipe rows, 365 non-null githubId values and 365 distinct githubId values. There are zero null source IDs, zero duplicate source IDs, zero blank titles and zero blank image references. A separate duplicate-group SELECT returned no rows. This confirms production catalogue cardinality and source-ID uniqueness remain intact after the editorial work; it does not imply that all recipe text fields match current GitHub source. No writes were performed.


## Plain Rice cooked-rice safety wording review — source ID 518 (2026-12-28)

A focused read-only comparison was completed for source record 518 and production Recipe row 676, matched by both database primary key and exact `githubId`. The production row contains the expected seven ingredient/method sections and the same ingredient quantities and cooking method as the current GitHub source. The only field-level difference in this comparison is `chefTips`.

The current GitHub source advises rapidly cooling leftover rice in a shallow container, refrigerating within 1 hour at 4°C or below, using within 24 hours, reheating only once until steaming hot throughout, and not leaving cooked rice at room temperature. Production currently says to cool quickly in a shallow container, refrigerate within 2 hours, reheat until steaming hot throughout, and avoid leaving it at room temperature for an extended period. The source therefore provides more specific and stricter storage guidance.

**Disposition:** retain the source wording as the reviewed editorial reference, but do not change production automatically. This is food-safety advice and any production update must be included in a newly generated, exact-before-state guarded manifest and separately approved. No source or production content was modified; the production query was SELECT-only.

## Editorial dispositions — Kadai Mushroom and Churros (2026-12-29)

The prior editorial holds are resolved at the **source-catalogue editorial level**. These decisions identify the canonical GitHub recipe; they do not authorize a production database write.

### Kadai Mushroom — source ID 527

**Decision: retain the current GitHub source recipe as the canonical version; do not create a second catalogue recipe or alter its title.** The source's fresh-roasted kadai masala, separately browned mushrooms, onion-tomato base and staged capsicum finish are supported by multiple independent recipe references. Dassana Amit's Kadai Mushroom method explicitly roasts and grinds whole spices, sautés mushrooms separately, cooks the onion-tomato masala and returns the mushrooms near the end ([Veg Recipes of India, updated 2025-07-03](https://www.vegrecipesofindia.com/kadai-mushroom-recipe/)). Chef Nilesh Limaye's published version follows the same staged method ([Kalnirnay, 2022-10-01](https://www.kalnirnay.com/blog/october-2022/the-most-incredible-recipe-about-kadai-mushroom-youll-ever-read/)). The production row's blended-paste/cumin-tempering method is a distinct preparation, but it is not the version selected for source ID 527. Preserve the existing GitHub JSON and image unchanged.

### Churros — source ID 2001

**Decision: retain the current GitHub recipe as the canonical traditional Spanish-style version; do not create a second catalogue recipe or change its title.** Its flour-water-salt dough, boiling-water method, ridged extrusion and frying are consistent with Spanish churro references. The Spanish Food and Nutrition Foundation describes boiling water with salt (and a little oil), adding flour, forming a thick dough, extruding through a star-shaped churro maker and frying ([FEN, *Churros*, PDF](https://fen.org.es/MercadoAlimentosFEN/pdfs/churros.pdf)). The Guardian's technique review likewise describes the simplest churros as flour and water ([The Guardian, 2021-06-30](https://www.theguardian.com/food/2021/jun/30/how-to-make-churros-recipe)); Rick Bayless distinguishes traditional street-vendor dough from richer cream-puff/choux-style versions ([Rick Bayless, *Churros*](https://www.rickbayless.com/recipe/churros/)). The production row's egg-enriched dough is a separate adaptation and is not the canonical recipe selected for source ID 2001. Preserve the current GitHub JSON and image unchanged.

### Sync consequence

For any future production sync plan, the current source JSON remains authoritative for IDs 527 and 2001. Include their exact current source-to-production field differences in a newly generated dry-run plan and exact before/after manifest; never reuse the stale nine-record or earlier ten-record allowlists. No production write, importer run, image change or deployment is authorized or performed by these editorial dispositions.

## Live production identity recheck — 2026-12-29

A fresh read-only aggregate SELECT was executed against the Neon project's default `main` branch (`br-wispy-breeze-awbseixd`), database `neondb`, table `public."Recipe"`. Result: 365 recipe rows, 365 non-null `githubId` values, 365 distinct `githubId` values, zero null source IDs, zero blank titles and zero blank image references. This confirms the production identity inventory remains aligned in cardinality with the 365-file source catalogue. It is an aggregate identity check, not a rerun of the 615-field content comparison. No production data was modified.

## Reproduced full read-only sync plan — 2026-12-29

The user regenerated the complete plan locally with `npm run cookbook:sync-plan -- --json`, writing JSON to `/tmp/recipe-sync-plan.json`, then inspected its aggregate and changed-record summary. The reproduced result matches the documented full comparison exactly:

- 365 production rows; 365 source recipes; 365 exact-ID matches.
- 271 changed matched recipes; 94 unchanged.
- Zero source recipes missing from production; zero unmatched, unlinked or ambiguous database rows; zero identity conflicts.
- Field-difference counts: 82 instructions, 130 descriptions, 70 ingredients, 142 numeric servings, 148 yield labels, 22 chef tips, 8 serving suggestions and 13 titles (615 field differences total).
- The changed-record list contains the same 271 source IDs represented in the existing full audit; no new identity anomaly or aggregate drift was reported by the rerun.

This is a user-reported successful local execution of the read-only planner. The planner uses `BEGIN READ ONLY` and SELECT statements. It did not create a manifest or modify production. The result verifies that the previously documented comparison can be reproduced; it does not approve any of the 271 changes for production.

**Editorial hold reconciliation:** the earlier Kadai Mushroom and Churros hold language in the initial audit sections is superseded by the explicit source-catalogue decisions in “Editorial dispositions — Kadai Mushroom and Churros (2026-12-29)”. Their canonical GitHub source versions are selected; production synchronization remains separately gated.


## Review-ownership classification — local plan reproduction (2026-12-29)

The user ran the full read-only sync-plan command locally and summarized the `ownership` value on every changed field. This independently reproduces the full comparison and classifies all 615 differences:

| Ownership | Recipes with at least one such difference | Field differences | Fields |
|---|---:|---:|---|
| `source-content` | 201 | 295 | instructions 82, description 130, ingredients 70, title 13 |
| `yield-review` | 151 | 290 | numeric servings 142, yieldLabel 148 |
| `editorial-review` | 27 | 30 | chefTips 22, servingSuggestions 8 |

These recipe counts are intentionally non-additive: one recipe may have differences in more than one ownership class. The field-difference counts are additive and total 615. The three ownership classes account for every changed field; no unclassified ownership bucket appeared in the user's output.

This is a classification of the plan, not an approval of source values for production. The 295 source-content differences still require source-to-source editorial review before any database manifest is approved. The 290 yield differences require unit-aware review that preserves batch, piece, roll, loaf, and person-serving distinctions; no numerical servings should be inferred merely to normalize formatting. The 30 editorial differences require a separate review of practical serving suggestions and chef tips. Existing cuisine yield reviews and catalogue-wide completeness audits do not, by themselves, prove that every current production value is ready to replace.

No production writes, migrations, asset changes, or deployments were performed as part of this classification.


## Editorial-review reconciliation — 27 recipes / 30 fields (2026-12-29)

The user supplied the full output of the local read-only sync plan, including the exact current production values and GitHub source values for all records classified as `editorial-review`. The 27 recipes contain 22 chef-tip differences and 8 serving-suggestion differences. The following dispositions are editorial decisions for the canonical source-to-production review; they do not authorize a production write.

| Source ID | Recipe | Editorial disposition |
|---:|---|---|
| 118 | Mandi – Spiced Rice with Meat | Prefer the stricter charcoal warning: outdoor use only, away from buildings/openings; never burn charcoal indoors or in enclosed/partly enclosed spaces, even with ventilation. Indoor alternative: omit charcoal and use smoked paprika. |
| 210 | Spring Rolls | Prefer the source tip that store-bought wrappers give the thinnest, crispest skin; retain the existing no-overfilling and serving tips. Do not prescribe double-frying as a requirement. |
| 215 | Sweet and Sour Chicken | Retain the thigh, vegetable-texture and sauce-balance tips; remove the blanket double-frying tip. |
| 221 | Sichuan Sour-Spicy Potato Strips | Use Sichuan-specific serving suggestions (rice, tofu, mapo-style dishes and other Sichuan mains), not Indo-Chinese pairings. |
| 234 | Chinese Cucumber Salad | Keep the existing substantive tips and food-temperature/time guidance; the only difference is trailing whitespace. Normalize whitespace only. |
| 244 | Homemade Chinese Noodles with Stir-Fried Vegetables | Qualify the wok-hei claim: a home stove can give a lightly seared wok aroma but may not reproduce the intense wok hei of a powerful restaurant burner. |
| 427 | Chicken Shorba | Correct the two “sorba” misspellings to “shorba”; retain the other cooking tips. |
| 463 | Jodhpuri Mirchi Vada | Prefer the source wording that large mild thick-walled green chilies are suitable and Bhavnagri/banana peppers are practical substitutes; retain the remaining filling, batter and frying advice. |
| 464 | Coconut Chutney | Replace the universal regional-oil claim with the source's inclusive options: coconut, sesame/gingelly, groundnut or neutral vegetable oil, depending on household/regional preference. Retain prompt refrigeration guidance. |
| 465 | Poriyal | Prefer coconut or sesame/gingelly oil for traditional aroma while allowing neutral vegetable oil; do not claim one oil is universally authentic. |
| 473 | Aloo Dum | Retain the existing explicitly Bengali-style luchi/kachori/paratha pairing; the source's generic puri/paratha alternative is less regionally informative. Keep the rice pairing. |
| 493 | Pork Vindaloo | Prefer Goan toddy/palm vinegar for regional character; white wine vinegar is a practical substitute. Retain the remaining meat, oil-separation and make-ahead tips. |
| 498 | Kashmiri Rogan Josh (Pandit Style) | Retain the existing light-garnish/no-heavy-cream note as useful recipe-specific guidance; its omission from the source is not a reason to discard it. |
| 500 | Ragi Mudde | Prefer the Karnataka-specific saaru/bassaru accompaniment, with sambar or another spicy curry as an alternative; retain optional ghee. |
| 501 | Idli | Retain existing technique tips and add conservative fermented-batter handling: clean equipment and potable water, prompt refrigeration at 4°C or below when not cooking soon, and discard mouldy or spoiled-smelling batter. Do not publish an unsupported fixed 5–7-day shelf life. |
| 503 | Goan Sannas | Prefer Goan parboiled red ukda rice wording and the broader Goan curry pairings (sorpotel, xacuti, chicken or seafood curry); retain the food-grade toddy/yeast safety note. |
| 505 | Masala Dosa | Retain the current technique tips and add conservative clean-water/equipment and prompt refrigerated-batter handling; do not publish an unsupported fixed 5–7-day shelf life. |
| 506 | Dosa | Same fermented-batter handling disposition as Idli and Masala Dosa; preserve the existing heat-control and tawa guidance. |
| 515 | Kashmiri Pulao | Clarify pineapple as an optional restaurant-style variation; keep pomegranate and apple raw for freshness and allow omission of pineapple for a restrained garnish. |
| 518 | Plain Rice | Prefer the stricter cooked-rice guidance: cool rapidly in a shallow container, refrigerate within 1 hour at 4°C or below, use within 24 hours, reheat only once until steaming hot, and do not leave at room temperature. |
| 520 | South Indian Coconut-Based Gravy | Keep coconut oil as the pronounced coastal-style aroma, while allowing gingelly or neutral oil in other regional variations. |
| 526 | Coconut-Based Gravy (Thengai Kuzhambu Style) | Replace the universal “most authentic” coconut-oil claim with coconut, sesame/gingelly or neutral oil according to regional style and preferred flavor. |
| 701 | Jhol Mo:Mo (Soup Mo:Mo) | Include the explicit reference of 10 regular-size momos per person; retain timur-chilli achar and fresh green chilli as optional heat accompaniments. The source batch reference is 40 momos / 4 servings. |
| 702 | Buff Steamed Mo:Mo | Include the explicit reference of 10 regular-size momos per person and approximately 30 g assembled weight; source batch reference is about 40 momos / 4 servings. Retain safe ground-buff cooking guidance. |
| 707 | Jeri | Prefer the connected, compact-coil piping guidance over a fixed flower-shaped pattern; retain fermentation, 165–170°C frying and brief syrup-soaking guidance. |
| 708 | Mustang Aloo (Thakali Ghee & Jimbu Potatoes) | Add the explicit side-dish yield reference: 800 g raw potatoes, about 4 portions at approximately 200 g raw potato per person. Use “timur” spelling. |
| 2001 | Churros | Retain the already-selected traditional Spanish flour-water-salt source recipe and its source-aligned tips; production's egg-enriched/choux-style tips are a different adaptation and are not canonical for this ID. Do not create a duplicate recipe. |

### Review safeguards and remaining work

The table resolves the editorial direction for all 30 classified field differences. Where existing production wording is more regionally specific or more useful (Aloo Dum and Rogan Josh), retain it rather than replacing it merely because the source omits it. Where the source makes a safety claim, use conservative wording and avoid unsupported storage-life guarantees. The idli/dosa batter notes above deliberately do not adopt a fixed 5–7-day shelf-life claim without a separately validated food-safety source.

This review does not itself alter the GitHub recipe JSON, production rows, recipe indexes or images. Before any content sync, regenerate the complete read-only plan, review all current before/after values and create a fresh exact guarded manifest. Production writes, migrations, imports, asset changes and deployments remain unperformed and separately gated.


## Production yield-field inventory — read-only check (2026-12-29)

A fresh SELECT-only aggregate against production `public."Recipe"` confirms the current representation split across all 365 rows:

- 69 rows have a numeric `servings` value and no `yieldLabel`.
- 296 rows have a descriptive `yieldLabel` and no numeric `servings` value.
- Zero rows populate both fields; zero rows leave both fields empty.

This is a production representation inventory, not the source-to-production yield reconciliation. The local sync plan separately classifies 151 recipes and 290 field differences for yield review (142 numeric `servings` differences and 148 `yieldLabel` differences, with overlap). The two datasets answer different questions and must not be conflated.

Yield review must preserve the distinction between person servings and physical batch output (for example, 20 dumplings, 12 rolls, 500 ml sauce, or 1 litre stock). A numeric servings field is appropriate only when the recipe supports a defensible number of people served; descriptive labels should retain counts, weights, volumes, and batch units. Where both a piece count and person-serving count are useful, express both explicitly in `yieldLabel` and do not turn pieces into numeric servings. No production values were modified.


## Yield review — complete 151-recipe export examined (2026-12-29)

The user supplied the full 151-recipe yield-review export from the local read-only plan. A dedicated record is now maintained at `docs/yield-review-ledger-2026-12-29.md`. Classification:

- 112 exact numeric equivalences (e.g. numeric 4 vs descriptive “4 servings”): representation-only, no recipe quantity change indicated.
- 8 serving-range differences: conservative nominal counts and ranges reviewed against source ingredient quantities where available.
- 3 numeric count disagreements: source counts of 6 (Chicken Kabsa), 3 (Kofta), and 4 (Buff Steamed Mo:Mo) preferred as conservative baselines over production values 8, 4, and 6 respectively.
- 19 source descriptive yields currently represented by production numeric values: includes flatbreads, pieces, ladoos, kulfi, rolls, pani puri batch/portion context, and a 3–4-person mushroom curry yield. These must not all be treated as people-served counts.
- 9 descriptive-label-only differences: key outcomes include generic 6–8 servings for Mandi; 5–6 for Pork Vindaloo; about 20–24 medium dosas; about 180 ml finished mayonnaise; four quesadilla servings; and four starter portions each for Tom Yum Gai and Tom Kha Gai. Italian Herb Seasoning yield remains held pending ingredient-yield verification; Baked Macaroni and Cheese simply gains the explicit “servings” unit.

The 112 exact-equivalence IDs and all individual disputed records are listed in the yield review ledger. The ledger is editorial guidance only. ID 524 (Mushroom Masala with Matar) and ID 921 (Italian Herb Seasoning) remain quantity-verification holds. Application rendering of simultaneous numeric `servings` and descriptive `yieldLabel` also needs checking before a final manifest is approved. No production rows, recipe JSON, indexes, images or deployment were changed.


### Recipe yield UI semantics verified (2026-12-29)

The current `app/recipes/[slug]/page.tsx` displays `yieldLabel` in preference to numeric `servings` and labels it “Yield”; the admin edit form stores both fields independently and describes `yieldLabel` as the field for item counts or batch yields that are not serving counts. Thus both fields can coexist for structured data, but the public page shows only the descriptive label when present. Mixed yields such as Pani Puri should retain numeric `servings=4` and use a complete display label such as “4 servings (about 20–24 puris)”. Item-only yields (flatbreads, pieces, ladoos, kulfi, rolls) should clear numeric servings and retain the item count in `yieldLabel`. This resolves the previous UI-semantics hold; quantity verification holds for IDs 524 and 921 remain.


### Final two yield-quantity checks closed (2026-12-29)

The source quantities for both previously held records have now been inspected:

- ID 524, Restaurant-Style Mushroom Masala with Matar: source batch contains 200 g mushrooms and ½ cup peas and declares 3–4 servings. Prefer the descriptive 3–4-serving yield; production's numeric 6 is unsupported by the source quantity.
- ID 921, Italian Herb Seasoning: source blend contains 10 g oregano, 8 g basil, 6 g thyme, 5 g marjoram, 4 g rosemary and 3 g sage (plus optional ingredients). Prefer about 1 cup over production's about ½ cup.

The two quantity-verification holds are closed. All 151 records in the supplied yield export now have an editorial disposition. This still does not approve a production write: the next synchronization proposal must be based on a newly generated full read-only plan and exact guarded manifest.


## Source-content overlap review — 20 recipes (2026-12-29)

The full editorial-review export also contained source-content differences for 20 of those 27 recipes: 35 fields (11 descriptions, 11 ingredient sections and 13 instruction sections). Their decisions are documented in `docs/source-content-overlap-review-2026-12-29.md`. Key decisions include preferring the traditional Spanish flour-water-salt Churros source over production's egg-enriched choux-style adaptation; preferring the 600 g chicken quantity for Sweet and Sour Chicken; correcting the Masala Dosa fenugreek quantity from 2 tsp to ½ tsp; and retaining conservative refrigerated soaking guidance for Idli/Dosa batters. The Buff Mo:Mo source's 40-piece batch and 30 g approximate piece reference are retained provisionally; no per-piece quantity adjustment was made.

This is only the source-content subset embedded in the editorial-review export. The complete plan summary reports 201 source-content recipes / 295 field differences (82 instructions, 130 descriptions, 70 ingredients, 13 titles). The other 181 source-content recipes still require their exact before/after records; this track is not complete. No recipe JSON or production data was changed.


## Current review-track reconciliation — 2026-12-29

**This addendum supersedes the earlier “remaining work” and “not complete” statements above.** Those paragraphs accurately record the state at their original dates but are historical snapshots, not current blockers.

- **Source content:** complete. All 201 affected recipes and all 295 field differences (82 instructions, 130 descriptions, 70 ingredient sections and 13 titles) have explicit dispositions in `docs/source-content-overlap-review-2026-12-29.md`; completion merged in PR #261.
- **Yield:** complete. All 151 affected recipes and all 290 numeric-serving/yield-label field differences have dispositions in `docs/yield-review-ledger-2026-12-29.md`. The two quantity-verification holds (IDs 524 and 921) are closed.
- **Editorial guidance:** complete. All 27 affected recipes and all 30 chef-tip/serving-suggestion field differences have explicit dispositions in this document.
- **Combined reconciliation:** all 615 differences across the 271 changed production recipes are classified and reviewed. The recipe counts overlap across the three ownership tracks and must not be summed.

These completions are editorial approvals of the preferred canonical values, not production-write approvals. Production remains unchanged. Any synchronization requires a fresh exact-ID read-only plan, complete before/after inspection, a new guarded manifest, and separate explicit approval for the exact production operation. No production SQL write, importer, migration, asset mutation or deployment is authorized by this addendum.
