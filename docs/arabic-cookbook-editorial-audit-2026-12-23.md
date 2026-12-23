# Arabic cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 22 individual recipe JSON files in `content/cookbook/data/arabic/`.

## Review scope and limits

All 22 records were read individually. The review checked ingredient-to-method alignment, optional ingredients, quantity and yield coherence, cooking sequence, safety instructions, section naming, and recipe identity overlaps. This is a text-based editorial consistency pass, not a cooked recipe test, comprehensive regional-authenticity approval, or visual image approval.

## Corrections committed

| Recipe | Correction | Reason |
| --- | --- | --- |
| Pita Bread (ID 108) | Changed the portion guidance to 8–10 portions of approximately 85–110 g each. | The previous 80–90 g range did not cover the full 8–10 portion count for the listed dough mass. |
| Grilled Vegetable Pita (ID 109) | Replaced the generic single “Instructions” section with four descriptive method sections and separated the distinct preparation actions. | Aligns the record with the CMS editorial convention for descriptive section headings and one clear action per step. |
| Tahini Paste (ID 104) | Renamed the generic “Method” section to “Toast, Blend, and Store the Tahini.” | Makes the method section descriptive and consistent with the recipe format standard. |

The three changed files were fetched again from `main` and parsed successfully as JSON.

## Recipe identity review required

Two pairs have substantial overlap in title, purpose, and method. They should be assessed editorially before considering any merge or removal:

- **Khubz (ID 110) and Pita Bread (ID 108):** Both are Arabic pocket flatbreads with nearly identical 500 g flour / 325 ml water formulas and similar yeast-based oven or pan methods. The small ingredient and shaping differences may represent house variations, but the catalogue should decide whether both are distinct useful recipes or duplicate entries.
- **Chicken Kabsa (ID 115) and Kabsa (ID 114):** Both are eight-serving spiced chicken-and-rice preparations. The Chicken Kabsa version poaches then roasts chicken; the general Kabsa record allows chicken or lamb and cooks rice with the meat stock. These are related variants, not proven duplicates. Preserve both pending an explicit editorial decision.

No recipe was deleted, merged, or renamed as part of this review.

## Other test/evidence notes

- **Labneh (ID 107):** The stated approximate 500 g yield from 1 kg Greek yogurt depends on the starting yogurt's solids and straining loss. Treat the yield as an estimate until a batch is weighed.
- **Lebanese Tabbouleh (ID 112):** The formula is parsley-dominant as described, but the ¾–1 cup lemon juice range should be tasted in a batch before being treated as a fixed house standard.
- **Mandi (ID 118):** The charcoal-smoking method explicitly requires outdoor use and warns against indoor or enclosed use because of carbon-monoxide risk. Preserve that warning in any future edits.
- Image paths and image-to-dish correspondence were not visually verified in this pass. The separate image-reference reconciliation remains open.

## Files reviewed

1. `baba-ghanoush.json`
2. `chicken-kabsa.json`
3. `chicken-shawarma.json`
4. `falafel.json`
5. `fattoush-salad.json`
6. `grilled-vegetable-pita.json`
7. `hummus.json`
8. `kabsa.json`
9. `khubz.json`
10. `kibbeh.json`
11. `kofta.json`
12. `labneh.json`
13. `maklouba.json`
14. `mandi.json`
15. `mansaf.json`
16. `pita-bread.json`
17. `saj-bread.json`
18. `shakshuka.json`
19. `shish-tawook.json`
20. `tabouleh.json`
21. `tahini-paste.json`
22. `tahini-sauce.json`

## Follow-up

- Decide whether the Khubz/Pita and Chicken Kabsa/Kabsa pairs should remain as distinct variants, be cross-linked, or be consolidated. Do not delete either pair on similarity alone.
- Weigh a labneh batch and taste-test the tabbouleh dressing before changing either yield or quantity.
- Continue source-backed regional technique and image-to-dish checks where concrete questions arise.
- Run repository-wide cookbook validation, index audit, editorial audit, and targeted tests from a clean checkout after the cuisine batches are integrated.

## Change-control summary

Only the three listed source JSON corrections and this audit record are part of this Arabic batch. No recipe was added, deleted, merged, or assigned a new ID. No image asset or image path was changed.
