# Yield reconciliation review ledger — 2026-12-29

## Scope and method

This ledger records the 151 recipe-level yield-review records exported from the user's complete read-only `/tmp/recipe-sync-plan.json`. It distinguishes actual recipe output from the number of people served. The plan reports 290 field differences: 142 numeric `servings` differences and 148 descriptive `yieldLabel` differences, with overlap.

The source JSON was checked against ingredient quantities for representative and disputed records. This is an editorial review record, not a production sync manifest. No production rows or recipe JSON files were changed.

## Classification

| Class | Recipes | Review outcome |
|---|---:|---|
| Exact serving equivalence | 112 | Source numeric count equals the production label (e.g. numeric 4 vs “4 servings”). No quantity correction is indicated. Prefer one canonical numeric serving value; remove a redundant duplicate label only in a separately approved sync. |
| Serving-range disagreement | 8 | Requires a range/conservative-count decision; see below. |
| Numeric count disagreement | 3 | Source and production disagree numerically; source quantities support the source count as the safer baseline. |
| Descriptive yield vs numeric people-served field | 19 | Source labels include physical batch counts, condiment portions and a recipe-serving range. Do not treat every numeric production value as people served. |
| Label-only differences | 9 | Retain the meaningful unit or serving context; see below. |

The 112 exact-equivalence source IDs are: 201, 202, 207, 212, 213, 215, 217, 218, 223, 228, 230, 233, 234, 236, 239, 245, 246, 247, 402, 418, 423, 428, 459, 460, 467, 468, 469, 478, 479, 480, 482, 487, 494, 497, 499, 502, 508, 510, 516, 520, 301, 302, 310, 312, 316, 317, 318, 319, 322, 323, 327, 328, 329, 331, 333, 334, 335, 338, 339, 340, 343, 345, 346, 351, 352, 353, 354, 355, 356, 358, 360, 362, 364, 366, 369, 370, 371, 372, 373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 393, 614, 618, 619, 801, 804, 806, 812, 813, 361, 901, 912, 914, 917, 918, 919, 920, 1001, 1002, 1004, 3002, 3003, 3006, 1402.

## Recipe-level dispositions

### Numeric serving disagreements

| ID | Recipe | Production → source | Disposition |
|---:|---|---:|---|
| 115 | Chicken Kabsa | 8 → 6 | Prefer 6 as the conservative count: one 1.5–2 kg chicken with 2 cups rice supports a substantial six-person meal. |
| 119 | Kofta | 4 → 3 | Prefer 3 as the conservative main-course count for 500 g minced meat; 4 may be possible with generous sides, but should not be represented as the guaranteed yield. |
| 702 | Buff Steamed Mo:Mo | 6 → 4 | Prefer 4. The 500 g buff filling and 2 cups flour align with the documented 40-momo / 4-person convention (about 10 per person), not six full servings. |

### Serving-range disagreements

| ID | Recipe | Production label → source count | Disposition |
|---:|---|---|---|
| 116 | Maklouba | “8 servings (chicken version)” → 8 | Keep 8; remove the chicken-only qualifier because the recipe permits lamb or chicken. |
| 214 | Chicken Fried Rice | “3–4 servings” → 3 | Keep 3 as the conservative base count; 3–4 is a plausible variable portion range, not a reason to raise the numeric baseline. |
| 420 | Seekh Kebab | “6–8 servings” → 6 | 1 kg minced meat can reasonably yield 6–8 portions. Retain the range as descriptive yield if the UI supports it; numeric baseline 6. |
| 422 | Reshmi Kabab | “4–5 servings” → 4 | Keep 4 as the conservative count for 700 g chicken; 5 depends on smaller starter portions. |
| 488 | Hyderabadi Dum Biryani | “4–5 servings” → 4 | Keep 4 as the conservative count for 1 kg chicken and 2 cups rice; 5 depends on portion size. |
| 492 | Tandoori Chicken | “3–4 servings” → 4 | Prefer 3–4 as descriptive yield for a 1.2 kg chicken cut into 8–10 pieces; four remains the nominal numeric count. |
| 320 | Meatballs with Tomato Sauce | “4–6 servings” → 4 | Keep 4 as the conservative count for 600 g ground meat; 6 would imply smaller portions and sides. |
| 814 | Gai Thod (Thai Fried Chicken) | “4–6 servings” → 4 | Keep 4 as the conservative count for 1 kg chicken; 4–6 is portion-size dependent. |

### Descriptive yields represented as numeric people served

| ID | Recipe | Source yield | Disposition |
|---:|---|---|---|
| 110 | Khubz (Arabic Flatbread) | 8 flatbreads | Clear numeric servings; retain “8 flatbreads”. |
| 430 | Pani Puri (Golgappa) | 4 servings (about 20–24 puris) | Retain 4 people served and preserve 20–24 puris as the batch count; the label should not be reduced to a bare count of servings. |
| 431 | Pani Puri Masala | About 10 servings of pani | Treat as a condiment batch, not ten full recipe servings. Prefer a descriptive label such as “about 1.5 L pani (about 10 portions)”. |
| 433 | Sandesh | 12 pieces | Clear numeric servings; retain “12 pieces”. |
| 436 | Motichoor Ladoo | 25 small ladoos | Clear numeric servings; retain “25 small ladoos”. |
| 438 | Kulfi | 8 kulfi | Retain “8 kulfi” as batch output, not numeric servings. |
| 439 | Badam Barfi | 20 pieces | Clear numeric servings; retain “20 pieces”. |
| 440 | Doodh Barfi | 20 pieces | Clear numeric servings; retain “20 pieces”. |
| 441 | Kaju Katli | 24 pieces | Clear numeric servings; retain “24 pieces”. |
| 442 | Classic Bengali Sandesh | 14 pieces | Clear numeric servings; retain “14 pieces”. |
| 443 | Kalakand | 15 pieces | Clear numeric servings; retain “15 pieces”. |
| 444 | Besan Barfi | 20 pieces | Clear numeric servings; retain “20 pieces”. |
| 445 | Kopra Paak | 20 pieces | Clear numeric servings; retain “20 pieces”. |
| 449 | Churma Ladoo | 15 ladoos | Clear numeric servings; retain “15 ladoos”. |
| 450 | Rava Coconut Laddu | 18 ladoos | Clear numeric servings; retain “18 ladoos”. |
| 451 | Mysore Pak | 16 pieces | Clear numeric servings; retain “16 pieces”. |
| 524 | Restaurant-Style Mushroom Masala with Matar | 3–4 servings | Replace numeric 6 with a descriptive 3–4-serving yield. The canonical source has 200 g mushrooms and ½ cup peas, supporting 3–4 portions rather than six. |
| 705 | Lal Mohan | 12 pieces | Clear numeric servings; retain “12 pieces”. |
| 1403 | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | 8 rolls | Clear numeric servings; retain “8 rolls”. The recipe uses eight wrappers and eight shrimp, so this is a direct batch count. |

### Descriptive-label differences

| ID | Recipe | Production → source | Disposition |
|---:|---|---|---|
| 118 | Mandi | “6–8 servings (chicken version)” → “6–8 servings” | Use the generic 6–8 serving label; recipe permits chicken or lamb. |
| 493 | Pork Vindaloo | 4–6 → 5–6 servings | Prefer 5–6 for the 1 kg pork batch. |
| 506 | Dosa | About 10–12 → about 20–24 medium dosas | Prefer 20–24; the batter contains four cups of rice/urad dal plus chana dal and poha, supporting the larger batch. |
| 392 | Mayonnaise | About 150 ml → about 180 ml | Prefer about 180 ml finished mayonnaise; 150 ml is the oil input, not the final emulsion volume. |
| 617 | Chicken Quesadillas | 2–4 servings (4 quesadillas) → 4 servings (4 quesadillas) | Prefer 4 servings; one large quesadilla per serving is explicit and the recipe contains four tortillas. |
| 805 | Tom Yum Gai | 4 servings → 4 starter portions | Preserve “4 starter portions”; distinguish starter portions from main-course servings. |
| 807 | Tom Kha Gai | 4 servings → 4 starter portions | Preserve “4 starter portions”; the recipe's 300 g chicken and 1 L combined stock/coconut milk make this serving context meaningful. |
| 921 | Italian Herb Seasoning | About ½ cup → about 1 cup | Prefer about 1 cup: the canonical source combines 10 g oregano, 8 g basil, 6 g thyme, 5 g marjoram, 4 g rosemary and 3 g sage, plus optional savory. |
| 1401 | Baked Macaroni and Cheese | 4–6 → 4–6 servings | Same quantity range; retain the source's explicit unit “servings”. |

## Exact-equivalence group: canonical handling

For the 112 IDs listed above, the exported plan shows the same numeric count on the source side and the production side's descriptive label (e.g. `4` and `4 servings`, or `2` and `2 servings`). Treat these as representation drift only. Do not rewrite ingredients, infer new serving counts, or change recipe batch size. In a future approved synchronization, use the structured numeric `servings` field and remove only a strictly redundant descriptive label.

## Outstanding verification before a final sync manifest

1. Verify source ingredient quantities for ID 524 and ID 921 before editing their canonical source files.
2. Confirm how the application renders simultaneous `servings` and `yieldLabel` values before choosing to store both (especially Pani Puri).
3. Regenerate the full read-only plan immediately before any proposed synchronization; the current 151-record export is tied to the snapshot from which it was generated.
4. Create and review an exact guarded before/after manifest. No production write, recipe JSON edit, import, migration, image change or deployment is authorized by this ledger.


## Application display behavior verified

The current recipe detail page computes the displayed yield as `recipe.yieldLabel || recipe.servings` and labels it “Yield” whenever a yield label exists. The admin editor has separate numeric `servings` and optional `yieldLabel` fields; its help text explicitly directs item counts and non-serving batch yields into `yieldLabel`. Therefore both fields can coexist for structured data, but the public recipe page displays the label in preference to the numeric count. For mixed cases (e.g. Pani Puri), keep `servings=4` for people served and use a complete `yieldLabel` such as “4 servings (about 20–24 puris)” so the displayed yield does not hide the person-serving context. For item-only yields, leave numeric `servings` empty and populate `yieldLabel`.
