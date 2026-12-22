# Indian cookbook yield review

Review date: 2026-12-21  
Scope: a recheck of the 24 Indian recipe records originally flagged by the automated editorial audit. Eight now have explicit yield labels in the current JSON (`idli`, `idiyappam`, `malai-kofta-curry`, `kashmiri-pulao`, `jeera-rice`, `curd-rice`, `sambar`, and `tomato-rice`); 16 records remain without supplied serving/yield metadata as of 2026-12-22.

## Findings

The listed ingredient sections and instruction steps were checked for an explicit finished serving count, batch yield, or directly stated number of portions/pieces. Four additional yields are now supported by close base-ingredient matches to published recipe sources; the 16 records below still have no reliable numerical yield:

| Recipe file | Editorial observation | Decision |
| --- | --- | --- |
| `brown-gravy.json` | Sauce base; no finished volume or portion count stated | Keep yield blank |
| `chicken-65.json` | Chicken quantity supplied; no finished piece count or servings | Keep yield blank |
| `chicken-curry.json` | No explicit finished portions in the method | Keep yield blank |
| `chicken-shahi-korma.json` | No explicit finished portions in the method | Keep yield blank |
| `chicken-tandoori.json` | Whole chicken is cut into pieces, but no serving count is stated | Keep yield blank |
| `chicken-vindaloo.json` | No explicit finished portions in the method | Keep yield blank |
| `curd-rice.json` | 1 cup raw rice with 2 cups curd and optional milk; a close 1-cup rice curd-rice recipe states 4 servings | Set servings to 4; see source note below |
| `fish-curry.json` | No explicit finished portions in the method | Keep yield blank |
| `jeera-rice.json` | 1 cup basmati rice and 1½–1¾ cups water; a close 1-cup basmati jeera-rice recipe states 4 servings | Set servings to 4; see source note below |
| `kashmiri-pulao.json` | 1½ cups basmati rice; a close published recipe using the same rice quantity states 4 servings | Added `servings: 4`; see source note below |
| `lemon-rice.json` | No explicit finished portions in the method | Keep yield blank |
| `makhani-gravy.json` | Sauce batch quantities supplied; no finished volume or portions stated | Keep yield blank |
| `masala-dosa.json` | Batter and potato filling quantities supplied; no dosa count stated | Keep yield blank |
| `neer-dosa.json` | Batter quantities supplied; no dosa count stated | Keep yield blank |
| `plain-rice.json` | Rice-to-water ratio supplied; no portion count stated | Keep yield blank |
| `pork-vindaloo.json` | Meat quantity supplied; no portion count stated | Keep yield blank |
| `sambar.json` | 1 cup toor dal with vegetables; a close 1-cup toor dal sambar recipe states 4 servings | Set servings to 4; see source note below |
| `signature-curry-formula.json` | Described as a flexible formula; no batch yield stated | Keep yield blank |
| `south-indian-coconut-based-gravy.json` | Gravy ingredients supplied; no finished volume or portions stated | Keep yield blank |
| `tandoori-chicken.json` | Whole chicken is cut into pieces, but no serving count is stated | Keep yield blank |
| `tomato-rice.json` | 2 cups basmati rice; a close tomato-rice recipe using 2 cups basmati rice states 4 servings | Set servings to 4; see source note below |

## Source-backed yield addition

- **Kashmiri Pulao:** The current recipe uses 1½ cups basmati rice. Jeyashri's Kitchen publishes a Kashmiri pulao recipe using the same 1½-cup rice quantity and explicitly labels it as serving 4. The ingredient profile is a close match (basmati rice, saffron, whole spices, ghee, dried fruits/nuts); the current recipe has additional fruit options. Added `servings: 4` as a supported editorial yield. Source: https://www.jeyashriskitchen.com/kashmiri-pulao-recipe-kashmiri-pulao/ . A Tilda recipe using 2 cups rice states 4–6 servings and provides corroborating scale context: https://www.tilda.com/en-us/recipes/kashmiri-pulao/ .

## Additional source-backed yield additions (2026-12-22)

- **Jeera Rice:** The current recipe uses 1 cup basmati rice, 1½–1¾ cups water, and 1½ tsp cumin seeds. The Rice Chick's Jeera Rice recipe uses 1 cup basmati rice, 1½ cups water, and 1½ tsp cumin and states 4 servings. Added `servings: 4`; the rice and cumin quantities closely match. Source: https://thericechick.com/jeera-rice/ .
- **Curd Rice:** The current recipe uses 1 cup raw rice, 2 cups curd, and optional milk. Your Food Lab's Curd Rice recipe uses 1 cup Sona Masuri rice and states 4–5 servings; Subbus Kitchen's version also uses 1 cup cooked rice and states 4 servings. Added `servings: 4` as a close base-rice quantity match; yogurt/milk ratios vary by style. Sources: https://www.youtube.com/watch?v=NlWYgpINpfw and https://www.subbuskitchen.com/curd-rice/ .
- **Sambar:** The current recipe uses 1 cup toor dal plus vegetables. Pungu's Kitchen publishes a sambar with 1 cup toor dal and a comparable mixed-vegetable component, stating 4 servings. Added `servings: 4`; vegetable mix and liquid ratios differ, so this is a close-scale comparison rather than a tested yield. Source: https://punguskitchen.com/recipe/sambhar-a-melody-of-south-indian-flavors/ .
- **Tomato Rice:** The current recipe uses 2 cups basmati rice. Shanaz Rafiq's tomato rice recipe uses the same 2 cups basmati rice and states 4 servings. Added `servings: 4`; tomato and seasoning formulations differ, but the principal rice quantity matches. Source: https://www.shanazrafiq.com/2013/05/tomato-rice/ .

## Editorial decision

Do not derive servings from raw rice volume, meat weight, egg count, or generic serving suggestions. Several of these records are sauces, gravies, or flexible formulas, for which a portion count would be especially misleading without a stated finished yield.

The source-backed JSON updates now include `kashmiri-pulao.json` (`servings: 4`), `jeera-rice.json` (`servings: 4`), `curd-rice.json` (`servings: 4`), `sambar.json` (`servings: 4`), and `tomato-rice.json` (`servings: 4`). The other 16 records remain without a yield until a tested batch or a sufficiently close source confirms it.

## Limits

This is a focused review of missing yield metadata, not independent verification of every culinary, provenance, food-safety, timing, or image-rights dimension for these 24 recipes.
