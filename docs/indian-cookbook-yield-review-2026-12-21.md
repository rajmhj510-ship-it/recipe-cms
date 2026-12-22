# Indian cookbook yield review

Review date: 2026-12-21  
Scope: a recheck of the 24 Indian recipe records originally flagged by the automated editorial audit. Twenty-one now have explicit yield labels in the current JSON (`idli`, `idiyappam`, `malai-kofta-curry`, `kashmiri-pulao`, `jeera-rice`, `curd-rice`, `sambar`, `tomato-rice`, `chicken-curry`, `tandoori-chicken`, `chicken-65`, `chicken-vindaloo`, `chicken-shahi-korma`, `fish-curry`, `lemon-rice`, `chicken-tandoori`, `neer-dosa`, `masala-dosa`, `pork-vindaloo`, `plain-rice`, and `south-indian-coconut-based-gravy`); 3 records remain without supplied serving/yield metadata as of 2026-12-22.

## Findings

The listed ingredient sections and instruction steps were checked for an explicit finished serving count, batch yield, or directly stated number of portions/pieces. Thirteen additional yields are now supported by close base-ingredient matches to published recipe sources; the 3 records below still have no reliable numerical yield:

| Recipe file | Editorial observation | Decision |
| --- | --- | --- |
| `brown-gravy.json` | Sauce base; no finished volume or portion count stated | Keep yield blank |
| `chicken-65.json` | 600 g boneless chicken; close 500 g Chicken 65 recipes state 4 servings | Set servings to 4; see source note below |
| `chicken-curry.json` | 1 kg chicken with yogurt, onions, tomatoes and spices; close 1 kg chicken curry recipes state 4 servings | Set servings to 4; see source note below |
| `chicken-shahi-korma.json` | 1 kg bone-in chicken; close 1 kg Shahi Korma recipes state 4–6 servings | Set servings to 4–6; see source note below |
| `chicken-tandoori.json` | 1.2–1.5 kg whole chicken; close 1.2 kg tandoori roast chicken recipes state 3–4 servings | Set servings to 3–4; see source note below |
| `chicken-vindaloo.json` | 1 kg bone-in chicken; close Goan vindaloo recipes with 1 kg chicken state 4–6 servings | Set servings to 4–6; see source note below |
| `curd-rice.json` | 1 cup raw rice with 2 cups curd and optional milk; a close 1-cup rice curd-rice recipe states 4 servings | Set servings to 4; see source note below |
| `fish-curry.json` | 500 g firm white fish; close 500 g Indian fish curry recipes state 4 servings | Set servings to 4; see source note below |
| `jeera-rice.json` | 1 cup basmati rice and 1½–1¾ cups water; a close 1-cup basmati jeera-rice recipe states 4 servings | Set servings to 4; see source note below |
| `kashmiri-pulao.json` | 1½ cups basmati rice; a close published recipe using the same rice quantity states 4 servings | Added `servings: 4`; see source note below |
| `lemon-rice.json` | 1 cup (200 g) raw rice; close 1-cup lemon rice recipes state 3–4 servings | Set servings to 3–4; see source note below |
| `makhani-gravy.json` | Sauce batch quantities supplied; no finished volume or portions stated | Keep yield blank |
| `masala-dosa.json` | 2 cups rice, ½ cup urad dal and 4 potatoes; close 2-cup/½-cup masala dosa recipe makes 20 dosas | Set approximate piece yield; see source note below |
| `neer-dosa.json` | 2 cups raw rice; close 2-cup rice neer dosa recipe makes 18–20 dosas | Set approximate piece yield; see source note below |
| `plain-rice.json` | 1 cup basmati rice and 1½–1¾ cups water; close 1-cup basmati recipes state 4 servings | Set servings to 4; see source note below |
| `pork-vindaloo.json` | 1 kg pork shoulder; close Goan pork vindaloo recipes using 1 kg pork state 4–6 servings | Set servings to 4–6; see source note below |
| `sambar.json` | 1 cup toor dal with vegetables; a close 1-cup toor dal sambar recipe states 4 servings | Set servings to 4; see source note below |
| `signature-curry-formula.json` | Described as a flexible formula; no batch yield stated | Keep yield blank |
| `south-indian-coconut-based-gravy.json` | 1 cup grated coconut and aromatics; close 1-cup coconut curry recipes state 4 servings | Set servings to 4; see source note below |
| `tandoori-chicken.json` | 1.2–1.5 kg whole chicken; close 1.2 kg tandoori roast chicken recipe states 3–4 servings | Set servings to 3–4; see source note below |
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

The source-backed JSON updates include `kashmiri-pulao.json` (`servings: 4`), `jeera-rice.json` (`servings: 4`), `curd-rice.json` (`servings: 4`), `sambar.json` (`servings: 4`), `tomato-rice.json` (`servings: 4`), `chicken-curry.json` (`servings: 4`), and `tandoori-chicken.json` (`servings: "3–4 servings"`). The other 3 records (`brown-gravy`, `makhani-gravy`, and `signature-curry-formula`) remain without a yield until a tested batch or a sufficiently close source confirms it.

## Limits

This is a focused review of missing yield metadata, not independent verification of every culinary, provenance, food-safety, timing, or image-rights dimension for these 24 recipes.


## Additional source-backed yield additions (2026-12-22)

- **Chicken Curry:** The current recipe uses 1 kg chicken with yogurt, onions, tomatoes, ginger-garlic and a conventional Indian spice base. Chef Kunal Kapur's Indian chicken curry uses 1 kg curry-cut chicken and states 4 servings, with closely comparable onion, yogurt, tomato and spice components. Added `servings: 4`; sauce and marinade ratios differ, so this is a close-scale serving estimate rather than a tested yield. Source: https://www.chefkunalkapur.com/recipe/sunday-special-chicken-curry-recipe-homemade-chicken-gravy-kunal-kapur-recipes/ .
- **Tandoori Chicken (Two-Stage Marinade):** The current recipe uses a 1.2–1.5 kg whole chicken cut into 8–10 pieces. Nish Kitchen's tandoori roast chicken uses a 1.2 kg whole chicken and states 5 servings; Lonumedhu's Indian-style tandoori roast chicken uses 1.2 kg and states 3–4 servings. Added `servings: "3–4 servings"` as a conservative range across close-size whole-chicken recipes; marinade formulations differ and this is not a tested yield. Sources: https://nishkitchen.com/tandoori-chicken/ and https://lonumedhu.com/node/1124 .


## Additional source-backed yield additions (2026-12-22)

- **Chicken 65:** The current recipe uses 600 g boneless chicken thighs. Samsung's Chicken 65 recipe uses 500 g boneless chicken and states 4 servings; additional 500 g recipes from MAGGI and Times Food also give 4–5 servings. Added `servings: 4` as a conservative close-scale estimate for the slightly larger 600 g batch; coating and tempering formulations differ, so this is not a tested yield. Sources: https://images.samsung.com/is/content/samsung/p5/in/microsite/microwave/Recipes_CookBook.pdf#page=27 , https://www.maggi.in/en/recipes/chicken-65/ , and https://recipes.timesofindia.com/recipes/chicken-65/amp_recipeshow/53683545.cms .
- **Chicken Vindaloo:** The current recipe uses 1 kg bone-in, skinless chicken with vinegar, onions, tomatoes and whole spices. ItsGoa's Goan Chicken Vindaloo uses 1 kg bone-in chicken and states 4 servings; The Curry Guy's Goan vindaloo also uses 1 kg bone-in chicken and states 4–6 servings. Added `servings: "4–6 servings"` as a close-scale range; the current tomato/spice and coconut options differ, so this is not a tested yield. Sources: https://itsgoa.com/food/goan-chicken-vindaloo-greatcurryrecipes and https://greatcurryrecipes.net/2023/06/21/goan-chicken-vindaloo/ .


## Further source-backed yield additions (2026-12-22)

- **Chicken Shahi Korma:** The current recipe uses 1 kg bone-in chicken with yogurt, onions, cashews, cream and whole spices. Living North's Shahi Chicken Korma uses 1 kg bone-in chicken and states 4–6 servings; another 1 kg Chicken Shahi Korma recipe states 4 servings. Added `servings: "4–6 servings"` as a close-scale range; the current nut/cream balance differs, so this is not a tested yield. Sources: https://www.livingnorth.com/article/turn-heat-chicken-curry-done-three-ways and https://www.cardamum.net/recipes-blog/chicken-shahi-korma .
- **Fish Curry:** The current recipe uses 500 g firm white fish fillets. Heart UK's South Asian fish curry recipe uses 500 g white fish and states 4 servings; Nish Kitchen's Indian fish curry also uses 500 g fish and states 4 servings. Added `servings: 4` as a close-scale estimate; the curry bases differ (the current recipe uses coconut milk), so this is not a tested yield. Sources: https://www.heartuk.org.uk/downloads/nutrition-academy/south-asian-fcs-cookbookdigital-versionfinal-approved.pdf#page=21 and https://nishkitchen.com/indian-fish-curry-video/ .
- **Lemon Rice:** The current recipe uses 1 cup (200 g) raw rice. Rajjo's Kitchen's lemon rice uses 1 cup rice and states 4 servings; Sailu's Kitchen gives 3–4 servings for 1 cup raw rice. Added `servings: "3–4 servings"` as a close rice-quantity match; tempering details vary, so this is not a tested yield. Sources: https://rajjoskitchen.com/cuisines/indian/south-indian/ and https://www.sailusfood.com/nimmakaya-annam-lemon-rice .


## Further source-backed yield additions (2026-12-22)

- **Chicken Tandoori (Simple Yogurt Marinade):** Added `servings: "3–4 servings"`. The current recipe uses a 1.2–1.5 kg whole chicken cut into pieces. Nish Kitchen's tandoori roast chicken uses a 1.2 kg whole chicken and states 5 servings, while Lonumedhu's 1.2 kg Indian-style tandoori roast chicken states 3–4 servings. The conservative 3–4 range matches the close-size source comparison; marinade formulations differ, so this is not a tested yield. Sources: https://nishkitchen.com/tandoori-chicken/ and https://lonumedhu.com/node/1124 .
- **Neer Dosa:** Added `servings: "About 18–20 dosas"`. The current recipe uses 2 cups raw rice with optional 2 tbsp coconut. Astray Recipes' Neer Dosa uses the same 2 cups rice and reports 18–20 dosas; the source does not include coconut, and the finished count depends on dosa diameter/thickness, so the CMS value is approximate. Source: https://www.astray.com/recipes/?show=Neer+dosa .


- **Masala Dosa:** Added `servings: "About 20 masala dosas"`. The current recipe uses 2 cups rice, ½ cup urad dal, and 4 medium potatoes. BeExtraVegant's Masala Dosa recipe uses the same rice/urad ratio and 5 medium potatoes, and states 20 masala dosas. This is a close-scale approximate piece yield; dosa diameter, batter thickness and griddle size affect the final count. Source: https://beextravegant.com/masala-dosa-recipe/ .


- **Pork Vindaloo:** Added `servings: "4–6 servings"`. The current recipe uses 1 kg pork shoulder or belly with vinegar, onions, tomatoes and spices. SBS Food's Goan banquet recipe uses 1 kg pork shoulder with 2 onions and states 4 servings; The Curry Guy's Goan pork vindaloo uses 1 kg pork and states 4–6 servings. The current tomato/stock balance differs, so the range is a close-scale estimate rather than a tested yield. Sources: https://www.sbs.com.au/food/recipe/pork-vindaloo-goan-banquet/imllmhttl and https://greatcurryrecipes.net/2013/05/22/vindaloo-curry-recipe-authentic-goan-pork-vindaloo/ .


## Further source-backed yield follow-up (2026-12-22)

- **Plain Rice:** Added `servings: 4`. The current recipe uses 1 cup basmati rice and 1½–1¾ cups water. Holy Cow Vegan's plain basmati rice recipe uses 1 cup raw basmati rice and states 4 servings; Once Upon a Chef uses the same 1 cup rice and 1¾ cups water and states 4 servings. This is a close quantity match, not a tested batch yield. Sources: https://holycowvegan.net/basmati-rice-recipe-how-to-cook-basmati-rice/ and https://www.onceuponachef.com/recipes/perfect-basmati-rice.html .
- **South Indian Coconut-Based Gravy:** Added `servings: "4 servings"`. The current gravy uses 1 cup grated coconut with chilies, ginger, aromatics, mustard, curry leaves and water. Thasneen's South Indian coconut curry uses 1 cup grated coconut with green chili, ginger, turmeric, mustard seeds and curry leaves and states 4 servings; the current formula adds garlic, shallots and more liquid, so this is a close-scale accompaniment yield estimate, not a tested batch. Source: https://thasneen.com/easy-to-make-coconut-curry-or-thengacurry-south-indian-recipe/ .



## Source-backed recipe adaptation (2026-12-22)

- **Brown Gravy:** Replaced the previous mixed whole-spice gravy with a North Indian/Sindhi-style brown onion masala based on Hari Ghotra's recipe. The new batch uses 4 onions, 6 garlic cloves, 800 g plum tomatoes, ginger, turmeric, coriander stalks, green chillies, chilli powder and garam masala. The source states at least 8 portions; the CMS yield is now recorded as "At least 8 portions". Source: https://www.harighotra.co.uk/brown-masala-sauce-recipe .
- **Makhani Gravy:** Replaced the oversized tomato-cashew batch and ambiguous finishing-fat allocation with Narmadha's basic restaurant-style formula (4 tomatoes, 10–12 cashews, 1 1/2 tbsp butter, whole spices, ginger-garlic paste, kasuri methi and optional cream). The source states a yield of 1 1/2 cups; the CMS yield is now "About 1 1/2 cups gravy". Source: https://www.namscorner.com/basic-makhani-gravy-recipe-restaurant-style-makhani-gravy/ .
- **Former Signature Curry Formula:** Replaced the flexible protein/vegetable template with Restaurant-Style Mushroom Masala with Matar, based on My Food Story's published recipe and Kitchen King masala method. The source states 6 servings; the CMS yield is now 6. Source: https://myfoodstory.com/mushroom-masala/ .

This supersedes the earlier three unresolved Indian-yield entries. These are source-aligned recipe adaptations, not independent kitchen tests.
