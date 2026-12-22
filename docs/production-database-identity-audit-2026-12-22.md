# Production recipe identity and duplicate-title audit — 2026-12-22

## Scope and safety

Compared the current GitHub cookbook source index (365 recipe records) with the production Neon `Recipe` table (428 rows). All SQL inspection used read-only transactions/SELECT statements. No production rows, image fields, slugs, or source IDs were modified.

## Name and identity cross-check

| Check | Result |
|---|---:|
| GitHub source recipe records | 365 |
| Production Recipe rows | 428 |
| DB rows with a unique exact normalized-title candidate | 346 |
| DB rows with no exact normalized-title candidate | 82 |
| Source records with one DB title match | 316 |
| Source records matching multiple DB rows | 15 |
| Repeated normalized-title groups in DB | 20 |
| Rows whose linked source ID points to a different title | 77 |

Title normalization removes diacritics, punctuation, and case differences. It is a candidate-generation technique, not proof of identity. The 77 source-ID/title conflicts include clear cross-recipe examples such as Aloo Gobi linked to the Chicken Shahi Korma source record and Aloo Matar Bhaji linked to Baingan Bharta. Source ID alone must not authorize a content update.

## Repeated-title pairs

A deeper query compared each of the 20 same-title pairs by metadata, ordered ingredient text, ordered instruction text, timestamps, and image references.

- Every pair has the same database `image` and `imagePath` values.
- Seven pairs have identical ordered ingredient and instruction text: Buff Steamed Mo:Mo (143/356), Fish-Flavored Eggplant (31/167), Hot Chili Sauce (33/173), Jhol Mo:Mo (146/357), White Gravy (135/311), İskender Kebab (157/372), and Künefe (158/373). They still differ in at least some other recipe metadata, so do not merge automatically.
- The other 13 pairs differ in ingredient and/or instruction text. Representative pairs: Béchamel Sauce (186/379), Chicken à la Kiev (191/380), Chicken à la King (192/381), French Onion Soup (221/383), Niçoise Salad (245/390), and Velouté Sauce (271/400). These are not exact duplicates.
- Several second rows were created later, including IDs 379–400 on 2026-12-18. Creation time is not enough to decide canonical ownership.

## Recommended handling

1. Preserve all 428 production rows while investigating.
2. Reconcile by cuisine, source filename, normalized slug, title, ingredient fingerprint, and instruction fingerprint together.
3. Compare featured/favorite state, category, timestamps, image references, and any foreign-key/application references before deciding whether two rows represent a duplicate import, a deliberate alternate, or separate editorial versions.
4. Build a reviewed mapping ledger for every one of the 77 linked ID/title conflicts and 82 title-unmatched rows.
5. Only after mapping is reviewed, prepare a reversible migration on a disposable database branch. Do not run it against production without explicit approval.

## Image inventory

The repository's existing one-time inventory remains **386 unique recipe-image paths**. This audit only compared the two database image-reference columns for equality across duplicate-title pairs; it did not recount repository assets.

## Validation

GitHub quality workflow run #2570 for commit `c086cd47be3d380153e51a5d20f1ef717ec5a8aa` completed successfully. Database inspection was read-only. No production data was changed.


## Same-image duplicate audit — 2026-12-22

The user's operational rule is applied literally: **any two production recipe rows that reference the same non-empty `image` value are duplicate records for audit purposes**, regardless of title. This expanded read-only query examined every production Recipe row, not only same-title pairs.

- **73 shared-image groups** across **148 recipe rows** (75 rows beyond one representative per group).
- **2 groups contain three rows**; the remaining 71 groups contain two rows each.
- The existing one-time repository image inventory remains **386 unique recipe-image paths**; this audit does not recount or modify image files.
- Some groups contain unrelated titles (for example Gai Thod / Khao Soi Kai; Boondi Raita / Kachumber Salad; Chicken 65 / Goan Sannas). Under the user's rule these are duplicate flags; the title mismatch additionally indicates a likely wrong-image assignment. Do not resolve by deleting a row or changing image files automatically.
- **No production data was changed.** Preserve all rows and generated images until an explicitly approved production migration.

### Complete shared-image groups

1. `/cookbook/images/chinese/potato-chili.jpg` — **3 rows:** 177: Potato Chili (Tǔdòu làjiāo chǎo) | 378: Potato Chili (Tǔdòu làjiāo chǎo) | 433: Sichuan Sour-Spicy Potato Strips
2. `/cookbook/images/thai/khao-soi-kai.jpg` — **3 rows:** 150: Gai Thod – Thai Fried Chicken | 364: Khao Soi Kai (Northern Thai Coconut Curry Noodle Soup with Chicken) | 429: Khao Soi Kai (Northern Thai Coconut Curry Noodle Soup)
3. `/cookbook/images/chinese/fish-flavored-eggplant.jpg` — **2 rows:** 31: Fish-Flavored Eggplant (Yúxiāng Qiézi) | 167: Fish-Flavored Eggplant (Yúxiāng Qiézi)
4. `/cookbook/images/chinese/hot-and-sour-soup.jpg` — **2 rows:** 172: Hot and Sour Soup (Suān Là Tāng) | 377: Hot and Sour Soup (Suān Là Tāng)
5. `/cookbook/images/chinese/hot-chili-sauce.jpg` — **2 rows:** 33: Hot Chili Sauce (Làjiāo Jiàng) | 173: Hot Chili Sauce (Làjiāo Jiàng)
6. `/cookbook/images/continental/b%C3%A9chamel-sauce.jpg` — **2 rows:** 186: Béchamel Sauce (White Sauce) | 379: Béchamel Sauce (White Sauce)
7. `/cookbook/images/continental/chicken-%C3%A0-la-king.jpg` — **2 rows:** 192: Chicken à la King | 381: Chicken à la King
8. `/cookbook/images/continental/chicken-a-la-kiev.jpg` — **2 rows:** 191: Chicken à la Kiev | 380: Chicken à la Kiev
9. `/cookbook/images/continental/chicken-supreme.jpg` — **2 rows:** 199: Chicken Supreme with Supreme Sauce, Sautéed Potatoes & Seasonal Vegetables | 382: Chicken Supreme with Supreme Sauce, Sautéed Potatoes & Seasonal Vegetables
10. `/cookbook/images/continental/french-onion-soup.jpg` — **2 rows:** 221: French Onion Soup (Soupe à l’Oignon Gratinée) | 383: French Onion Soup (Soupe à l’Oignon Gratinée)
11. `/cookbook/images/continental/grilled-chicken-breast-with-hasselback-potato-glazed-carrot-%26-savoury-beetroot-pur%C3%A9e.jpg` — **2 rows:** 226: Grilled Chicken Breast with Hasselback Potato, Glazed Carrot & Savoury Beetroot Purée | 384: Grilled Chicken Breast with Hasselback Potato, Glazed Carrot & Savoury Beetroot Purée
12. `/cookbook/images/continental/hash-brown-potato.jpg` — **2 rows:** 233: Hash Brown Potato | 385: Hash Brown Potatoes
13. `/cookbook/images/continental/kentucky-fried-chicken.jpg` — **2 rows:** 235: Kentucky Fried Chicken | 386: Southern-Style Buttermilk Fried Chicken
14. `/cookbook/images/continental/lamb-stew-printani%C3%A8re.jpg` — **2 rows:** 236: Lamb Stew Printanière | 387: Lamb Stew Printanière
15. `/cookbook/images/continental/meat-balls%20(deep-fried-%20ketchup-glazed).jpg` — **2 rows:** 238: Meat Balls (Deep-Fried, Ketchup-Glazed) | 388: Meatballs (Deep-Fried, Ketchup-Glazed)
16. `/cookbook/images/continental/mexican-corn-salad%20(esquites-style).jpg` — **2 rows:** 240: Mexican Corn Salad | 418: Mexican Street Corn Salad (Esquites)
17. `/cookbook/images/continental/mini-chicken-sashlics.jpg` — **2 rows:** 241: Mini Chicken Sashlics | 389: Mini Chicken Shashliks
18. `/cookbook/images/continental/ni%C3%A7oise-salad.jpg` — **2 rows:** 245: Niçoise Salad (Salade Niçoise) | 390: Niçoise Salad (Salade Niçoise)
19. `/cookbook/images/continental/pasta-salad.jpg` — **2 rows:** 375: Pasta Salad | 391: Mediterranean Pasta Salad
20. `/cookbook/images/continental/poached-egg.jpg` — **2 rows:** 254: Poached Egg | 392: Poached Eggs
21. `/cookbook/images/continental/pomme-puree-french-mashed-potatoes.jpg` — **2 rows:** 256: Pomme Purée (French Mashed Potatoes) – Joël Robuchon Style | 393: Pomme Purée (French Mashed Potatoes)
22. `/cookbook/images/continental/potato-%26-leek-soup.jpg` — **2 rows:** 260: Potato & Leek Soup | 394: Vichyssoise (Chilled Potato & Leek Soup)
23. `/cookbook/images/continental/roasted-white-fish-with-orange-ginger-gel.jpg` — **2 rows:** 263: Roasted White Fish with Orange–Ginger Gel | 395: Roasted White Fish with Orange-Ginger Butter Sauce
24. `/cookbook/images/continental/russian-salad.jpg` — **2 rows:** 264: Russian Salad | 396: Russian Salad (Olivier Salad)
25. `/cookbook/images/continental/spaghetti-bolognese.jpg` — **2 rows:** 266: Spaghetti Bolognese | 412: Spaghetti with Bolognese-Style Ragù
26. `/cookbook/images/continental/steam-fish-with-hollandaise-sauce.jpg` — **2 rows:** 267: Steam Fish with Hollandaise Sauce | 397: Steamed Fish with Hollandaise Sauce
27. `/cookbook/images/continental/supreme-of-chicken-with-mushroom-velout%C3%A9-%26-Truffle-mash.jpg` — **2 rows:** 268: Supreme of Chicken with Mushroom Velouté & Truffle Mash | 398: Supreme of Chicken with Mushroom Velouté & Truffle Mash
28. `/cookbook/images/continental/tomate-sauce.jpg` — **2 rows:** 269: Tomate Sauce | 399: Tomate Sauce (French Tomato Mother Sauce)
29. `/cookbook/images/continental/velout%C3%A9-sauce.jpg` — **2 rows:** 271: Velouté Sauce | 400: Velouté Sauce
30. `/cookbook/images/continental/waffle.jpg` — **2 rows:** 272: Waffle | 401: Classic Waffles
31. `/cookbook/images/indian/advanced-kitchen-king-masala.jpg` — **2 rows:** 274: Advanced Kitchen King Masala | 402: Homemade Kitchen King Masala
32. `/cookbook/images/indian/boondi-raita.jpg` — **2 rows:** 59: Boondi Raita | 92: Kachumber Salad
33. `/cookbook/images/indian/goan-sannas.jpg` — **2 rows:** 63: Chicken 65 (Crispy, Juicy, Authentic) | 282: Goan Sannas
34. `/cookbook/images/indian/idiyappam.jpg` — **2 rows:** 83: Fish Amritsari | 283: Idiyappam (String Hoppers)
35. `/cookbook/images/indian/kashmiri-pulao.jpg` — **2 rows:** 58: Bhature | 286: Kashmiri Pulao
36. `/cookbook/images/indian/malai-kofta-curry.jpg` — **2 rows:** 87: Gobi Masala | 288: Malai Kofta Curry
37. `/cookbook/images/indian/mutton-rogan-josh.jpg` — **2 rows:** 64: Chicken Biryani | 291: Mutton Rogan Josh
38. `/cookbook/images/indian/ragi-mudde.jpg` — **2 rows:** 71: Chicken Tandoori | 299: Ragi Mudde (Finger Millet Balls)
39. `/cookbook/images/indian/rasam.jpg` — **2 rows:** 109: Pani Puri (Golgappa) | 300: Rasam
40. `/cookbook/images/indian/tandoori-chicken.jpg` — **2 rows:** 69: Chicken Shahi Korma | 306: Tandoori Chicken
41. `/cookbook/images/indian/tomato-shorba.jpg` — **2 rows:** 108: Paneer Shami Kebab | 308: Tomato Shorba
42. `/cookbook/images/indian/white-gravy-cc.jpg` — **2 rows:** 310: White Gravy-cashew, cream, onion | 403: White Gravy for Paneer or Chicken
43. `/cookbook/images/indian/white-gravy.jpg` — **2 rows:** 135: White Gravy (Shahi/Korma Base) | 311: White Gravy (Shahi/Korma Base)
44. `/cookbook/images/italian/caprese-salad.jpg` — **2 rows:** 317: Caprese Salad | 404: Caprese Salad (Insalata Caprese)
45. `/cookbook/images/italian/fettuccine-afredo-sauce.jpg` — **2 rows:** 321: Fettuccine Alfredo Sauce | 405: Creamy Fettuccine Alfredo
46. `/cookbook/images/italian/fresh-pasta-dough.jpg` — **2 rows:** 323: Fresh Pasta Dough | 406: Fresh Egg Pasta Dough
47. `/cookbook/images/italian/italian-seasoning.jpg` — **2 rows:** 325: Italian Seasoning | 407: Italian Herb Seasoning
48. `/cookbook/images/italian/mac-and-cheese.jpg` — **2 rows:** 326: Mac and Cheese | 376: Baked Macaroni and Cheese
49. `/cookbook/images/italian/pizza-dough.jpg` — **2 rows:** 330: Pizza Dough | 409: Classic Pizza Dough
50. `/cookbook/images/italian/pizza-napoletana.jpg` — **2 rows:** 328: Neapolitan Pizza | 408: Neapolitan Pizza (Pizza Napoletana)
51. `/cookbook/images/italian/pizza-sauce.jpg` — **2 rows:** 332: Pizza Sauce | 410: Cooked Italian Pizza Sauce
52. `/cookbook/images/italian/poulet-%C3%A0-la-pizza.jpg` — **2 rows:** 333: Poulet à la Pizza (Chicken Pizza) | 411: Chicken Pizza (Pizza con Pollo)
53. `/cookbook/images/italian/tomato-sauce.jpg` — **2 rows:** 336: Tomato Sauce | 413: Italian Tomato Sauce (Sugo al Pomodoro)
54. `/cookbook/images/mexican/chimichanga.jpg` — **2 rows:** 138: Chimichanga | 415: Chimichangas
55. `/cookbook/images/mexican/entomatado-de-pollo.jpg` — **2 rows:** 343: Entomatado de Pollo (Pollo en Salsa de Tomate) | 416: Entomatado de Pollo (Mexican Chicken in Tomato Sauce)
56. `/cookbook/images/mexican/loaded-nachos.jpg` — **2 rows:** 345: Fully Loaded Nachos | 417: Vegetarian Loaded Nachos
57. `/cookbook/images/mexican/nachos-with-Fresh-tomato-salsa.jpg` — **2 rows:** 352: Nachos with Fresh Tomato Salsa | 420: Nachos with Roasted Tomato Salsa Roja
58. `/cookbook/images/mexican/nachos-with-corn-salsa.jpg` — **2 rows:** 351: Nachos with Corn Salsa | 419: Nachos with Roasted Corn Salsa
59. `/cookbook/images/mexican/paneer-enchiladas.jpg` — **2 rows:** 353: Paneer Enchiladas | 421: Paneer Enchiladas (Mexican-Indian Fusion)
60. `/cookbook/images/mexican/salsa-roja.jpg` — **2 rows:** 140: Salsa Roja (Red Salsa) | 422: Salsa Roja (Roasted Red Salsa)
61. `/cookbook/images/mexican/salsa-verde.jpg` — **2 rows:** 141: Salsa Verde (Green Sauce) | 423: Salsa Verde (Roasted Tomatillo Green Salsa)
62. `/cookbook/images/mexican/sour-cream.jpg` — **2 rows:** 142: Mexican-Sour Cream (Crema Mexicana) | 424: Quick Mexican Crema (Sour-Cream Style)
63. `/cookbook/images/mexican/spicy-beans-with-tortilla-chips.jpg` — **2 rows:** 354: Spicy Beans with Tortilla Chips | 425: Spicy Black Beans with Tortilla Chips
64. `/cookbook/images/nepali/buff-steamed-momo.jpg` — **2 rows:** 143: Buff Steamed Mo:Mo | 356: Buff Steamed Mo:Mo
65. `/cookbook/images/nepali/jhol-momo.jpg` — **2 rows:** 146: Jhol Mo:Mo (Soup Mo:Mo) | 357: Jhol Mo:Mo (Soup Mo:Mo)
66. `/cookbook/images/nepali/ultimate-restaurant-style-chicken-kurkure.jpg` — **2 rows:** 359: Ultimate-Chicken Kurkure | 426: Chicken Kurkure (Breadcrumb-Coated)
67. `/cookbook/images/thai/fresh-thai-spring-rolls.jpg` — **2 rows:** 362: Fresh Thai Spring Rolls | 432: Vietnamese Fresh Spring Rolls (Gỏi Cuốn)
68. `/cookbook/images/thai/gaeng-garee.jpg` — **2 rows:** 363: Yellow Curry Paste (Gaeng Garee) | 428: Thai Yellow Curry Paste (Nam Prik Gaeng Garee)
69. `/cookbook/images/thai/thai-chicken-satay-with-peanut-sauce.jpg` — **2 rows:** 361: Chicken Satay with Peanut Sauce | 427: Thai Chicken Satay with Peanut Sauce
70. `/cookbook/images/thai/tom-yam-kai.jpg` — **2 rows:** 370: Tom Yam Kai—Spicy & Sour Chicken Soup | 430: Tom Yum Gai (Thai Spicy and Sour Chicken Soup)
71. `/cookbook/images/turkish/hunkar-begendi.jpg` — **2 rows:** 371: Hünkar Beğendi | 431: Hünkar Beğendi
72. `/cookbook/images/turkish/iskender-kebab.webp` — **2 rows:** 157: İskender Kebab | 372: İskender Kebab
73. `/cookbook/images/turkish/kunefe.webp` — **2 rows:** 158: Künefe | 373: Künefe

### Next reconciliation rule

Treat every group above as a duplicate group. Compare ingredients, method, cuisine, source identity, editorial state, and application references to determine canonical content and whether an image is incorrectly assigned. Correcting image assignment or merging/deleting records is a separate change and is not authorized by this report alone.


### Ingredient and method comparison across all 73 image groups

A second read-only query compared each row's ordered ingredient text and ordered instruction-step text inside every shared-image group:

- **7 of 73 groups** have identical ordered ingredient text and identical ordered instruction text across all records.
- **64 groups** contain more than one ingredient-text version.
- **66 groups** contain more than one instruction-text version.
- Thus, most same-image groups are not identical recipe-content copies. They remain duplicate records under the user's same-image rule, but many also have a clear content/image-assignment conflict that needs correction rather than a blind merge.
- Examples of severe image/content mismatches include Gai Thod / Khao Soi Kai (IDs 150/364/429), Boondi Raita / Kachumber Salad (59/92), Chicken 65 / Goan Sannas (63/282), Fish Amritsari / Idiyappam (83/283), and Chicken Biryani / Mutton Rogan Josh (64/291).
- The seven groups with identical ingredient and instruction text are the same seven already identified in the repeated-title review: Fish-Flavored Eggplant (31/167), Hot Chili Sauce (33/173), White Gravy (135/311), Buff Steamed Mo:Mo (143/356), Jhol Mo:Mo (146/357), İskender Kebab (157/372), and Künefe (158/373).

Comparison is text-exact after whitespace/case normalization, not semantic recipe equivalence. No database rows were changed.
