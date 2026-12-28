# Chinese cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 42 individual recipe JSON files in `content/cookbook/data/chinese/`.

## Review scope and limits

Each of the 42 records was read individually. The review checked ingredient-to-method alignment, quantity and optionality references, instruction sequence, supplied yield labels, internal wording consistency, and obvious food-handling omissions or contradictions. It was a source-record editorial review, not a cooked recipe test, sensory validation, comprehensive authenticity assessment, or image-rights approval. No recipe is declared universally publication-ready solely from this pass.

## Corrections committed

| Recipe | Correction | Reason |
| --- | --- | --- |
| Chicken Fried Rice (ID 214) | Added explicit refrigeration for the 10–15 minute raw-chicken marinade. | The previous instruction gave a rest time but did not specify cold storage. |
| Hot Garlic Chicken (ID 213) | Added explicit refrigeration for the 15-minute raw-chicken marinade. | Same food-handling omission. |
| Kung Pao Chicken (ID 202) | Added explicit refrigeration for the 15–20 minute raw-chicken marinade. | Same food-handling omission. |
| Sichuan Chicken Chili (ID 207) | Added explicit refrigeration for the 20-minute raw-chicken marinade. | Same food-handling omission. |
| Soft Fried Chicken with Hot Bean Sauce (ID 217) | Added explicit refrigeration for the 20–30 minute raw-chicken marinade. | Same food-handling omission. |
| Hot and Sour Soup (ID 237) | Changed the broth instruction from “chicken stock” to “selected chicken or vegetable stock.” | The ingredient list permits either stock, and the method must preserve the vegetarian option. |

### Food-safety evidence

USDA Food Safety and Inspection Service guidance says poultry should be marinated in the refrigerator, not at room temperature, and gives a maximum refrigerated marinade period of two days. The five chicken marinade corrections implement the relevant handling requirement without changing the specified marinade durations.

- USDA FSIS, “What is the safe way to marinate poultry?”, updated 2025-01-02: https://ask.fsis.usda.gov/article/What-is-the-safe-way-to-marinate-poultry
- USDA, “Don’t Fumble Those Chicken Wings: Marinate Safely for the Big Game”, 2025-01-30: https://usda.azureedge.us/about-usda/news/blog/2025/01/30/dont-fumble-those-chicken-wings-marinate-safely-big-game

## Files reviewed

1. `bean-curd-soup.json`
2. `bok-choy-black-mushrooms.json`
3. `braised-chicken-drumsticks.json`
4. `cabbage-salad.json`
5. `chicken-bao.json`
6. `chicken-chili.json`
7. `chicken-fried-rice.json`
8. `chili-oil.json`
9. `chinese-chicken-salad-with-sesame-dressing.json`
10. `chinese-cucumber-salad.json`
11. `crispy-fried-lettuce.json`
12. `dan-dan-noodles.json`
13. `fish-flavored-eggplant.json`
14. `five-spice-powder.json`
15. `glass-noodle-salad.json`
16. `homemade-chinese-noodles-stir-fried-vegetables.json`
17. `honey-chili-vegetable-balls.json`
18. `honey-glazed-mushrooms.json`
19. `hot-and-sour-soup.json`
20. `hot-chili-sauce.json`
21. `hot-garlic-chicken.json`
22. `hot-garlic-chinese-vegetables.json`
23. `hot-garlic-sauce.json`
24. `julienne-carrot-salad.json`
25. `kung-pao-chicken.json`
26. `mala-chili-oil.json`
27. `mantou.json`
28. `potato-chili.json`
29. `premium-vegetable-fried-rice.json`
30. `shredded-chicken-with-black-bean-sauce.json`
31. `sichuan-chicken-chili.json`
32. `soft-fried-chicken-with-hot-bean-sauce.json`
33. `spring-rolls.json`
34. `stir-fried-vegetables-oyster-noodles.json`
35. `sweet-and-sour-chicken.json`
36. `szechuan-fish.json`
37. `tomato-egg-drop-soup.json`
38. `vegetable-fried-rice.json`
39. `vegetable-manchurian.json`
40. `vegetable-noodle-soup.json`
41. `vegetarian-vegan-hot-and-sour-soup.json`
42. `wonton-soup.json`

## Follow-up items

- Run the repository cookbook validator, index audit, editorial audit, and targeted tests from a clean checkout after pulling these commits.
- Continue deeper source-backed review for regional authenticity, yield scaling, timing, and image-to-dish correspondence; these were not certified for every recipe in this pass.
- Review recipe photographs visually before approving any image remapping. Image paths and physical image files were not changed.
- Do not add new recipes until the remaining cuisine audits are complete.

## Change-control summary

Only the six listed source JSON corrections and this tracking document are part of this Chinese review batch. No recipes were added or deleted, no IDs were changed, and no image assets or image paths were modified.

## Source-backed regional technique review — Batch 1 (2026-12-28)

### Bean Curd Soup (Doufu Tang) (ID 211)

- Compared the light tofu/shiitake/carrot broth with The Woks of Life, Women's Weekly Food and a Chinese tofu-mushroom soup method.
- Soft or silken tofu, mushrooms, carrot, ginger, garlic, scallion and light soy in chicken or vegetable broth form a coherent Chinese home-style soup. The optional cooked chicken/shrimp/pork is clearly separated from the vegetarian base.
- The recipe correctly requires optional meat to be cooked separately before adding, and the optional dried-shiitake soaking liquid is only used if strained and boiled. The 6-cup stock for four servings is consistent with published tofu soups that yield about 7 cups for four.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- The Woks of Life, “Tofu Soup”: https://thewoksoflife.com/tofu-soup/
- Women's Weekly Food, “Chinese Noodle, Tofu and Vegetable Soup”: https://www.womensweeklyfood.com.au/recipe/dinner/chinese-noodle-tofu-and-vegetable-soup-29231/
- Savory China, “Easy Tofu Mushroom Soup”: https://savorychina.com/easy-tofu-mushroom-soup

### Bok Choy with Black Mushrooms (ID 223)

- Compared the baby bok choy/rehydrated shiitake stir-fry with Food Network, China Sichuan Food and Scruff & Steph.
- Dried shiitake soaking, reserving strained mushroom liquid, briefly blanching bok choy and finishing with oyster/soy sauce plus cornstarch slurry are documented techniques. The 12–15 dried mushrooms for 500 g bok choy are within the range of reference recipes.
- The 30–45-second blanch is shorter than some recipes' 2-minute blanch, but the catalogue uses baby bok choy and finishes it in the wok; tender-crisp is the intended endpoint. The 3 tbsp soaking liquid gives a concentrated glaze rather than a saucy braise.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Food Network, “Stir-fried Baby Bok Choy with Shiitake Mushrooms”: https://www.foodnetwork.com/recipes/stir-fried-baby-bok-choy-with-shiitake-mushrooms-1960843
- China Sichuan Food, “Bok Choy and Mushroom Stir Fry”: https://www.chinasichuanfood.com/bok-choy-and-mushroom/
- Scruff & Steph, “Bok Choy and Shiitake Mushroom Stir Fry”: https://scruffandsteph.com/2020/02/21/bok-choy-and-shiitake-mushroom-stir-fry/

### Braised Chicken Drumsticks (ID 216)

- Compared the soy/rock-sugar braise with Lee Kum Kee's Hong Shao Ji, The Woks of Life's red-braised chicken and a Hong Kong braised-drumstick method.
- Bone-in chicken seared before braising with ginger, garlic, scallions, light/dark soy, Shaoxing wine and sugar is a coherent Chinese home-style red-braise. The catalogue uses oyster sauce as an umami variation and keeps the sauce quantity relatively concentrated.
- The 25–35-minute covered braise is appropriate for whole drumsticks and is controlled by the 74°C thickest-part endpoint, not time alone. The raw-chicken marinade is explicitly refrigerated.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Lee Kum Kee, “Chinese Style Red Braised Chicken (Hong Shao Ji)”: https://usa.lkk.com/en/recipes/chinese-style-red-braised-chicken-recipe---hong-shao-ji
- The Woks of Life, “Red Braised Chicken (Hongshao Ji)”: https://thewoksoflife.com/red-braised-chicken-hongshao-ji/
- Krumpli, “Chinese Soy Sauce Braised Chicken Legs”: https://www.krumpli.co.uk/soy-sauce-chicken/

### Cabbage Salad (ID 246)

- Compared the recipe's shredded cabbage/carrot/pepper salad with Chinese cabbage slaw and sesame-soy dressing references.
- Cabbage, carrot, scallion, soy sauce, rice vinegar, sesame oil, ginger and garlic form a familiar Chinese-inspired slaw profile. Red cabbage, bell pepper, cilantro, nuts and chilli oil are contemporary salad additions, and the description correctly says “Chinese-inspired” rather than claiming a canonical traditional dish.
- The optional fish sauce is explicitly labelled Southeast Asian-inspired and omitted for the Chinese-style dressing. Dressing just before service, adding nuts at the end and washing produce before cutting are sound practices.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Moorlands Eater, “Chinese Coleslaw Salad”: https://moorlandseater.com/chinese-coleslaw-salad/
- Mosh, “Chinese Cabbage Salad”: https://mosh.com.sg/chinese-cabbage-salad-recipe/
- Lauren's Latest, “Chinese Cabbage Salad with Sesame Dressing”: https://laurenslatest.com/chinese-cabbage-salad-with-sesame-dressing/

No recipe JSON, index, image, or image path was changed in this batch.
