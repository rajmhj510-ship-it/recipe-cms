# Recipe portion and yield guidelines

Status: editorial reference standard for the existing cookbook  
Applies to: recipe yield labels and serving guidance in `content/cookbook/data/<cuisine>/<recipe>.json`

**Kitchen-verification status:** The user confirmed on 2026-12-23 that all existing catalogue recipes are kitchen verified. This document defines consistent editorial portion/yield references for reviewing and presenting those recipes; it does not revoke that confirmation. Any later material formula change should be tracked separately from the original kitchen verification.

These values are practical editorial starting points, not legal, regulatory, or universally fixed serving sizes. Actual portions vary by meal composition, appetite, recipe style, trimming/cooking loss, and whether the dish is a main, side, snack, or accompaniment. Do not silently change a documented author/source yield merely to match a default.

## Core rules

1. Preserve a recipe's explicit, reasonable source yield.
2. Prefer countable batch yields for items such as momo, dumplings, breads, kebabs, ladoo, and pastries. Record both the batch count and the number per person where the recipe supports it.
3. Distinguish per-person portions from total batch output. A batch of 40 momo is not itself 40 servings.
4. Use ingredient quantities to estimate servings only when the dish category and portion basis are clear. Record the calculation in the description or serving suggestions.
5. Do not infer yields from incomplete ingredient lists, optional ingredients, garnish quantities, or unclear cooked/raw weights.
6. Treat portion weights as raw/uncooked ingredient weights unless explicitly labelled otherwise. Cooking changes weight.
7. If evidence is insufficient, retain the existing yield label or flag the yield for manual review; do not invent a precise serving count.
8. Keep `servings` in the importer-supported form: a positive integer, or a concise text label such as `"4 servings"` / `"30 pieces"`. The importer currently parses explicit integer serving labels; descriptive batch labels may be stored as yield labels. Verify importer behavior before changing the format.

## Reference portions

| Food / use | Reference amount per person | Basis |
|---|---:|---|
| Rice | 60–80 g | Dry/uncooked |
| Dal | 40–60 g | Dry/uncooked |
| Boneless meat | 150–200 g | Raw |
| Bone-in chicken | 250–300 g | Raw |
| Fish fillet | 150–180 g | Raw |
| Vegetables | 150–200 g | Side dish |
| Potatoes | 180–250 g | Side dish; use recipe-specific context |
| Pasta | 80–100 g | Dry/uncooked main |
| Soup | 250–350 ml | Served portion |
| Salad | 100–150 g | Side dish |
| Dessert | 100–150 g | Served portion |

### Nepali momo reference

For regular-size Nepali momo, use this project's standard:

- Approximately **30 g per assembled, uncooked momo** (wrapper plus filling).
- Approximately **8–10 g wrapper dough** and **20–22 g filling** per piece.
- **10 pieces per person** as the standard serving.
- Therefore, a batch of 30 regular momo is approximately 3 servings; 40 is approximately 4 servings.
- Treat these as portioning targets, not guarantees. Dough hydration, filling moisture, wrapper thickness, and shaping affect actual weights.
- State the piece count explicitly in the recipe yield and serving directions whenever the recipe is count-based.
- For jhol momo, count the dumplings separately from the broth; broth quantity must be sufficient for the stated bowls/servings.

### Mustang Aloo reference

For Mustang Aloo served as a side dish, use **200 g raw potatoes per person** as the working portion. The existing 800 g potato recipe therefore yields **4 side-dish servings** (800 g ÷ 200 g). This is not a standalone-main serving estimate; a larger main-course portion would yield fewer servings.

## Applying the standard

- Review current source records first; do not add recipes as part of yield standardization.
- Correct only yields that are missing or demonstrably inconsistent with ingredient quantities and dish role.
- Preserve explicit batch counts and source-backed author yields when reasonable.
- Where a recipe is missing yield information and the estimate is uncertain, add it to a manual review list rather than writing a guessed number.
- After source edits, run cookbook JSON validation, index audit, and editorial audit. Production database synchronization is a separate operation and must not be inferred from source-file commits.

## 2026-12-23 application note

A further manual pass applied the meat and fish references to main-course recipes where the listed serving range materially diluted the per-person quantity. The following current source yields were normalized: Fish Curry (600 g fish / 4), Hyderabadi Dum Biryani (1 kg bone-in chicken / 4), Reshmi Kabab (700 g boneless chicken / 4), Pork Vindaloo (1 kg boneless pork / 5–6), Seekh Kebab (1 kg minced meat / 6), and Tandoori Chicken (1.2 kg bone-in chicken / 4). These are editorial portion calculations based on raw ingredient weights; the edits are not represented as new weighed kitchen trials. Starter-size kebabs, mixed dishes with substantial egg/dal/vegetable components, and count-based snack yields were retained where a direct meat-per-person comparison would misrepresent the dish.

## Preparation and cooking time metadata

- Preserve the existing human-readable `time` label when the source recipe provides only a total duration.
- Populate numeric `prepTime` and `cookTime` only when the recipe source gives a defensible split or an editor has reviewed the individual steps and documented an estimate.
- When numeric values are editorial estimates rather than measured timings, set `timeIsEstimated` to true. Do not present estimated durations as verified structured recipe data.
- Do not divide a total duration into prep and cooking portions using a generic ratio. Resting, chilling, marinating, proofing, simmering, and unattended cooking make that approach unreliable.
- Until a recipe has a reviewed split, omit numeric timing metadata. The existing textual total-time label remains the reader-facing timing value; missing numeric fields are preferable to fabricated precision.
