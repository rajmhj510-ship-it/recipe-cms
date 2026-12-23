# Thai cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 14 individual recipe JSON files in `content/cookbook/data/thai/`.

## Review scope and limits

All 14 individual recipe records were read. The review checked ingredient-to-method alignment, quantity and yield coherence, optionality, method sequence, raw-protein doneness, storage wording, and obvious food-handling gaps. This is a text-based consistency pass, not a kitchen test or comprehensive regional-authenticity approval.

## Corrections committed

Two recipes received bean-sprout food-safety clarifications:

| Recipe | Correction |
| --- | --- |
| Pad Thai (ID 801) | Clarified that bean sprouts should be cooked thoroughly for diners at higher risk from foodborne illness rather than left crisp or lightly cooked. |
| Por Pia Tod (ID 808) | Moved bean sprouts into the hot filling cook and added a 1–2 minute stir-fry until cooked through before cooling and wrapping. |

FDA guidance explains that raw or lightly cooked sprouts may contain harmful bacteria and that people more vulnerable to foodborne illness should avoid them.

Source: U.S. Food and Drug Administration, “Selecting and Serving Produce Safely”: https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely

## Files reviewed

1. `chicken-satay-with-peanut-sauce.json` — ID 804.
2. `gaeng-garee.json` — ID 802, Thai Yellow Curry Paste.
3. `gai-pad-khing.json` — ID 813.
4. `gai-thod.json` — ID 814.
5. `khao-moo-daeng.json` — ID 815.
6. `khao-soi-kai.json` — ID 812.
7. `nam-prik-gaeng-kiew-wan.json` — ID 803, Green Curry Paste.
8. `pad-thai.json` — ID 801.
9. `por-pia-tod.json` — ID 808.
10. `red-curry-paste.json` — ID 816.
11. `sweet-eggplant-and-oyster-mushroom-stir-fry.json` — ID 806.
12. `tofu-larb.json` — ID 811.
13. `tom-kha-gai.json` — ID 807.
14. `tom-yam-kai.json` — ID 805.

## Follow-up and limits

- Recipe formulas were not cooked or sensory-tested in this pass.
- No recipes were added, deleted, merged, or assigned new IDs.
- No image paths or physical image assets were changed.
- Run repository-wide cookbook validation, index audit, editorial audit, and targeted tests from a clean checkout after all cuisine batches are integrated.

## Change-control summary

Only the two listed bean-sprout safety corrections and this audit record are part of this Thai batch.
