# Continental cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 89 individual recipe JSON files in `content/cookbook/data/continental/`.

## Review scope and limits

All 89 individual recipe records were read. The review checked ingredient-to-method alignment, optionality, yield/quantity coherence, instruction sequence, food-handling wording, internal naming consistency, and potential recipe-identity overlaps. This is a text-based editorial consistency pass, not a kitchen test, comprehensive culinary-authenticity approval, or visual image approval.

## Corrections committed

Three egg recipes were clarified so their soft or jammy centres are not presented as safe for ordinary unpasteurized shell eggs:

| Recipe | Correction |
| --- | --- |
| Boiled Eggs (ID 309) | The jammy-yolk option now specifies pasteurized shell eggs for a soft centre; otherwise cook until the yolk is firm. |
| Omelet (ID 305) | The soft-set option now specifies pasteurized eggs; otherwise cook until both whites and yolks are firm. |
| Scrambled Eggs (ID 304) | The soft-set option now specifies pasteurized eggs; otherwise cook until both whites and yolks are firm. |

These changes follow FDA egg-safety guidance: cook eggs until both yolks and whites are firm, and use pasteurized shell eggs or pasteurized egg products when eggs are served raw or undercooked.

Source: U.S. Food and Drug Administration, “What You Need to Know About Egg Safety”: https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-egg-safety

## Outstanding editorial identity / naming notes

- **Roasted White Fish with Orange-Ginger Butter Sauce (ID 319):** The current record's file slug is `roasted-white-fish-with-orange-ginger-gel.json`, but the title, description, ingredients, and method describe a butter sauce, not a gel. The separate Baked Fish with Orange-Ginger Gel record (ID 318) does describe an agar-set gel. Confirm the intended canonical slug and index reference before any file rename.
- **Hamburger (ID 314) and Classic Hamburger (ID 315):** Both are four-serving beef burgers with cheese and brioche buns. Their topping and sauce combinations differ, so they may be intentional variants, but the catalogue should decide whether the distinction is sufficiently clear to users.
- **Potato and Leek Soup (Potage Parmentier, ID 349) and Vichyssoise (ID 348):** These are related but intentionally distinct hot and chilled preparations. Preserve the distinction; do not merge solely because the ingredient bases overlap.

No recipes were deleted, merged, or renamed in this pass.

## Files reviewed

1. `baked-fish-with-orange-ginger-gel.json`
2. `bechamel-sauce-white-sauce.json`
3. `boiled-eggs.json`
4. `bouquet-garni.json`
5. `buffalo-wings.json`
6. `cheese-and-potato-balls.json`
7. `chicken-a-la-kiev.json`
8. `chicken-a-la-king.json`
9. `chicken-broth.json`
10. `chicken-cordon-bleu.json`
11. `chicken-goulash.json`
12. `chicken-hawaii-salad.json`
13. `chicken-schnitzel.json`
14. `chicken-soup.json`
15. `chicken-supreme-with-supreme-sauce.json`
16. `chilled-watermelon-feta-soup.json`
17. `cilantro-yogurt-chicken.json`
18. `classic-caesar-salad.json`
19. `classic-chicken-ballotine.json`
20. `classic-french-style-omelet.json`
21. `classic-french-toast.json`
22. `classic-hamburger.json`
23. `club-sandwich.json`
24. `cornflakes-coated-chicken.json`
25. `court-bouillon-for-poaching-fish.json`
26. `cream-of-green-peas-soup.json`
27. `cream-of-mushroom-soup.json`
28. `cream-of-spinach-soup.json`
29. `cream-of-tomato-soup.json`
30. `creamy-cauliflower-soup.json`
31. `crispy-chicken-strips-with-garlic-herb-aioli.json`
32. `egg-mayonnaise.json`
33. `eggs-benedict.json`
34. `espagnole-sauce-brown-sauce.json`
35. `fish-fingers.json`
36. `fish-florentine.json`
37. `french-onion-soup.json`
38. `fried-eggs.json`
39. `fried-fish-with-tartar-sauce.json`
40. `fried-ravioli.json`
41. `greek-salad-horiatiki.json`
42. `grilled-chicken-avocado-club-sandwich.json`
43. `grilled-chicken-breast-hasselback-potato-glazed-carrot-beetroot-puree.json`
44. `grilled-chicken-sizzler.json`
45. `grilled-chicken-tuscan-potatoes-buttered-vegetables-chicken-jus.json`
46. `grilled-eggplant-salad.json`
47. `grilled-pork-chops-with-mustard-and-sage.json`
48. `grilled-steaks-with-hollandaise-sauce.json`
49. `hamburger.json`
50. `hash-brown-potato.json`
51. `hollandaise-sauce.json`
52. `kentucky-fried-chicken.json`
53. `lamb-stew-printaniere.json`
54. `mayonnaise.json`
55. `meat-balls-deep-fried-ketchup-glazed.json`
56. `meatballs-with-tomato-sauce.json`
57. `mini-chicken-shashliks.json`
58. `mirepoix.json`
59. `mixed-green-julienne-salad.json`
60. `mutton-broth.json`
61. `nicoise-salad.json`
62. `omelet.json`
63. `onion-rings.json`
64. `pan-seared-pork-chops-with-mustard-cream-sauce.json`
65. `pan-seared-seabass-with-lemon-butter-beurre-blanc.json`
66. `pan-seared-seabass-with-lemon-butter-sauce.json`
67. `pancakes.json`
68. `pasta-salad.json`
69. `pineapple-cheese-cherry-sticks.json`
70. `pineapple-gazpacho.json`
71. `poached-egg.json`
72. `poached-fish-florentine.json`
73. `pomme-puree-french-mashed-potatoes.json`
74. `potato-croquettes.json`
75. `potato-egg-salad.json`
76. `potato-and-leek-soup-potage-parmentier.json`
77. `potato-leek-soup.json`
78. `prawn-bisque.json`
79. `prawn-shrimp-cocktail.json`
80. `roasted-white-fish-with-orange-ginger-gel.json`
81. `russian-salad.json`
82. `scrambled-eggs.json`
83. `steam-fish-with-hollandaise-sauce.json`
84. `supreme-of-chicken-with-mushroom-veloute-and-truffle-mash.json`
85. `tomato-sauce.json`
86. `vegetable-rice-salad.json`
87. `veloute-sauce.json`
88. `waffle.json`
89. `waldorf-salad.json`

## Follow-up

- **ID 319 naming mismatch rechecked (2026-12-28):** The individual recipe is consistently a roasted white-fish dish with an orange-ginger butter sauce: its title, description, ingredient section, method, serving suggestions, and chef tips all agree. The cuisine index also exactly mirrors that title and still points to `roasted-white-fish-with-orange-ginger-gel.json` and the correspondingly named `...-gel.jpg` image. The adjacent ID 318 recipe is genuinely different: it sets orange-ginger juice with agar-agar, blends it into a gel, and optionally serves beurre blanc. Therefore ID 319's method is not a duplicate of ID 318, and the discrepancy is a stale file/image basename, not a sauce-method defect. Do not rename the recipe file, change its image path, or replace the image as part of this audit: that would require coordinated index/reference and asset review, and existing images are to be preserved. Record this as a deferred catalogue naming/asset-label decision.
- **Hamburger pair rechecked (2026-12-28):** ID 314 (`Hamburger`) is built around cheddar/Gruyère, fresh tomato, lettuce, pickles, and tarragon-parsley-cornichon herb mayonnaise, with caramelized onions optional. ID 315 (`Classic Hamburger`) has Swiss/Gruyère, bacon, required caramelized onions, and garlic-Dijon mayonnaise. Both use four 80/20 beef patties and both specify 71°C/160°F for ground-beef safety, but their topping/sauce profiles are materially different. Retain as two restaurant-style variants; no merge or rename is justified by the present evidence.
- Decide whether the two hamburger records remain distinct named variants.
- Continue source-backed regional technique, yield, timing, and image-to-dish checks where specific questions arise.
- Run repository-wide cookbook validation, index audit, editorial audit, and relevant tests from a clean checkout after the cuisine batches are integrated.

## Change-control summary

Only the three listed egg-safety wording corrections and this audit record are part of this Continental batch. No recipes were added, deleted, merged, or assigned new IDs. No image paths or physical image assets were changed.
