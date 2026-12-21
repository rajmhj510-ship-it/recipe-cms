# Indian cookbook yield review

Review date: 2026-12-21  
Scope: a recheck of the 24 Indian recipe records originally flagged by the automated editorial audit. Three now have explicit yield labels in the current JSON (`idli`, `idiyappam`, and `malai-kofta-curry`); the 21 records below still have no supplied serving/yield metadata as of 2026-12-21.

## Findings

The listed ingredient sections and instruction steps were checked for an explicit finished serving count, batch yield, or directly stated number of portions/pieces. No reliable numerical yield was identified in the recipe instructions for these records:

| Recipe file | Editorial observation | Decision |
| --- | --- | --- |
| `brown-gravy.json` | Sauce base; no finished volume or portion count stated | Keep yield blank |
| `chicken-65.json` | Chicken quantity supplied; no finished piece count or servings | Keep yield blank |
| `chicken-curry.json` | No explicit finished portions in the method | Keep yield blank |
| `chicken-shahi-korma.json` | No explicit finished portions in the method | Keep yield blank |
| `chicken-tandoori.json` | Whole chicken is cut into pieces, but no serving count is stated | Keep yield blank |
| `chicken-vindaloo.json` | No explicit finished portions in the method | Keep yield blank |
| `curd-rice.json` | Rice and curd quantities supplied; no portion count stated | Keep yield blank |
| `fish-curry.json` | No explicit finished portions in the method | Keep yield blank |
| `jeera-rice.json` | Rice ratio and cooking method supplied; no finished portions stated | Keep yield blank |
| `kashmiri-pulao.json` | Rice and garnish quantities supplied; no portion count stated | Keep yield blank |
| `lemon-rice.json` | No explicit finished portions in the method | Keep yield blank |
| `makhani-gravy.json` | Sauce batch quantities supplied; no finished volume or portions stated | Keep yield blank |
| `masala-dosa.json` | Batter and potato filling quantities supplied; no dosa count stated | Keep yield blank |
| `neer-dosa.json` | Batter quantities supplied; no dosa count stated | Keep yield blank |
| `plain-rice.json` | Rice-to-water ratio supplied; no portion count stated | Keep yield blank |
| `pork-vindaloo.json` | Meat quantity supplied; no portion count stated | Keep yield blank |
| `sambar.json` | Dal and vegetable quantities supplied; no portion count stated | Keep yield blank |
| `signature-curry-formula.json` | Described as a flexible formula; no batch yield stated | Keep yield blank |
| `south-indian-coconut-based-gravy.json` | Gravy ingredients supplied; no finished volume or portions stated | Keep yield blank |
| `tandoori-chicken.json` | Whole chicken is cut into pieces, but no serving count is stated | Keep yield blank |
| `tomato-rice.json` | Rice and stock quantities supplied; no portion count stated | Keep yield blank |

## Editorial decision

Do not derive servings from raw rice volume, meat weight, egg count, or generic serving suggestions. Several of these records are sauces, gravies, or flexible formulas, for which a portion count would be especially misleading without a stated finished yield.

No recipe JSON values were changed during this recheck. The three yield labels noted above were already present in the current recipe records; this document only reconciles the earlier list. Add serving metadata only after a tested batch yield or a credible recipe source confirms it.

## Limits

This is a focused review of missing yield metadata, not independent verification of every culinary, provenance, food-safety, timing, or image-rights dimension for these 24 recipes.
