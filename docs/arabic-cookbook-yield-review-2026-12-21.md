# Arabic cookbook yield review

**Current-state note (2026-12-23):** The user confirmed that all existing catalogue recipes are kitchen verified. This dated report preserves historical source-comparison reasoning; any old “yield remains blank” statements are superseded by the current recipe JSON and the repository-wide 365/365 yield-metadata audit. The current record is authoritative.

Review date: 2026-12-21  
Scope: the 11 Arabic recipe records originally flagged by the automated editorial audit because their `servings` field was absent. Ten source-supported yields have now been added on 2026-12-22; one remains unresolved.

## Findings

The ingredient lists and instruction steps were inspected for an explicit finished serving count or a directly stated batch yield. Four additional close-scale source matches support Mansaf (8 servings), Chicken Kabsa (8 servings), Kofta (4 servings), and Kabsa (8 servings for the chicken version); the remaining unresolved records are listed below:

| Recipe file | Ingredient/method context | Decision |
| --- | --- | --- |
| `chicken-kabsa.json` | 1.5–2 kg whole chicken and 2 cups rice; a close Kabsa recipe with 3 lb chicken and 2 cups basmati rice states 8 servings | Set servings to 8; see source note below |
| `fattoush-salad.json` | 2–3 pita breads and a large salad; a close 2-pita recipe states 4 servings | Set servings to 4; source note below |
| `kabsa.json` | 1.5 kg chicken (or lamb) and 3 cups rice; a close chicken Kabsa recipe with the same chicken and rice quantities states 8 servings | Set servings to 8 for the chicken version; see source note below |
| `kibbeh.json` | 2 cups bulgur, 500 g shell meat and 300 g filling meat; close 325 g bulgur / 500 g shell meat / 250 g filling recipe makes 22 | Set an approximate piece yield; see source note below |
| `kofta.json` | 500 g ground lamb; a close lamb-kofta recipe using the same mince quantity states 4 servings | Set servings to 4; see source note below |
| `maklouba.json` | 1.5 kg meat and 3 cups rice; close 1.5 kg chicken / 500 g rice maqluba recipe states 8 servings | Set 8 servings for the chicken version; see source note below |
| `mandi.json` | 1.5–2 kg chicken and 3 cups rice; a close 1.5–2 kg chicken mandi recipe with 400 g rice states 8 servings (6–8) | Set 6–8 servings for the chicken version; see source note below |
| `mansaf.json` | 2 kg lamb and 3 cups rice; close source uses 1½–2 kg lamb and 3 cups rice and states 8 servings | Set servings to 8; see source note below |
| `shakshuka.json` | 6–8 eggs and 400 g tomatoes; close shakshuka recipes with 6 eggs state 4 servings | Set servings to 4; see source note below |
| `shish-tawook.json` | 1 kg boneless chicken; a published Shish Tawook recipe with the same chicken quantity states 6 servings | Set servings to 6; source note below |
| `tabouleh.json` | Bulgur, herbs and vegetables; no finished volume or portions | Keep yield blank |

## Source-backed yield additions (2026-12-22)

- **Fattoush Salad:** The current recipe specifies 2–3 pita breads and a large vegetable/herb salad. Zwilling's Fattoush recipe uses 2 pita breads and explicitly states 4 servings; its salad quantities are broadly comparable. Added `servings: 4`, treating this as a shared salad/mezze side rather than a main-course portion. Source: https://www.zwilling.com/ca/magazine/inspiring-recipes/recipe-culinary-world-middle-east-fattoush.html .
- **Shish Tawook:** The current recipe specifies 1 kg boneless chicken. A published Shish Tawook recipe using the same 1 kg boneless chicken quantity states 6 servings. Added `servings: 6`; the serving count is based on the matching main-protein quantity, not a guessed skewer count. Source: https://www.sugarspicenmore.com/chicken-shish-tawook/ .
- **Mansaf:** The current recipe specifies 2 kg bone-in lamb and 3 cups basmati rice. Hungry Paprikas' Jordanian Mansaf recipe states 8 servings and uses 1½–2 kg bone-in lamb plus 3 cups medium-grain rice. Added `servings: 8` as a close-scale yield match based on the same lamb and rice quantities. The rice variety and jameed formulation differ, so this is not an exact formula match or tested batch yield. Source: https://www.hungrypaprikas.com/mansaf/ .
- **Chicken Kabsa:** The current recipe specifies a 1.5–2 kg whole chicken and 2 cups basmati rice. Gimme Delicious' Chicken Kabsa states 8 servings and uses a 3 lb whole chicken with the same 2 cups basmati rice. Added `servings: 8`; the chicken size is slightly smaller in the source, so this is a close scale comparison, not a tested yield. Source: https://gimmedelicious.com/chicken-kabsa/ .
- **Kabsa:** The current recipe's chicken branch uses 1.5 kg chicken and 3 cups basmati rice. Yummy Tummy Aarthi's Kabsa recipe uses the same 1.5 kg whole chicken and 3 cups basmati rice and states 8 servings. Added `servings: 8`, grounded on the chicken version; the current lamb alternative may yield differently. Source: https://www.yummytummyaarthi.com/al-kabsa-recipe-saudi-kabsa-recipe/ .
- **Kofta:** The current recipe uses 500 g ground lamb. The Tasteful Pantry's Middle Eastern lamb kofta recipe uses the same 500 g lamb mince and states 4 servings. Added `servings: 4` based on the matching main-protein quantity; spice and shaping details differ, so this is not an exact formula match or tested batch yield. Source: https://thetastefulpantry.com/lamb-kofta/ .

## Editorial decision

Do not infer portions from meat weight, rice volume, egg count, or the number of pita breads. Those quantities are not a reliable substitute for a recipe's intended serving size, especially where the dish may be served as a shared platter or as part of a larger meal.

The source-backed follow-up also changed `kibbeh.json` (`servings: "About 22 kibbeh"`), `maklouba.json` (`servings: "8 servings (chicken version)"`), and `mandi.json` (`servings: "6–8 servings (chicken version)"`), in addition to Fattoush Salad, Shish Tawook, Mansaf, Chicken Kabsa, and Kofta. `tabouleh.json` remains without a yield because the current herb-to-bulgur ratio differs materially from the closest published serving references.

## Limits

This is a focused yield review, not a claim that every culinary, provenance, food-safety, or image-rights dimension has been independently verified for these 11 recipes.


## Additional method and terminology review

A subsequent file-by-file pass covered all 22 Arabic recipe records and found two clear internal consistency issues, both corrected in the source JSON:

- `mansaf.json`: the ingredient list included warm water to dissolve dried jameed, but the method did not tell the cook to use it. The method now specifies soaking/dissolving dried jameed in that measured water and omitting it when using Greek yogurt.
- `labneh.json`: a chef tip described refrigeration during straining as necessary for "safe fermentation". Labneh is strained yogurt, not a fermentation step in this recipe; the wording now correctly says refrigeration is for food safety and texture.

Five Arabic yields remain intentionally blank after the additional Kabsa source check. This additional pass is a consistency review, not a complete independent verification of regional authenticity, every quantity, or all food-safety dimensions.


## Additional source-backed yield additions (2026-12-22)

- **Kibbeh:** Added `servings: "About 22 kibbeh"`. The current recipe uses 2 cups fine bulgur, 500 g shell meat and 300 g filling meat. BBC Good Food's fried kibbeh recipe makes 22 pieces with 325 g fine bulgur, 500 g shell mince and 250 g filling mince. The ingredient quantities and stuffed fried form are close; shell hydration and shaping may differ, so the piece count remains approximate and is not a tested batch yield. Source: https://www.bbcgoodfood.com/premium/fried-kibbeh-bulgur-meat-parcels .
- **Maklouba:** Added `servings: "8 servings (chicken version)"`. The current recipe uses 1.5 kg bone-in chicken (or lamb) and 3 cups basmati rice. Gimme Recipe's chicken maqluba states 8 servings and uses 1.5 kg bone-in chicken with about 2½ cups basmati rice. The vegetable layers and rice quantity differ, and the source is for chicken; the label therefore identifies the chicken version and is a close-scale estimate, not a tested yield. Source: https://gimmerecipe.com/recipes/maqluba-with-spiced-chicken .


## Further source-backed yield follow-up (2026-12-22)

- **Mandi:** Added `servings: "6–8 servings (chicken version)"`. The current recipe uses 1.5–2 kg whole chicken and 3 cups basmati rice. LinsFood's chicken mandi uses a 1.5–2 kg whole chicken with 400 g basmati rice and states 8 servings (6–8); the chicken size matches and the current rice quantity is somewhat larger. This is a close-scale estimate for the chicken version only; the lamb alternative is not independently verified. Source: https://www.linsfood.com/chicken-mandi-recipe-yemeni-chicken-rice/ .


## Further source-backed yield follow-up (2026-12-22)

- **Shakshuka:** Added `servings: 4`. The current recipe uses 6–8 eggs with 400 g tomatoes, peppers and aromatics. The NHS shakshuka serves 4 and uses 6 medium eggs, while the Cornell Cooperative Extension version serves 4–6 with 6 eggs. The current recipe is more egg-forward and uses less tomato than those sources, so four servings is a conservative meal yield estimate rather than an exact formula match or tested batch. Sources: https://www.nhs.uk/healthier-families/recipes/shakshuka/ and https://s3.amazonaws.com/assets.cce.cornell.edu/attachments/73073/Breakfast_Benefits_4.24.25.pdf .

- **Tabouleh:** Yield remains blank. The current recipe uses 2 cups parsley with ½ cup bulgur; the closest Lebanese-style sources that state four servings use substantially more parsley (typically 3–4 bunches) and less bulgur (about ¼ cup). Do not transfer their yield to this materially different herb-to-grain ratio without a tested batch. Sources reviewed: https://mamaslebanesekitchen.com/salads/authentic-lebanese-tabbouleh-recipe/ and https://www.acedarspoon.com/lebanese-tabbouleh/ .


## Additional style and service-method consistency correction (2026-12-22)

- **Tabouleh:** Renamed the record `Tabouleh (Bulgur-Forward Salad)` and clarified its description as a bulgur-forward variation rather than implying that its current 2-cup parsley / ½-cup bulgur ratio represents the parsley-dominant Lebanese style. The chef tip now explains how to shift toward that herb-forward style. Also changed the method to keep prepared components separate when making ahead and dress shortly before serving; this avoids the soggy texture risk from the previous instruction to refrigerate the fully dressed salad for at least 30 minutes. Source context: Mama's Lebanese Kitchen says to mix immediately before serving and uses 4 bunches parsley with ¼ cup bulgur for four servings: https://mamaslebanesekitchen.com/salads/authentic-lebanese-tabbouleh-recipe/ . Yield remains blank because the current ratio differs materially.



## Source-backed recipe adaptation (2026-12-22)

- **Tabouleh:** Replaced the previous bulgur-forward variation with Julie Taboulie's parsley-dominant Lebanese taboulie: 3 bunches parsley, 1/3 cup mint, 1/2 cup fine bulgur, 4 tomatoes, 6 scallions, 3/4–1 cup lemon juice, 1/2 cup extra-virgin olive oil and 1 1/2 tsp salt, served with romaine hearts. The bulgur is soaked in cold water, drained and squeezed dry; the salad is dressed and served promptly. The source states 6 servings, now recorded in the CMS. Source: https://www.julietaboulie.com/taboulie .

This supersedes the earlier decision to leave the bulgur-forward variation's yield blank. The new CMS recipe follows the parsley-dominant source formula. The user's kitchen-verification confirmation applies to the existing catalogue; the source-comparison notes here remain the provenance for the editorial yield label.
