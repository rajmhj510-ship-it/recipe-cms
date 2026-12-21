# Arabic cookbook yield review

Review date: 2026-12-21  
Scope: the 11 Arabic recipe records flagged by the automated editorial audit because their `servings` field is absent.

## Findings

The ingredient lists and instruction steps were inspected for an explicit finished serving count or a directly stated batch yield. No reliable numerical yield was stated in the reviewed instructions for these records:

| Recipe file | Ingredient/method context | Decision |
| --- | --- | --- |
| `chicken-kabsa.json` | Whole chicken and rice; no stated finished portions | Keep yield blank |
| `fattoush-salad.json` | Multiple vegetables and 2–3 pita breads; no stated bowl or portion count | Keep yield blank |
| `kabsa.json` | 1.5 kg chicken or lamb and 3 cups rice; no stated portions | Keep yield blank |
| `kibbeh.json` | Bulgur and meat mixture with a separate filling; no stated piece count | Keep yield blank |
| `kofta.json` | 500 g ground meat; no skewer or patty count | Keep yield blank |
| `maklouba.json` | 1.5 kg meat and 3 cups rice; no stated portions | Keep yield blank |
| `mandi.json` | 1.5–2 kg chicken or lamb with rice; no stated portions | Keep yield blank |
| `mansaf.json` | 2 kg lamb, rice and jameed sauce; no stated platter/portion count | Keep yield blank |
| `shakshuka.json` | 6–8 eggs are specified, but no serving count is stated | Keep yield blank |
| `shish-tawook.json` | 1 kg chicken; no skewer count or serving count | Keep yield blank |
| `tabouleh.json` | Bulgur, herbs and vegetables; no finished volume or portions | Keep yield blank |

## Editorial decision

Do not infer portions from meat weight, rice volume, egg count, or the number of pita breads. Those quantities are not a reliable substitute for a recipe's intended serving size, especially where the dish may be served as a shared platter or as part of a larger meal.

No recipe JSON values were changed during this yield-only review. Add serving metadata only when a tested recipe yield or a credible source confirms it.

## Limits

This is a focused yield review, not a claim that every culinary, provenance, food-safety, or image-rights dimension has been independently verified for these 11 recipes.
