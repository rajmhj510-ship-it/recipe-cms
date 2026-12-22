# Arabic cookbook yield review

Review date: 2026-12-21  
Scope: the 11 Arabic recipe records originally flagged by the automated editorial audit because their `servings` field was absent. Two source-supported yields were added on 2026-12-22; nine remain unresolved.

## Findings

The ingredient lists and instruction steps were inspected for an explicit finished serving count or a directly stated batch yield. No reliable numerical yield was stated in the reviewed instructions for these records:

| Recipe file | Ingredient/method context | Decision |
| --- | --- | --- |
| `chicken-kabsa.json` | Whole chicken and rice; no stated finished portions | Keep yield blank |
| `fattoush-salad.json` | 2–3 pita breads and a large salad; a close 2-pita recipe states 4 servings | Set servings to 4; source note below |
| `kabsa.json` | 1.5 kg chicken or lamb and 3 cups rice; no stated portions | Keep yield blank |
| `kibbeh.json` | Bulgur and meat mixture with a separate filling; no stated piece count | Keep yield blank |
| `kofta.json` | 500 g ground meat; no skewer or patty count | Keep yield blank |
| `maklouba.json` | 1.5 kg meat and 3 cups rice; no stated portions | Keep yield blank |
| `mandi.json` | 1.5–2 kg chicken or lamb with rice; no stated portions | Keep yield blank |
| `mansaf.json` | 2 kg lamb, rice and jameed sauce; no stated platter/portion count | Keep yield blank |
| `shakshuka.json` | 6–8 eggs are specified, but no serving count is stated | Keep yield blank |
| `shish-tawook.json` | 1 kg boneless chicken; a published Shish Tawook recipe with the same chicken quantity states 6 servings | Set servings to 6; source note below |
| `tabouleh.json` | Bulgur, herbs and vegetables; no finished volume or portions | Keep yield blank |

## Source-backed yield additions (2026-12-22)

- **Fattoush Salad:** The current recipe specifies 2–3 pita breads and a large vegetable/herb salad. Zwilling's Fattoush recipe uses 2 pita breads and explicitly states 4 servings; its salad quantities are broadly comparable. Added `servings: 4`, treating this as a shared salad/mezze side rather than a main-course portion. Source: https://www.zwilling.com/ca/magazine/inspiring-recipes/recipe-culinary-world-middle-east-fattoush.html .
- **Shish Tawook:** The current recipe specifies 1 kg boneless chicken. A published Shish Tawook recipe using the same 1 kg boneless chicken quantity states 6 servings. Added `servings: 6`; the serving count is based on the matching main-protein quantity, not a guessed skewer count. Source: https://www.sugarspicenmore.com/chicken-shish-tawook/ .

## Editorial decision

Do not infer portions from meat weight, rice volume, egg count, or the number of pita breads. Those quantities are not a reliable substitute for a recipe's intended serving size, especially where the dish may be served as a shared platter or as part of a larger meal.

The source-backed follow-up changed `fattoush-salad.json` (`servings: 4`) and `shish-tawook.json` (`servings: 6`). The other nine records remain without a yield until a tested batch or sufficiently close source confirms it.

## Limits

This is a focused yield review, not a claim that every culinary, provenance, food-safety, or image-rights dimension has been independently verified for these 11 recipes.


## Additional method and terminology review

A subsequent file-by-file pass covered all 22 Arabic recipe records and found two clear internal consistency issues, both corrected in the source JSON:

- `mansaf.json`: the ingredient list included warm water to dissolve dried jameed, but the method did not tell the cook to use it. The method now specifies soaking/dissolving dried jameed in that measured water and omitting it when using Greek yogurt.
- `labneh.json`: a chef tip described refrigeration during straining as necessary for "safe fermentation". Labneh is strained yogurt, not a fermentation step in this recipe; the wording now correctly says refrigeration is for food safety and texture.

The 11 missing yields remain blank. This additional pass is a consistency review, not a complete independent verification of regional authenticity, every quantity, image rights, or all food-safety dimensions.
