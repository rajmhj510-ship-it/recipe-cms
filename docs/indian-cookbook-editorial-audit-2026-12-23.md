# Indian cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 126 individual recipe JSON files in `content/cookbook/data/indian/`.

## Review scope and limits

All 126 individual records were fetched from `main`, read, and parsed as JSON. The editorial pass checked ingredient-to-method alignment, quantities and yields, optional ingredient branches, cooking sequence, temperature and doneness wording, storage guidance, and obvious duplicated or contradictory steps. This is a text-based consistency pass, not a kitchen test, comprehensive regional-authenticity review, nutrition analysis, or visual image approval.

## Correction committed

**Fish Amritsari (ID 494):** Removed a duplicated fish-coating instruction in the “Preparing the Spiced Coating” section. The same action was stated twice in succession. The remaining step still instructs the cook to add the chilled, pre-marinated fish and coat it evenly; the optional refrigerated 10-minute rest remains intact.

The corrected record was fetched again from `main` and parsed successfully as JSON.

## Editorial observations retained for later evidence-based review

- **Chicken Tandoori (ID 491) and Tandoori Chicken (ID 492):** These are two separate marinade formulations (simple yogurt marinade versus two-stage marinade). Keep both as variants unless a deliberate catalogue consolidation is approved.
- **Vegetable Pakoda (Onion, Potato & Spinach) (ID 412) and Vegetable Pakoda (Cabbage, Cauliflower & Carrot) (ID 413):** Distinct vegetable compositions; not duplicates.
- **White Gravy (Shahi/Korma Base) (ID 407) and White Gravy for Paneer or Chicken (ID 521):** Related bases with different ingredient balance and application. Do not merge on title similarity alone.
- **Poriyal (ID 465) and Poriyal (Michelin-Style) (ID 466):** Related preparations, with the latter using a more composed vegetable selection and plating. Confirm catalogue naming and user-facing distinction in a future pass.
- **Dosa (ID 506) and Masala Dosa (ID 505):** Masala Dosa has its own potato filling and a distinct complete assembly; preserve both.
- **Pani Puri (ID 430) and Pani Puri Masala (ID 431):** One is a complete assembled snack recipe; the other is a spice blend/pani preparation. Preserve both.

These are catalogue clarity notes, not proven duplicates or defects. No recipe was deleted, merged, or renamed.

## Files reviewed

1. `advanced-kitchen-king-masala.json`
2. `aloo-chaat.json`
3. `aloo-chop.json`
4. `aloo-dum.json`
5. `aloo-gobi.json`
6. `aloo-matar-bhaji.json`
7. `aloo-paratha.json`
8. `aloo-tikki.json`
9. `badam-barfi.json`
10. `baingan-bharta.json`
11. `balushahi.json`
12. `bengali-chenna-rasgulla.json`
13. `besan-barfi.json`
14. `bhature.json`
15. `boondi-raita.json`
16. `bread-pakoda.json`
17. `brown-gravy.json`
18. `chana-masala.json`
19. `chicken-65.json`
20. `chicken-biryani.json`
21. `chicken-boti-kabab.json`
22. `chicken-chettinad.json`
23. `chicken-curry.json`
24. `chicken-seekh-kabab.json`
25. `chicken-shahi-korma.json`
26. `chicken-shorba.json`
27. `chicken-tandoori.json`
28. `chicken-tikka-masala.json`
29. `chicken-tikka.json`
30. `chicken-vindaloo.json`
31. `chole-bhature.json`
32. `churma-ladoo.json`
33. `classic-bengali-sandesh.json`
34. `classic-chole.json`
35. `coconut-based-gravy.json`
36. `coconut-chutney.json`
37. `curd-rice.json`
38. `dahi-aloo.json`
39. `dal-makhani.json`
40. `dal-tadka.json`
41. `dhaniya-chutney.json`
42. `doodh-barfi.json`
43. `dosa.json`
44. `fish-amritsari.json`
45. `fish-curry.json`
46. `fried-green-chili.json`
47. `gajar-ka-halwa.json`
48. `goan-sannas.json`
49. `gobi-masala.json`
50. `gulab-jamun.json`
51. `hara-bhara-kebab.json`
52. `hyderabadi-dum-biryani.json`
53. `idiyappam.json`
54. `idli.json`
55. `jalebi.json`
56. `jeera-rice.json`
57. `kachumber-salad.json`
58. `kadai-mushroom.json`
59. `kaju-katli.json`
60. `kalakand.json`
61. `kashmiri-pulao.json`
62. `kheer.json`
63. `kopra-paak.json`
64. `kori-gassi.json`
65. `kulfi.json`
66. `lemon-rice.json`
67. `makhani-gravy.json`
68. `malai-kofta-curry.json`
69. `masala-dosa.json`
70. `matar-paneer.json`
71. `medu-vada.json`
72. `mint-chutney.json`
73. `mixed-vegetable-salad.json`
74. `motichoor-ladoo.json`
75. `mulligatawny-soup.json`
76. `mutton-rogan-josh.json`
77. `mysore-pak.json`
78. `nargisi-kofta.json`
79. `neer-dosa.json`
80. `pakoda-onion-base.json`
81. `palak-paneer.json`
82. `paneer-butter-masala.json`
83. `paneer-shami-kebab.json`
84. `paneer-tikka.json`
85. `pani-puri-golgappa.json`
86. `pani-puri-masala.json`
87. `paya-shorba.json`
88. `peda.json`
89. `plain-rice.json`
90. `poriyal-michelin-style.json`
91. `poriyal.json`
92. `pork-vindaloo.json`
93. `puri-bhaji.json`
94. `puri.json`
95. `ragi-mudde.json`
96. `raita.json`
97. `rajma-masala.json`
98. `rasam.json`
99. `rasmalai.json`
100. `rava-coconut-laddu.json`
101. `rava-kesari.json`
102. `red-gravy.json`
103. `reshmi-kabab.json`
104. `sambar.json`
105. `samosa.json`
106. `sandesh.json`
107. `seekh-kebab.json`
108. `shahi-tukda.json`
109. `signature-curry-formula.json`
110. `south-indian-coconut-based-gravy.json`
111. `special-fish-curry.json`
112. `suji-halawa.json`
113. `tandoori-chicken.json`
114. `tomato-chutney.json`
115. `tomato-rice.json`
116. `tomato-shorba.json`
117. `vegetable-cutlets.json`
118. `vegetable-jalfrezi.json`
119. `vegetable-korma.json`
120. `vegetable-pakoda-fritters.json`
121. `vegetable-pakoda.json`
122. `vegetable-pulao.json`
123. `ven-pongal.json`
124. `white-gravy-for-paneer-or-chicken.json`
125. `white-gravy.json`
126. `yellow-gravy.json`

## Follow-up and limits

- Actual yields, textures, fermentation windows, frying performance, and regional technique were not kitchen-tested.
- Food-safety and storage wording should be reviewed against current authoritative guidance during the final cross-cuisine pass.
- No image paths or physical image assets were changed.
- Run repository-wide cookbook validation, index audit, editorial audit, and relevant tests from a clean checkout after the cuisine batches are integrated.

## Change-control summary

Only the duplicate instruction removal in Fish Amritsari (ID 494) and this audit record are part of this Indian batch. No recipes were added, deleted, merged, or assigned new IDs.


## Source-backed regional technique follow-up (2026-12-28)

**Fish Amritsari (ID 494):** Rechecked the current recipe against the Food Safety and Standards Authority of India's *Eat Right India Thali* food vocabulary, Sanjeev Kapoor's Punjabi Amritsari Fish recipe, and Chef Kunal Kapur's Amritsari Fish Fry method.

- The FSSAI reference identifies Amritsari Machali as batter-fried fish seasoned with ajwain and served with chutney and lemon.
- Sanjeev Kapoor's recipe uses fish, gram flour, ajwain, ginger-garlic, chilli, yogurt, and egg in a coating, followed by deep-frying.
- Chef Kunal Kapur describes a notably light besan coating with ajwain, hing, and chilli, and a two-stage fry for a crisp exterior and juicy fish.
- The current catalogue recipe includes fish, besan, ajwain, ginger-garlic, chilli, and deep-frying, plus coriander, garam masala, cornflour, and baking soda. It uses a thicker batter and single fry, and omits hing/yogurt/egg. These are formulation differences, not evidence that the recipe method is internally broken; multiple documented formulations exist.
- The existing 15-minute first marinade is refrigerated, the optional coated-fish rest is refrigerated, and the method specifies a 63°C internal endpoint. No recipe edit is justified by this comparison. Keep the existing variant rather than copying one chef's formula as the only authentic version.

Sources:
- FSSAI, *Eat Right India Thali*, “Food Vocabulary of Punjab”: https://fssai.gov.in/docs/knowledge-hub/books/Eat-Right-India-Thali-English.pdf
- Sanjeev Kapoor, “Amritsari Fish”: https://www.sanjeevkapoor.com/Recipe/Amritsari-Fish.html
- Chef Kunal Kapur, “Amritsari Fish Fry”: https://www.chefkunalkapur.com/recipe/amritsari-fish-fry/

No recipe data, index, image, or image path was changed in this follow-up.

## Additional corrections committed (2026-12-23)

The following four corrections were made after the initial review notes above:

| Recipe | Correction | Reason |
| --- | --- | --- |
| Fish Amritsari (ID 494) | Required refrigeration during the raw-fish marinade and any additional coated-fish rest. | Seafood must be marinated under refrigeration, not at room temperature. |
| Paya Shorba (ID 428) | Corrected the serving-step typo from “Paya Sorba” to “Paya Shorba.” | Dish-name consistency. |
| Poriyal (Michelin-Style) (ID 466) | Replaced “dry pan” with “hot pan” in the bell-pepper step, which also specifies measured coconut oil. | Removes a direct method contradiction. |
| Tandoori Chicken (ID 492) | Added the missing step to add and coat the chicken in the second yogurt-spice marinade before refrigerating it. | The previous method prepared the second marinade but never applied it to the chicken. |

All four updated recipe files were fetched again from `main` and parsed successfully as JSON.

FoodSafety.gov guidance says seafood and other perishable foods should be marinated in the refrigerator, not on the counter: https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety . USDA FSIS also states that food should always be marinated in the refrigerator: https://usda.azureedge.us/about-usda/news/press-releases/2025/06/30/stars-stripes-and-safe-bites .

## Additional catalogue naming note

- **Restaurant-Style Mushroom Masala with Matar (ID 524), rechecked 2026-12-28:** The recipe title, description, ingredients, and method consistently describe a mushroom-and-pea curry; the Indian cuisine index correctly mirrors the title and points to `data/indian/signature-curry-formula.json` and `/cookbook/images/indian/signature-curry-formula.jpg`. The generic filename/image basename is stale naming, not a content mismatch. The cooking sequence is internally aligned: cook the onion-tomato masala, incorporate curd/cashew, simmer peas, then add mushrooms briefly. Keep the existing source path and image unchanged pending a deliberate slug/asset migration that updates all references together.


## Source-backed technique follow-up — Aloo Paratha (ID 509, 2026-12-28)

Compared the current Aloo Paratha record with documented methods from Rohit Ghai (Great British Chefs), Tarla Dalal, Ranveer Brar, and additional Indian recipe references.

- The catalogue's whole-wheat dough, 20–30 minute rest, boiled and mashed potato filling, sealed-stuffing method, gentle rolling to a 6–7 inch round, and tawa cooking with ghee/oil until golden spots appear are consistent with the established technique.
- The current recipe's cumin, garam masala, turmeric, chilli, ginger, coriander, and optional onion form a plausible variation. Published versions differ: some include amchur, ajwain, anardana, coriander seed, kasuri methi, or mint; some cook the onion/spice filling before stuffing, while others mix it raw. These variations do not establish an error in this recipe.
- The current instruction to use only 1–2 tbsp filling is conservative compared with references using 2–3 tbsp or a larger potato portion, but the catalogue also specifies medium parathas and warns against tearing during rolling. Without a tested target diameter/filling weight, do not arbitrarily increase the quantity.
- The recipe's dry-tawa first cook followed by fat application to both sides and continued turning is consistent with documented approaches. Its advice to moderate heat so the centre cooks before the exterior scorches is useful.
- No source-backed contradiction requiring a recipe edit was found. Keep the recipe and image unchanged.

Sources:
- Rohit Ghai, Great British Chefs, “Aloo Paratha”: https://www.greatbritishchefs.com/recipes/aloo-paratha-recipe
- Tarla Dalal, “Aloo Paratha” (verified channel recipe description): https://www.youtube.com/watch?v=7jGvl1lXJMg
- Ranveer Brar, “Easy Aloo Paratha”: https://ranveerbrar.com/recipes/aloo-paratha/
- Swasthi's Recipes, “Aloo Paratha Recipe”: https://www.indianhealthyrecipes.com/aloo-paratha/

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Chana Masala (ID 472, 2026-12-28)

Compared the current recipe with Food Network Kitchen's Nidhi Jalan recipe, Dassana's Punjabi-style Chana Masala, and Chef Sanjyot Keer's dhaba-style Chana Masala.

- Overnight-soaked dried kabuli chana, cooking until fully tender, an onion/ginger/garlic/tomato masala, simmering with reserved chickpea liquid, and finishing with tangy amchur or citrus are all supported by the references.
- Tea and black cardamom both appear in documented chickpea preparations, but they are not interchangeable for the same purpose: tea is used to deepen colour, while black cardamom contributes a smoky, aromatic note.
- Corrected the ingredient wording to distinguish the optional tea bag (for deeper colour) from optional black cardamom (for aroma). The recipe structure and quantities otherwise remain unchanged.
- Pressure-cooker timing is intentionally described as variable by chickpea age and cooker; the stovetop method gives a longer fallback. The recipe's slow onion-tomato bhunao and final simmer are consistent with the references.
- The selected ground-spice blend is one of several valid formulations; other documented versions add anardana, hing, kasuri methi, or whole spices. No need to replace the current blend.

Sources:
- Food Network Kitchen, Nidhi Jalan, “Chana Masala”: https://www.foodnetwork.com/recipes/food-network-kitchen/chana-masala-9614666
- Dassana's Veg Recipes, “Chana Masala Recipe (Authentic North Indian Style)”: https://www.vegrecipesofindia.com/chana-masala-recipe/
- Chef Sanjyot Keer / Your Food Lab, “Dhaba Style Chana Masala”: https://www.youtube.com/watch?v=RXZsDHKlVGw

No image, image path, recipe identity, yield, or cooking sequence was changed.


## Food-safety correction — Dal Makhani (ID 471, 2026-12-28)

A source-backed safety review found that the stovetop fallback previously instructed readers to simmer dried kidney beans without explicitly requiring the vigorous initial boil recommended for red kidney beans. Health Canada advises soaking dried red kidney beans, discarding the soak water, and boiling vigorously in fresh water for at least 10 minutes; the Hong Kong Centre for Food Safety likewise warns that low-temperature cooking may not destroy phytohaemagglutinin and specifically notes additional care at high altitude, where the boiling point is lower.

The method now separates pressure-cooker and stovetop paths. The stovetop path explicitly requires a vigorous rolling boil for at least 10 minutes before the long simmer; the recipe also directs high-elevation cooks to use a pressure cooker according to its manufacturer's instructions rather than relying on a lower-temperature stovetop boil. It reiterates that kidney beans must be fully tender and must not be cooked solely in a low-temperature slow cooker. The pressure-cooker path remains governed by the appliance instructions and a full-tenderness check.

Sources:
- Health Canada, “Lectins in Dry Legumes”: https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/chemical-contaminants/natural-toxins/lectins-legumes.html
- Hong Kong Centre for Food Safety, “Phytohaemagglutinin Poisoning”: https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fsf_208_01.html
- Hong Kong Centre for Food Safety, “Low-temperature Slow-cooking Not for Beans” (2026): https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fse_202602.html

The recipe identity, ingredients, yield, and image are unchanged; only the kidney-bean cooking safety instructions were clarified.


## Food-safety correction — Rajma Masala (ID 469, 2026-12-28)

A follow-up safety check found the same omission previously corrected in Dal Makhani: the stovetop kidney-bean method said to simmer until tender but did not specify the vigorous initial boil. Updated the method to distinguish pressure-cooker and stovetop paths. The stovetop method now requires a vigorous rolling boil in fresh water for at least 10 minutes before the longer simmer; at high elevations where water boils below 100°C, the recipe directs cooks to use a pressure cooker according to its manufacturer's instructions rather than relying on the stovetop boil-and-simmer method alone. It also warns against serving firm/undercooked beans and against relying solely on a low-temperature slow cooker.

This follows Health Canada guidance on lectins in dry legumes and Hong Kong Centre for Food Safety guidance on phytohaemagglutinin, low-temperature cooking and high-altitude conditions:
- https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/chemical-contaminants/natural-toxins/lectins-legumes.html
- https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fsf_208_01.html
- https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fse_202602.html

The ingredient list, yield, recipe identity, masala method, and image remain unchanged.


## Source-backed technique follow-up — Tandoori Chicken (ID 492, 2026-12-28)

Compared the catalogue's two-stage tandoori chicken method with Hari Ghotra's family-region account and recipe, MasterChef Pankaj Bhadouria's two-stage preparation, Sanjeev Kapoor Khazana's recipe, and the Singapore Health Promotion Board recipe developed with Chef Sakthivel Karrupaiah.

- The first salt/acid rub followed by a thick yogurt-spice marinade is a documented traditional approach. Hari Ghotra explicitly describes a distinct two-stage marinade; other chefs use the same core combination of yogurt, ginger, garlic, Kashmiri chilli, mustard oil, garam masala and fenugreek.
- Deep slits, hung curd, mustard oil, Kashmiri chilli, kasuri methi, skewering, high-heat cooking and a charred finish are all consistent with documented preparations. Marinade duration and exact spice proportions vary substantially; the catalogue's refrigerated 6–8 hour second marinade is a reasonable longer-marination version.
- Tandoor, oven, and grill methods are separated rather than pretending their cooking times are interchangeable. All paths require a measured 74°C internal temperature; the recipe correctly warns that surface colour is not a reliable doneness test.
- Raw chicken remains refrigerated during both marinade stages. No unsafe room-temperature marination instruction was found. The optional smoked-paprika variation is clearly labelled as a variation, not a defining traditional ingredient.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- Hari Ghotra, “Tandoori Chicken”: https://www.harighotra.co.uk/indian-recipes/courses/mains/tandoori-chicken
- MasterChef Pankaj Bhadouria, “Tandoori Chicken without Tandoor or Oven”: https://www.youtube.com/watch?v=SE0y69w9cWE
- Sanjeev Kapoor Khazana, “Tandoori Chicken”: https://www.youtube.com/watch?v=qh5WFrZN5Cs
- Singapore Health Promotion Board / Singapore Heart Foundation, “Tandoori Chicken”: https://syn-p-001.sitecorecontenthub.cloud/api/public/content/cbe0acb09ffe49abb1b3c18a9f78a195?v=cd43db29#page=15

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Chicken Tikka (ID 419, 2026-12-28)

Compared the catalogue's boneless chicken tikka with MasterChef Pankaj Bhadouria's tandoori chicken tikka, Mrs Balbir Singh's chicken tikka skewers, Maunika Gowardhan's published tandoori chicken tikka method, and other established skewered-chicken preparations.

- Boneless chicken cut into roughly 2-inch pieces, thick yogurt/hung curd, ginger-garlic, Kashmiri chilli, cumin, coriander, garam masala, mustard oil, lemon, and kasuri methi are all consistent with documented Indian tikka preparations.
- The catalogue's two-stage salt/lemon/ginger-garlic rub followed by a yogurt-spice marinade is a deliberate variation; many references use one combined marinade or shorter marination. The catalogue keeps raw chicken refrigerated throughout and does not rely on room-temperature marination.
- Leaving small gaps between skewered pieces supports even cooking. Oven, tandoor and grill are presented as alternatives, with an approximate time subordinated to the measurable 74°C/165°F endpoint. This is preferable to treating the clock or char as proof of doneness.
- Thigh meat, thick yogurt, and a brief rest are sensible for juiciness. Garnishes and serving with chutney, lemon and onion are consistent with the references.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- MasterChef Pankaj Bhadouria, “Tandoori Chicken Tikka”: https://www.pankajbhadouria.com/tandoori-chicken-tikka
- Mrs Balbir Singh, “Chicken Tikka Skewers”: https://mrsbalbirsingh.com/blogs/recipes/mrs-balbir-singhs-chicken-tikka-skewers
- Maunika Gowardhan, “How to make tandoori chicken tikka”: https://www.the-independent.com/life-style/food-and-drink/chicken-tikka-recipe-tandoori-maunika-gowardhan-b2340351.html
- Skinnytaste, “Chicken Tikka Kebab”: https://www.skinnytaste.com/chicken-tikka-kebab/

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Chicken Tikka Masala (ID 486, 2026-12-28)

Compared the recipe's separate charred chicken tikka and tomato-onion cream gravy with Chef Sanjyot Keer's Your Food Lab restaurant-style method, Andy Cooks' published recipe, Swasthi's Recipes, and Great British Chefs.

- The two-component structure—yogurt-spiced chicken cooked separately, then briefly folded into a rich tomato-based gravy—is the defining technique in the references and in the catalogue record.
- The catalogue's boneless thigh meat, thick yogurt, ginger-garlic, lemon, Kashmiri chilli, mustard oil, cumin/coriander/garam masala, and high-heat char are well supported. Its tomato purée plus tomato paste, onion, cream, butter/ghee, optional cashew paste and kasuri methi form a coherent restaurant-style gravy. Published recipes vary between smooth makhani bases, onion-tomato masala, cashew-thickened sauce, and combinations of these; the current version is a valid formulation rather than an inconsistency.
- The chicken is cooked separately to 74°C before it enters the gravy, and the final simmer is deliberately brief. This prevents the common ambiguity of partially cooking chicken in one stage and assuming the gravy will finish it safely.
- Ingredient alternatives for ghee versus neutral oil/butter are clearly stated; the method accounts for the separate butter addition. No arithmetic or ingredient-use discrepancy was found.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Chicken Tikka Masala Restaurant Style”: https://www.youtube.com/watch?v=wm5vqZcl8BQ
- Andy Cooks, “Chicken Tikka Masala”: https://www.andy-cooks.com/blogs/recipes/chicken-tikka-masala
- Swasthi's Recipes, “Chicken Tikka Masala”: https://www.indianhealthyrecipes.com/chicken-tikka-masala/
- Great British Chefs, “Chicken Tikka Masala”: https://www.greatbritishchefs.com/recipes/chicken-tikka-masala-recipe

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Chicken Biryani (ID 489, 2026-12-28)

Compared the catalogue's chicken-and-rice layering method with Chef Sanjyot Keer's Your Food Lab dum biryani, Swasthi's documented distinction between kacchi and pakki dum methods, Ministry of Curry's sealed-pot dum method, and a culinary-hospitality journal's description of Hyderabadi biryani variants.

- The catalogue follows a pakki-style approach: chicken is marinated and partly cooked first, rice is parboiled separately, then both are layered and finished under sealed dum. This is a recognized method and should not be confused with kacchi biryani, where raw marinated chicken and partially cooked rice cook together during dum.
- Aged basmati, 30-minute soaking, whole-spice rice water, 70%-cooked grains, fried onions, mint, coriander, saffron milk, ghee, optional kewra/rose water, a sealed pot, low heat and a short rest are all consistent with published dum-biryani methods. Rice parboiling percentages and dum durations vary with the rice and vessel.
- The chicken is intentionally not fully cooked during the initial masala stage, but the recipe explicitly requires the thickest pieces to reach 74°C/165°F during final dum before serving. This is the correct control point; the estimate is not presented as a substitute for temperature verification.
- The method uses the same pot for chicken masala and layering, while the rice is boiled separately. It warns not to taste rice after contact with raw-chicken utensils and keeps chicken refrigerated during marination. No unsafe handling instruction was found.
- The 25–30 minute dum estimate is appropriately conditional on checking both chicken temperature and rice tenderness, with instructions to continue covered if needed. No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Chicken Dum Biryani”: https://www.youtube.com/watch?v=rtR9T850vfU
- Swasthi's Recipes, “Chicken Dum Biryani”: https://www.indianhealthyrecipes.com/chicken-dum-biryani/
- Ministry of Curry, “Chicken Dum Biryani”: https://ministryofcurry.com/chicken-biryani/comment-page-1/
- Indian Journal of Hospitality Management, “Types of Hyderabadi Chicken Dum Biryani”: https://www.ihmahmedabad.com/downloads/ihmaJournals/2022_vol4_issue1_Dekho%20Apna%20Desh%20Campaign%2C%20IHMA%20Golden%20Jubilee.pdf#page=59

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Chicken Curry (ID 485, 2026-12-28)

Compared the catalogue's home-style bone-in chicken curry with Sanjeev Kapoor Khazana's home-style chicken curry, Swasthi's Recipes, Khin's Kitchen's murgh masala, and BBC Radio Scotland's North Indian home-style chicken curry.

- Yogurt/spice marination, bone-in chicken, browned onion, ginger-garlic, tomato, turmeric, chilli, coriander, cumin and garam masala are all represented in the reference preparations. The catalogue's separate marinade and curry-base seasoning is a valid layered seasoning approach, not an accidental duplicate.
- The sequence of deeply browning onions, cooking ginger-garlic, reducing tomato, briefly blooming ground spices, then simmering the marinated chicken in stock/water is coherent and consistent with home-style curry techniques. References differ on whether spices go into the onion base before tomato or after it, and whether yogurt is used in the marinade or gravy.
- The instruction to add enough liquid for a simmering gravy rather than automatically covering the chicken helps avoid a thin sauce; turning the pieces and checking the thickest part at 74°C gives a clear safety endpoint. The method does not rely on a fixed 20-minute time for bone-in pieces.
- Garam masala and ginger-garlic each appear in both marinade and curry base, and each use is explicitly represented in the ingredient groups. Kasuri methi and optional cream/coconut milk are clearly finishing choices.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- Sanjeev Kapoor Khazana, “Home Style Chicken Curry”: https://www.youtube.com/watch?v=C7ESrvWtevs
- Swasthi's Recipes, “Chicken Curry”: https://www.indianhealthyrecipes.com/chicken-curry/
- Khin's Kitchen, “Murgh Masala (Chicken Masala)”: https://khinskitchen.com/murgh-masala-chicken-masala/
- BBC Radio Scotland, “North Indian home style Chicken curry”: https://downloads.bbc.co.uk/radioscotland/recipes/wk04indian_curry.pdf

No recipe JSON, index, image, or image path was changed in this follow-up.


## Regional identity follow-up — Chicken Chettinad (ID 401, 2026-12-28)

Compared the catalogue's freshly roasted spice-and-coconut paste method with Alfred Prasad's Great British Chefs recipe, Chef Varun Inamdar's Get Curried preparation, Sashi Recipes' Chettinad version, and Chettinad-focused references.

- The central technique is represented: dry-roast whole coriander, cumin, fennel, pepper and dried red chillies; roast coconut separately or with the spices; grind to a paste with ginger/garlic; then cook with onion, tomato, curry leaves and bone-in chicken.
- Coconut oil, fresh coconut, curry leaves, fennel, black pepper and roasted whole spices are characteristic components across the references. The catalogue's 2 tbsp coconut and 5–6 peppercorns make this a comparatively restrained, lighter spice-paste formulation. Other published Chettinad versions use substantially more pepper, coconut, shallots, and/or additional spices such as kalpasi, star anise, poppy seed and mace. This variation does not by itself prove a defect, but the pepper quantity is notably mild relative to the dish's regional reputation.
- The recipe explicitly labels poppy seeds optional, uses fresh coconut, and gives a clear low-heat roasting warning to prevent bitter/scorched spices. It keeps the chicken on a temperature-based endpoint of 74°C rather than relying only on the estimated 25–35 minutes.
- No forced recipe change was made. The existing pepper level should remain a documented mild house variation unless a deliberate regional-strength revision is approved; preserve the image and recipe identity.

Sources:
- Alfred Prasad, Great British Chefs, “Chettinad Chicken Curry”: https://www.greatbritishchefs.com/recipes/chettinad-chicken-curry
- Chef Varun Inamdar / Get Curried, “Chettinad Chicken”: https://www.youtube.com/watch?v=zVYa0abkdkE
- Sashi Recipes, “Chettinad Chicken Curry”: https://www.sashirecipes.com/chettinad-chicken-curry.html
- Raksha's Kitchen, “Chicken Chettinad”: https://www.rakshaskitchen.com/chicken-chettinad/

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Paneer Butter Masala (ID 480, 2026-12-28)

Compared the catalogue's restaurant-style paneer butter masala with Chef Sanjyot Keer's Your Food Lab hotel-style preparation, Chef Neha Deepak Shah's restaurant-style method, Dassana's Veg Recipes, and Sandhya's Kitchen.

- The tomato, onion, cashew and butter/cream gravy; soaking and blending cashews; cooking tomato until its raw flavour is gone; straining for a smooth restaurant texture; and finishing with paneer, garam masala and crushed kasuri methi are all supported by the references.
- Paneer treatment varies: some chefs briefly sauté it, others soak it in warm water, and some add it directly. The catalogue makes sautéing optional and advises against hard frying; it also provides a hot-water softening tip for firm paneer. These are compatible choices.
- The method's cooling step before blending, small-batch/steam-vent caution, fine-sieve step, gradual water adjustment and gentle post-cream heat are sound practical instructions.
- Onion quantity, tomato-to-cashew ratio, spice levels and whether the base is cooked as a paste or chopped mixture vary between restaurant and home formulations. The current 250 g paneer / 3 tomatoes / ¼ cup cashews / ½ cup cream formulation is internally coherent; no adjustment is justified from source comparison alone.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Paneer Butter Masala — Hotel Style”: https://www.youtube.com/watch?v=bUounn_Bmy4
- Chef Neha Deepak Shah, “Paneer Butter Masala: Restaurant-Style”: https://www.youtube.com/watch?v=_jDIZy8cdbY
- Dassana's Veg Recipes, “Paneer Butter Masala”: https://www.vegrecipesofindia.com/paneer-butter-masala/
- Sandhya's Kitchen, “Restaurant-Style Paneer Butter Masala”: https://sandhyahariharan.co.uk/restaurant-style-paneer-butter-masala/

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Palak Paneer (ID 479, 2026-12-28)

Compared the catalogue's spinach blanching, onion-tomato masala, paneer handling and finishing with MasterChef Pankaj Bhadouria, Chef Ranveer Brar, Dassana's Veg Recipes and Swasthi's Recipes.

- Briefly blanching spinach and immediately cooling it in cold/ice water to preserve colour is consistently supported. The catalogue's 1–2 minute blanch is at the shorter end of documented 1–4 minute methods, but remains plausible for chopped leaves and helps avoid overcooking.
- A separately cooked onion-tomato masala combined with spinach purée is a recognized North Indian restaurant/home-style formulation. Some references blend spinach with aromatics directly or use a simpler tomato-onion base; these are variants, not contradictions.
- The short final spinach simmer and brief paneer warming help preserve colour and paneer texture. Optional gentle paneer sauté, cream/yogurt finish, lemon adjustment and a butter/ghee finish are all within documented practice.
- The recipe includes an ice-cold-water step, drains and squeezes excess spinach water, avoids hard boiling after dairy is added, and warns against overcooking the greens. No source-backed safety or technique defect was found.
- No recipe edit is justified. Preserve the recipe and image.

Sources:
- MasterChef Pankaj Bhadouria, “Dhaba Style Palak Paneer”: https://www.youtube.com/watch?v=x7iuxh9-aHs
- Chef Ranveer Brar, “Palak Paneer”: https://www.youtube.com/watch?v=5lVLxEr_qgM
- Dassana's Veg Recipes, “Palak Paneer”: https://www.vegrecipesofindia.com/palak-paneer/
- Swasthi's Recipes, “Palak Paneer”: https://www.indianhealthyrecipes.com/palak-paneer-recipe-easy-paneer-recipes-step-by-step-pics/

No recipe JSON, index, image, or image path was changed in this follow-up.


## Source-backed technique follow-up — Chicken 65 (ID 495, 2026-12-28)

Compared the catalogue's restaurant-style boneless Chicken 65 with Chef Ranveer Brar's Buhari-inspired recipe, Chef Sanjyot Keer's Your Food Lab recipe, Atul Kochhar's 2026 recipe, SBS Food's Chennai-origin recipe and Swasthi's restaurant-style method.

- The catalogue's boneless thigh pieces, yogurt, ginger-garlic, Kashmiri chilli, curry leaves, rice flour/cornflour coating and final garlic-green-chilli-curry-leaf tempering match common contemporary restaurant-style preparations. Published versions vary on egg/egg white, flour ratios, vinegar/lemon, and whether the coating is a separate dredge or mixed into the marinade; the current formulation is a legitimate variant.
- The 175–180°C oil target is a reasonable hot-frying range. Batch frying avoids crowding and the wire-rack rest supports crispness. The final 30–40 second high-heat toss is deliberately brief so the crust is not simmered in sauce.
- The recipe's measured 74°C endpoint is consistent with official poultry guidance. It correctly does not use golden colour or the 4–6 minute estimate as the sole doneness test. The raw chicken remains refrigerated during both short and extended marination, and cooked chicken is kept separate from raw utensils/marinade.
- Chicken 65 is associated with Chennai and Buhari Hotel, but the recipe is explicitly a restaurant-style contemporary formulation rather than a claim to reproduce one canonical original. No source-backed defect requiring an edit was found.
- No recipe JSON, index, image, or image path was changed.

Sources:
- Chef Ranveer Brar, “Chicken 65”: https://www.youtube.com/watch?v=DZtqRaHYsf8
- Chef Sanjyot Keer / Your Food Lab, “Chicken 65”: https://www.youtube.com/watch?v=_c6LkHxaSec
- Atul Kochhar, “Chicken 65”: https://atulkochhar.com/chicken-65-indian-recipe-atul-kochhar/
- SBS Food, “Chicken 65”: https://www.sbs.com.au/food/recipe/chicken-65/ar0lkwr3s
- Swasthi's Recipes, “Chicken 65”: https://www.indianhealthyrecipes.com/chicken-65-recipe-no-egg-restaurant-style-chicken-recipes/
- FoodSafety.gov, “Safe Minimum Internal Temperatures”: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures


## Source-backed technique and naming follow-up — Fish Curry (ID 496, 2026-12-28)

Compared the catalogue's general Indian coconut-milk fish curry with Kerala Tourism's Malabar Fish Curry, Kannamma Cooks' Kerala fish curry, Nigella Lawson's Kerala fish curry, the Kerala recipe by Chef Aswini Geetha Gopalakrishnan published by Onmanorama, and other South Indian coconut-fish preparations.

- The staged method—briefly seasoning the fish, cooking an onion/tomato/ginger/garlic masala, blooming ground spices, loosening with stock/water and coconut milk, then gently poaching fish in the finished gravy—is coherent. The 63°C endpoint is the accepted FDA-style minimum for finfish; the fish is not boiled vigorously and is turned minimally to keep pieces intact.
- Coconut milk, tomato, ginger, chilli, coriander, cumin, mustard/fenugreek seasoning and a short final fish cook appear in several coastal South Indian/Kerala variants. Kerala/Malabar sources more typically use coconut oil, curry leaves and a distinct souring ingredient such as kodampuli/tamarind; the catalogue instead uses mustard oil as an option, has no curry leaves or tamarind, and finishes with lemon. These are meaningful regional-style differences.
- The title and description deliberately say only “Indian-style” and do not claim Kerala, Malabar, Bengali, or another specific regional identity. The current formula is best treated as a general home-style coconut fish curry, not labelled as a canonical regional preparation. No change is required unless a future editorial pass intentionally assigns and reconstructs a regional style.
- The recipe correctly identifies firm white-fish options, gives a 4 cm cut size, keeps the marinade brief and refrigerated, and uses a thickness-dependent cooking estimate subordinate to the 63°C endpoint. Its mustard-oil heating warning is sensible; vegetable oil is provided as an alternative.
- No recipe JSON, index, image, or image path was changed.

Sources:
- Kerala Tourism, “Malabar Fish Curry,” *Chasing the Flavours of Malabar*: https://www.keralatourism.org/images/ebooks/pdf/chasingtheflavoursofmalabar.pdf#page=37
- Kannamma Cooks, “Kerala Fish Curry Recipe”: https://www.kannammacooks.com/kerala-fish-curry-recipe/
- Nigella Lawson, “Kerala Fish Curry”: https://www.nigella.com/recipes/kerala-fish-curry
- Onmanorama, Chef Aswini Geetha Gopalakrishnan, “Tamarind-coconut fish curry”: https://www.onmanorama.com/food/recipe/2019/02/28/tamarind-coconut-fish-curry-recipe.amp.html
- FDA, “Safe Food Handling”: https://www.fda.gov/food/buy-store-serve-safe-food/safe-food-handling


## Regional identity follow-up — Chicken Vindaloo (ID 490, 2026-12-28)

Compared the catalogue's chicken adaptation with Maunika Gowardhan's Goan Pork Vindaloo, Archana's Kitchen's Goan Chicken Vindaloo, ItsGoa's chicken and pork versions, the Goan Association of Victoria recipe book, and America's Test Kitchen's history/technique overview.

- The defining vindaloo profile is present: vinegar-led acidity, dried red chillies, garlic, ginger, cumin, pepper and warm whole spices. The vinegar marinade is refrigerated, and the chicken is simmered until the thickest pieces reach 74°C.
- The recipe is explicitly titled “Chicken Vindaloo (Goan-Style)” and its description accurately calls it a Goan-inspired adaptation of the pork vindaloo tradition. This is important: chicken versions are adaptations, while pork remains the historically rooted form. The wording does not falsely claim to be the original pork preparation.
- Onion and tomato appear in several documented Goan chicken adaptations, including recipes published by Archana's Kitchen and ItsGoa. Other traditional pork versions rely more heavily on the vinegar-spice paste and may use little or no tomato. The optional coconut is a house variation, not a defining vindaloo ingredient.
- The catalogue's masala roasts the dried chillies and spices before grinding with tomato, optional coconut and water. This is a different but documented contemporary home-style sequence; it does not undermine the dish's vinegar/chilli/garlic identity. The 2–3 hour marinade is shorter than some pork preparations but reasonable for chicken pieces.
- No source-backed defect requiring a recipe edit was found. Preserve recipe identity and image; do not relabel it as canonical pork vindaloo or silently remove the onion/tomato adaptation.

Sources:
- Maunika Gowardhan, “Goan Pork Vindaloo”: https://maunikagowardhan.co.uk/cook-in-a-curry/curry-trail-of-a-goan-pork-vindaloo/
- Archana's Kitchen, “Goan Chicken Vindaloo”: https://www.archanaskitchen.com/recipe/goan-chicken-vindaloo-recipe
- ItsGoa, “Goan Chicken Vindaloo”: https://itsgoa.com/food/goan-chicken-vindaloo-greatcurryrecipes
- Goan Association of Victoria, “Goan Cooking Recipe Book,” Pork Vindalho: https://www.goav.org.au/documents/Goan%20Cooking%20Recipe%20Book-%202010.pdf
- America's Test Kitchen, “The Original Vindaloo”: https://www.americastestkitchen.com/articles/2188-the-original-vindaloo

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Chicken Shahi Korma (ID 484, 2026-12-28)

Compared the catalogue's Mughlai-style chicken shahi korma with Sanjeev Kapoor Khazana's Shahi Murgh Korma, Swasthi's Shahi Korma and Chicken Korma, the Houston Chronicle's restaurant recipe from Kaiser Lashkari of Himalaya Restaurant, and other Mughlai korma references.

- Yogurt-marinated bone-in chicken, ghee, whole cardamom/clove/cinnamon, browned onion, cashew and melon-seed paste, cream, saffron and rose/kewra aromatics are all documented in shahi/Mughlai korma formulations.
- The catalogue's sequence of browning onions, adding chicken and spices, then enriching with nut paste and dairy is a valid braised korma approach. Other recipes blend the browned onions into a paste before adding them, or add yogurt directly during cooking; these are technique variants.
- Nut/seed choices vary between cashew, almond, poppy seed and melon seed. The catalogue's optional melon seeds and cashew base are coherent. Rose water is optional and the chef tip warns to use it sparingly; saffron milk is explicitly reserved from the measured milk, so ingredient accounting is consistent.
- The gravy is simmered gently while the thickest chicken pieces are checked to 74°C; adding hot water if the nut paste thickens too early is practical. The final saffron/rose-water addition is brief and does not require vigorous boiling.
- The recipe is appropriately framed as Mughlai-style and shahi, rather than claiming one fixed court recipe. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sanjeev Kapoor Khazana, “Shahi Murgh Korma”: https://www.youtube.com/watch?v=bPMYQTQLZho
- Swasthi's Recipes, “Shahi Korma”: https://www.indianhealthyrecipes.com/shahi-korma/
- Swasthi's Recipes, “Chicken Korma”: https://www.indianhealthyrecipes.com/chicken-korma-recipe/
- Houston Chronicle, Kaiser Lashkari of Himalaya Restaurant, “Mughlai Chicken Korma”: https://www.houstonchronicle.com/lifestyle/article/Recipe-Kaiser-Lashkari-s-Mughlai-Chicken-Korma-15681409.php
- BonG Eats, “Mughlai Chicken Korma”: https://www.bongeats.com/recipe/mughlai-chicken-korma/

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Chicken Shorba (ID 427, 2026-12-28)

Compared the catalogue's bone-in chicken broth with Sanjeev Kapoor's Chicken Shorba, Nish Kitchen's spiced Chicken Shorba, Murgh Ka Shorba references and additional Indian soup preparations.

- Bone-in chicken, water/broth, onion, ginger, garlic, cumin, pepper, coriander and a bright lemon finish are consistent with published chicken shorba preparations. Tomato and optional green chilli are also used in several home-style versions.
- The catalogue's method builds flavour by searing the chicken and aromatics first, then simmering in water and shredding the cooked meat back into the broth. Other versions make a separate strained bone stock or use a coriander-herb paste; these are different but compatible shorba approaches.
- The 6 cups water for 500 g bone-in chicken creates a relatively light broth, consistent with the description's instruction to adjust water for a lighter or more concentrated soup. The recipe does not thicken the soup with flour or dairy, so its clear, light style is distinct from richer restaurant shorba formulations.
- The simmer is time-estimated but subordinated to a 74°C thickest-piece endpoint and tenderness; chicken is removed only after it is cooked. Cooling enough to handle before shredding and returning to the broth is practical. Lemon is added at the end to preserve brightness.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sanjeev Kapoor, “Chicken Shorba”: https://www.sanjeevkapoor.com/Recipe/chicken-shorba-8714918
- Nish Kitchen, “Chicken Shorba | Spiced Chicken Soup”: https://nishkitchen.com/chicken-shorba-spiced-chicken-soup/
- Tina's Kitchen Diaries, “Chicken Shorba”: https://tinaskitchendiaries.com/chicken-shorba/
- Hindustan Times, “Murgh Ka Shorba”: https://www.hindustantimes.com/lifestyle/recipe/murgh-ka-shorba-recipe-a-protein-rich-indian-bone-broth-chicken-soup-for-winter-days-101765520444078.html

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Chicken Boti Kabab (ID 423, 2026-12-28)

Compared the catalogue's boneless chicken boti kabab with NDTV Food's Chicken Boti Kebab, Spoons of Flavor, Epicurious' Shayma O. Saadat chicken boti kebabs, and other grilled boti preparations.

- Boneless thigh cubes, thick yogurt/hung curd, ginger-garlic, Kashmiri chilli, cumin, coriander, garam masala, mustard oil and roasted gram flour are all documented boti-kebab ingredients. Cream and the catalogue's two-stage lemon/chilli then yogurt-spice marinade create a richer house formulation; they do not conflict with the dish's identity.
- The recipe's 1½-inch cubes, 4-hour refrigerated marinade, skewer grilling and oven/tandoor alternatives are coherent. The 74°C endpoint is explicit in every cooking path and is more reliable than the estimated minutes or surface char.
- The two-stage marinade's quantities are internally accounted for: 2 tbsp lemon juice and 2 tsp Kashmiri chilli are divided between the first and second stages; roasted gram flour is listed once and cooled before mixing into the dairy marinade.
- The optional charcoal-smoke step is explicitly restricted to outdoors and requires heatproof tongs, a heatproof tray and removal of the charcoal before serving. This is a safer instruction than an unqualified indoor dhungar method; do not move burning charcoal indoors.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- NDTV Food, “Chicken Boti Kebab”: https://food.ndtv.com/recipe-chicken-boti-kebab-956343
- Spoons of Flavor, “Easy Chicken Boti Kabab”: https://spoonsofflavor.com/chicken-boti-kabab/
- Epicurious, Shayma O. Saadat, “Chicken Boti Kebabs”: https://www.epicurious.com/recipes/food/views/chicken-boti-kebabs-shayma-sadaat
- Sobeys, “How to Grill Skewers and Kabobs”: https://www.sobeys.com/articles/how-to-cook-kabobs-on-the-grill
- Health Canada, “Safe Internal Cooking Temperatures”: https://www.canada.ca/en/health-canada/services/general-food-safety-tips/safe-internal-cooking-temperatures.html

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Chicken Seekh Kabab (ID 421, 2026-12-28)

Compared the catalogue's minced-chicken seekh with Chef Smita Deo's Get Curried recipe, NDTV Food's seekh kebab, Indian poultry-processing/food-technology teaching references, and other chicken seekh methods.

- Finely minced chicken kneaded with aromatics, herbs and spices, egg and roasted gram flour, chilled, pressed around skewers and grilled/roasted is a documented preparation. Egg and besan are both established binders; other recipes use one or the other, and proportions vary.
- The recipe's squeezed grated onion addresses excess moisture, while 8–10 minutes of mixing develops a sticky cohesive mince. Chilling before shaping is appropriate and supports skewer retention.
- The 6–7 inch even cylinders and three cooking alternatives (tandoor/grill, oven, pan) are practical. Each path requires the centre to reach 74°C, which is appropriate for minced poultry; browning and estimated cooking time are not treated as sufficient proof of doneness.
- The optional smoky finish is restricted to outdoors, with heatproof handling and an explicit warning against carrying burning charcoal indoors. This is retained as a carbon-monoxide safety control.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Smita Deo / Get Curried, “Homemade Chicken Seekh Kabab”: https://www.youtube.com/watch?v=FD9HwjSUzew
- NDTV Food, “Seekh Kebabs”: https://food.ndtv.com/recipe-seekh-kebabs-232842
- Consortium for Educational Communication, “Chicken seekh and shami kababs”: https://cec.nic.in/webpath/curriculum/Module/FDTECH/Paper03/5/downloads/script.pdf#page=15
- IFB Appliances, “Seekh Kebabs” recipe booklet: https://www.ifbappliances.com/content/dam/ifbindustrieslimitedprogram/in/en/ifb-appliances/pdf/receipe-booklet/Receipe_booklet.pdf#page=70

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Reshmi Kabab (ID 422, 2026-12-28)

Compared the catalogue's creamy chicken reshmi kabab with Get Curried's Smita Deo recipe, Salma the Chef's OTG method, Awesome Cuisine's Reshmi Murgh Kebab, and Indian poultry-processing course material on reshmi kebab.

- Boneless chicken cubes, a two-stage marinade, yogurt/hung curd, cream, cashew paste, ginger-garlic, green chilli, white pepper, cardamom, butter and gentle grilling are all documented reshmi/malai kebab elements. The catalogue's first lemon/salt tenderizing stage followed by the creamy nut marinade is a valid variation; sources differ on whether to add lemon and aromatics in one stage or split them.
- Cashew paste and cream are directly supported by the references; some versions add almond, cheese, coriander, mint or roasted gram flour. Their absence here is not a defect. The mild pale creamy profile is consistent with reshmi's silky character.
- Tandoor/grill, oven and stovetop options are clearly separated. The 74°C internal endpoint takes precedence over the estimated 12–18 minutes, and the optional broil is only for colour after the chicken is safely cooked.
- The recipe accounts separately for marinade butter and the butter/cream basting mixture. Raw chicken remains refrigerated during the 4–6 hour/overnight marination.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Smita Deo / Get Curried, “Chicken Reshmi Kebab”: https://www.youtube.com/watch?v=yu6AGHbx-k4
- Salma the Chef, “Chicken Reshmi Kebab — OTG method”: https://recipe.salmathechef.com/starters-grills/reshmi-kabab
- Awesome Cuisine, “Reshmi Murgh Kebab”: https://www.awesomecuisine.com/recipes/21993/reshmi-murgh-kebab/
- IGNOU eGyanKosh, “Poultry Meat Products” (reshmi kebab method): https://egyankosh.ac.in/bitstream/123456789/10748/1/Unit-10.pdf

No recipe JSON, index, image, or image path was changed.


## Regional identity follow-up — Kashmiri Rogan Josh (Pandit Style, ID 498, 2026-12-28)

Compared the catalogue's explicitly Pandit-style rogan josh with FSSAI's Jammu and Kashmir culinary guidance, Uttarakhand Open University's regional cuisine teaching material, Shanaz Rafiq's Pandit-style recipe, Headbanger's Kitchen's traditional Kashmiri version, and recent reporting on the distinction between Pandit and Muslim preparations.

- The recipe's defining Pandit profile is accurate: mustard oil, yogurt, Kashmiri chilli, fennel, dry ginger, hing, cardamom and slow-braised bone-in mutton; onion, garlic and tomato are deliberately omitted. FSSAI specifically notes the Pandit use of hing, yogurt, mustard oil, dry ginger and fennel, contrasted with the Muslim use of onion/garlic.
- The gradual addition of whisked yogurt over low heat with continuous stirring, followed by a long gentle braise, is consistent with published Pandit-style methods. The relatively fluid gravy and red spiced-oil finish are more appropriate than a thick cream-based restaurant gravy.
- The recipe's additional cumin, black cardamom, cinnamon, cloves and bay leaf are within documented formulations, though whole-spice combinations vary. Ratan jot/alkanet or mawal/cockscomb may be used for colour in some versions, but their absence does not make this formulation invalid because Kashmiri chilli also contributes colour.
- No source-backed defect requiring a recipe edit was found. The title and description are unusually precise about the Pandit identity and explicitly distinguish restaurant adaptations; retain this specificity. Preserve recipe and image.

Sources:
- FSSAI, “Culinary classification of Jammu and Kashmir” and “Suggestive Thalis of Jammu and Kashmir”: https://fssai.gov.in/docs/knowledge-hub/books/Eat-Right-India-Thali-English.pdf
- Uttarakhand Open University, “Regional Cuisines of India-I,” Roganjosh: https://uou.ac.in/sites/default/files/slm/BHM-502AT.pdf
- Shanaz Rafiq, “Mutton Rogan Josh Kashmiri Pandit Style”: https://www.shanazrafiq.com/2020/09/mutton-rogan-josh/
- Headbanger's Kitchen, “Traditional Rogan Josh”: https://headbangerskitchen.com/rogan-josh/
- Indian Express, “Kashmiri Muslim vs Pandit-style Rogan Josh: What's the difference?”: https://indianexpress.com/article/lifestyle/food-wine/kashmiri-rogan-josh-history-persian-origins-variations-taste-atlas-11004795/

No recipe JSON, index, image, or image path was changed.


## Regional identity follow-up — Pork Vindaloo (ID 493, 2026-12-28)

Compared the catalogue's Goan-style pork vindaloo with Maunika Gowardhan's Goan recipe, the Goan Association of Victoria recipe book, ItsGoa's Goan pork vindaloo, America's Test Kitchen's historical/technique account, and recent Goan culinary reporting.

- The defining profile is present: pork shoulder/belly, garlic, ginger, dried/fresh chilli, cumin, coriander, Kashmiri chilli, vinegar and a slow braise. Goan toddy/palm vinegar is explicitly preferred, with a practical white-wine-vinegar substitute; the recipe correctly notes vinegar strength varies.
- Onion and tomato are used in several documented Goan family and contemporary versions, although some older/traditional preparations rely more directly on the vinegar-spice paste and may omit tomato. The catalogue explicitly calls this a “home version” with a fuller onion-tomato base, so it does not falsely present one formulation as the only canonical version.
- The 4-hour/overnight refrigerated marinade, browning of the onion base, searing the marinated pork, low covered braise, and late balancing of acidity/sweetness are coherent. Jaggery is optional and used to balance rather than erase vinegar tang.
- The temperature instruction is conservative for the braise: it checks the largest pork pieces against the 63°C minimum for intact pork cuts and then rests the curry for 3 minutes. The long simmer is primarily for shoulder/belly tenderness, not merely reaching the minimum temperature.
- No source-backed defect requiring a recipe edit was found. Preserve the recipe and image.

Sources:
- Maunika Gowardhan, “Goan Pork Vindaloo”: https://maunikagowardhan.co.uk/cook-in-a-curry/curry-trail-of-a-goan-pork-vindaloo/
- Goan Association of Victoria, “Goan Cooking Recipe Book,” Pork Vindalho: https://www.goav.org.au/documents/Goan%20Cooking%20Recipe%20Book-%202010.pdf
- ItsGoa, “Goan Pork Vindaloo”: https://itsgoa.com/food/goan-pork-vindaloo-hildastouchofspice
- America's Test Kitchen, “The Original Vindaloo”: https://www.americastestkitchen.com/articles/2188-the-original-vindaloo
- The Locavore, Chef Gresham Fernandes, “Pork Vindaloo”: https://thelocavore.in/2026/06/24/pork-vindaloo/

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Dosa (ID 506, 2026-12-28)

Compared the catalogue's South Indian dosa batter with Tarla Dalal's standard batter and plain dosa method, Dassana's classic dosa recipe, a Hawkins cookery booklet, and other South Indian batter references.

- The 3:1 total rice-to-urad ratio (3 cups combined parboiled/raw rice to 1 cup urad dal) is within established dosa ratios. Chana dal for colour/crispness, poha for a softer interior, and fenugreek for aroma/fermentation are all documented additions.
- Separately soaking and grinding urad dal to a fluffy batter and rice to a slightly coarser paste is a sound approach. The 4–6 hour soak and 8–12 hour fermentation ranges are consistent with published methods; fermentation duration appropriately varies with room temperature and is judged by rise, bubbles and a mildly fermented aroma rather than the clock alone.
- Salt is added before fermentation in many published batter recipes, so the catalogue's sequence is acceptable. The text correctly warns against excessive heat and against using batter with mould or a rotten smell.
- The tawa instructions—water sizzle test, wipe/grease, spread in a spiral, add oil/ghee, and cook until crisp and released—are consistent with dosa technique. The heat-control tip recognizes that a pan too hot for spreading can cause sticking or uneven browning.
- The title is plain “Dosa,” and the recipe is not presented as a single narrowly regional style. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Tarla Dalal, “How to Make a Perfect Dosa Batter”: https://www.youtube.com/watch?v=9geY93nM1eA
- Tarla Dalal, “Sada Dosa”: https://www.youtube.com/watch?v=am6hELSFets
- Dassana's Veg Recipes, “Classic Dosa Recipe”: https://www.vegrecipesofindia.com/dosa-recipe-dosa-batter-recipe/
- Hawkins Cookers, “Traditional South Indian Dosa”: https://www.hawkinscookers.com/Cookbooks/NSDosaTavaIM_English.pdf

No recipe JSON, index, image, or image path was changed.


## Food-safety correction — Idli and Dosa batter (IDs 501 and 506, 2026-12-28)

A review against the BC Centre for Disease Control / Public Health Ontario fermented-food guidance identified an important control missing from the catalogue's soaking instructions. The guidance says rice and black gram should be soaked in potable water at 4°C or below; if soaking at room temperature, the soak must be limited to a maximum of four hours. The previous Idli recipe specified a six-hour rice soak without refrigeration, and the Dosa recipe allowed 4–6 hours or overnight without temperature control.

Both recipes now explicitly require refrigeration at 4°C or below for any soak longer than four hours, with a four-hour maximum for room-temperature soaking. The Idli recipe now adds salt before fermentation, aligning with the guidance's stated fermentation control; its prior climate-dependent instruction could direct salt to be added after fermentation in warm climates. The Idli steaming step now includes the guidance's minimum internal cooking control of 74°C for at least 15 seconds. The Dosa cooking step also explicitly requires the cooked dosa to reach 74°C for 15 seconds.

Both recipes now add a food-safety tip to use potable water and clean, sanitized equipment, refrigerate fermented batter promptly if not cooked within 24 hours, hold at 4°C or below, and use within 5–7 days. These changes do not alter the rice/dal ratios, flavour profile, expected yield, or images.

Primary source:
- BC Centre for Disease Control / Public Health Ontario, *Safety of Fermented Foods — Section 3.4 Dosa & Idli* (updated December 2024), especially pages 5, 7–9: https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.4%20Dosa%20and%20Idli.pdf

The two recipe JSON files were updated; their index entries, images and image paths were not changed.


## Source-backed technique follow-up — Aloo Tikki (ID 408, 2026-12-28)

Compared the catalogue's plain and optional pea-stuffed aloo tikki with Dassana's classic and 2026 updated aloo tikki recipes, Chef Sanjyot Keer's Your Food Lab method, Chef Harpal Singh's stuffed pea tikki, and other North Indian preparations.

- The core method—boil potatoes until just tender, drain/dry and cool fully, mash with spices and a starch binder, shape into patties, and shallow-fry on a tawa until crisp—is well supported. Avoiding waterlogged potatoes and using cornflour/breadcrumbs only as needed is consistent with the references.
- Optional pea filling is a common street-style variation; other versions use chana dal, paneer or no filling. The catalogue correctly labels its pea stuffing optional and cooks/cools it separately before sealing into the potato patty.
- Amchur or lemon for acidity, cumin, chilli, ginger, coriander, chaat masala, chutneys and chole/chaat serving are all within the documented North Indian range. Exact spice blends vary by vendor and household.
- The catalogue's advice to chill an overly soft mixture before adding more binder helps avoid dense tikkis; the instruction to turn only after a firm crust develops reduces breakage. No source-backed defect requiring a recipe edit was found.
- No recipe JSON, index, image, or image path was changed.

Sources:
- Dassana's Veg Recipes, “Aloo Tikki Recipe (Crispy Potato Patties)”: https://www.vegrecipesofindia.com/aloo-tikki-aloo-pattice-recipe-made-from-leftover-potatoes/
- Chef Sanjyot Keer / Your Food Lab, “Kurkuri Aloo Tikki Chaat”: https://www.youtube.com/watch?v=LeTdmIcplxI
- Chef Harpal Singh, “Green Peas Stuffed Aloo Tikki”: https://www.youtube.com/watch?v=EVfvwop_P_ZY
- Hebbars Kitchen, “Aloo Tikki Recipe”: https://hebbarskitchen.com/aloo-tikki-recipe-aloo-ki-tikki/


## Ingredient-equivalence correction — Classic Indian Chole (ID 468, 2026-12-28)

Compared the catalogue's Punjabi-style onion-tomato chole method with Swasthi's Recipes, Chef Varun Inamdar's Amritsari Chole, Chef Kunal Kapur's Pindi Chole, and additional Punjabi chole references. The cooking sequence and flavour profile are sound: soaked chickpeas cooked until tender, onion/ginger/garlic/tomato masala, cumin/coriander/chilli/garam masala, reserved cooking liquid and a tangy amchur finish.

A measurable ingredient-equivalence issue was found: the recipe listed 1 cup dried chickpeas as interchangeable with only 2 cups canned chickpeas. Swasthi's conversion gives 1 cup dried chickpeas as approximately 2½–3 cups cooked/canned chickpeas. Corrected the canned option to 2½–3 cups, drained and rinsed, so the shortcut provides a comparable chickpea quantity. The dried-chickpea quantity, masala, method, yield label and image remain unchanged.

Sources:
- Swasthi's Recipes, “Chole Recipe (Punjabi Chole Masala)”: https://www.indianhealthyrecipes.com/chole/
- Chef Varun Inamdar / Rajshri Food, “Amritsari Chole Masala”: https://www.youtube.com/watch?v=UJCzkpCqSGI
- Chef Kunal Kapur, “Amritsari Pindi Chole”: https://www.youtube.com/watch?v=j-ucNH4rGC0

No index, image, or image path was changed.


## Food-safety follow-up — Masala Dosa (ID 505, 2026-12-28)

Extended the batter-handling correction to the Masala Dosa record after reviewing its separate batter method. The prior recipe specified a 4–6 hour rice/dal soak without a temperature control and added salt only after fermentation. It now follows the BC Centre for Disease Control / Public Health Ontario fermented-food guidance: use fresh potable water, refrigerate soaking longer than four hours at 4°C or below (room-temperature soaking maximum four hours), add salt before fermentation, and refrigerate fermented batter promptly if it will not be cooked within 24 hours (use within 5–7 days at 4°C or below). The dosa cooking instruction now includes the 74°C for 15 seconds food-safety endpoint. Potato filling, batter ratios, yield and image remain unchanged.

Source: BC Centre for Disease Control / Public Health Ontario, *Safety of Fermented Foods — Section 3.4 Dosa & Idli* (updated December 2024): https://www.bccdc.ca/resource-gallery/Documents/Educational%20Materials/EH/FPS/Food/Fermented/Fermented%20Foods%20Guideline%20-%203.4%20Dosa%20and%20Idli.pdf


## Source-backed technique follow-up — Sambar (ID 511, 2026-12-28)

Compared the catalogue's toor-dal and vegetable sambar with Tarla Dalal's sambar, MasterChef Pankaj Bhadouria's family-style fresh masala method, and South Indian home-style references.

- Toor dal cooked separately until soft, tamarind extract, mixed vegetables, ground sambar spices, a final simmer and a mustard-seed/curry-leaf/hing tempering are all standard sambar components and sequencing.
- The catalogue uses a small freshly roasted spice blend of coriander, cumin, black pepper, fenugreek and dried red chillies rather than a larger commercial-style sambar powder containing roasted dals. Both approaches are documented; this is a lighter, simpler house masala, not an error.
- Drumstick, carrot and pumpkin are compatible vegetable choices. Some regional recipes use shallots, okra, brinjal, bottle gourd, pumpkin or other seasonal vegetables; the recipe's general South Indian label does not claim one narrow regional style.
- The method deliberately cooks vegetables separately from the dal and adds tamarind/masala for a short final simmer. The pressure-cooker instructions correctly defer to the manufacturer's directions and require safe pressure release.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Tarla Dalal, “Sambhar”: https://www.youtube.com/watch?v=laD83Y-LVFE
- MasterChef Pankaj Bhadouria, “Sambar and Homemade Sambar Masala”: https://www.youtube.com/watch?v=G1G1roJqWmU
- The Love of Spice, “Sambar Recipe”: https://www.theloveofspice.com/sambar-recipe/
- SHARAN, “Sambar Masala”: https://sharan-india.org/wp-content/uploads/woocommerce_uploads/SHARAN-Recipe-Book.pdf

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Medu Vada (ID 455, 2026-12-28)

Compared the catalogue's urad-dal medu vada with Chef Ranveer Brar's recipe, Tarla Dalal's South Indian medu vada, Dassana's Veg Recipes and South Indian food-technology references.

- Whole/skinned urad dal soaked, drained thoroughly and ground with minimal water into a thick, fluffy batter is the defining technique. The catalogue's wet-grinder preference and warning against excess water are consistent with the references.
- Ginger, green chilli, curry leaves, coriander, black pepper and cumin are common flavourings. Chopped onion is a recognized optional variation; rice flour may be used for extra crispness or to correct a slightly loose batter, though classic versions can be made without it.
- Wet hands, a central hole, and deep-frying at a steady medium temperature until golden and cooked through are consistent with the traditional shape and method. The recipe correctly warns that excessively hot oil can brown the outside before the centre cooks.
- The water-float test is explicitly described as only a rough clue, not a guarantee; this is a useful correction to a common overconfident kitchen test.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Ranveer Brar, “Medu Vada”: https://www.youtube.com/watch?v=ng3_Q8G6KGs
- Tarla Dalal, “Medu Vada”: https://www.youtube.com/watch?v=SQ96ScSXVlY
- Dassana's Veg Recipes, “Medu Vada”: https://www.vegrecipesofindia.com/medu-vada-recipe-medu-vada/
- Bharathidasan University, “Pulse Based Fermented Foods,” Vadai: https://www.bdu.ac.in/schools/biotechnology-and-genetic-engineering/biotechnology/sekardb/pdf/food/3.pdf

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Aloo Gobi (ID 477, 2026-12-28)

Compared the catalogue's onion-tomato Aloo Gobi with Cook With Manali, Vahchef, Chef Sanjyot Keer's homestyle version, Hebbars Kitchen and additional North Indian preparations.

- Potato and cauliflower are cut into bite-sized pieces, seasoned with cumin, turmeric, coriander and chilli, then cooked until the potatoes are fully tender while the cauliflower retains shape. This is the core of Aloo Gobi across the references.
- Onion-tomato masala is a documented restaurant/home-style variation; other versions omit onion/garlic/tomato or cook the vegetables directly with dry spices. The catalogue's North Indian masala version is internally consistent.
- The optional parboil step is sensible: cauliflower is blanched briefly and potatoes are parboiled separately for longer because they need more time. The recipe then gives the vegetables a head start and uses a small measured amount of water to finish them covered; this is compatible with dry-sabzi methods that use steam to cook through.
- The 1-inch potato cubes and medium cauliflower florets, gentle stirring and final garam masala addition support even cooking without breaking the florets. No source-backed defect requiring a recipe edit was found.
- No recipe JSON, index, image, or image path was changed.

Sources:
- Cook With Manali, “Aloo Gobi”: https://www.cookwithmanali.com/aloo-gobi/
- Vahchef, “Aloo Gobi”: https://www.youtube.com/watch?v=IQ7jerp2S80
- Chef Sanjyot Keer / Your Food Lab, “Homestyle Aloo Gobi”: https://www.youtube.com/watch?v=lqcAEuwtm0A
- Hebbars Kitchen, “Aloo Gobi Dry”: https://hebbarskitchen.com/aloo-gobi-dry-recipe-aloo-gobhi-ki-sabji/
- British Dietetic Association, “Aloo Gobi”: https://www.bda.uk.com/static/a3ed6145-5f4c-44f1-aea04949bc61318b/BDA303AlooGobi.pdf


## Safety correction — Baingan Bharta (ID 475, 2026-12-28)

Compared the catalogue's whole-eggplant roasting method with Sanjeev Kapoor Khazana, Chef Sanjyot Keer's Your Food Lab, Dassana's Veg Recipes, Cook With Manali and other Punjabi bharta methods. The flame/oven roasting, turning until the flesh collapses, peeling/mashing by hand, and cooking the pulp in onion-tomato masala are all consistent.

One practical safety omission was found: the recipe roasted whole eggplants without first piercing or slitting the skin. Multiple established methods explicitly prick or cut the eggplant before direct-flame roasting. Added a clear instruction to prick each eggplant several times or make shallow slits so steam can escape during roasting. No other recipe formulation, method, yield or image change was made.

Sources:
- Sanjeev Kapoor Khazana, “Baingan Bharta”: https://www.youtube.com/watch?v=4K0Icc-oAbw
- Chef Sanjyot Keer / Your Food Lab, “Baingan Ka Bharta”: https://www.youtube.com/watch?v=exp-Fo1H57U
- Dassana's Veg Recipes, “Baingan Bharta”: https://www.vegrecipesofindia.com/baingan-bharta-recipe-punjabi-baingan-bharta-recipe/
- Cook With Manali, “Baingan Bharta”: https://www.cookwithmanali.com/baingan-bharta/

No index, image, or image path was changed.


## Source-backed technique follow-up — Matar Paneer (ID 478, 2026-12-28)

Compared the catalogue's North Indian matar paneer with Chef Kunal Kapur's restaurant-style method, Chef Sanjyot Keer's dhaba-style recipe, Swasthi's Recipes, and other established North Indian formulations.

- Paneer and green peas in an onion-tomato gravy, with cumin, turmeric, chilli, coriander, garam masala and kasuri methi, are core matar paneer elements. The catalogue's use of tomato purée and a simple onion masala is a valid home-style approach; restaurant versions may add cashew paste, besan, whole spices or a blended gravy.
- Lightly sautéing paneer is optional and the recipe correctly avoids prolonged cooking after it enters the gravy. Other sources use paneer directly, briefly fry it, or soak fried cubes in water to retain softness.
- Fresh peas are blanched separately; frozen peas may be thawed or added directly to the gravy. The 5–8 minute simmer is an estimate and can vary with pea maturity, while paneer is added near the end and warmed only briefly.
- Cream and yogurt are presented as alternatives, with a distinct low-heat instruction for yogurt to reduce splitting. The ingredients and method account for both options without adding unlisted fat or dairy.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Kunal Kapur, “Matar Paneer”: https://www.youtube.com/watch?v=AYpuNjgMrXQ
- Chef Sanjyot Keer / Your Food Lab, “Dhaba Style Matar Paneer”: https://www.youtube.com/watch?v=f2oVTs-bRGg
- Swasthi's Recipes, “Matar Paneer”: https://www.indianhealthyrecipes.com/matar-paneer-mutter-masala/
- Binjal's Veg Kitchen, “Restaurant Style Creamy Matar Paneer”: https://binjalsvegkitchen.com/restaurant-style-creamy-matar-paneer-recipe/

No recipe JSON, index, image, or image path was changed.


## Source-backed technique follow-up — Aloo Chaat (ID 409, 2026-12-28)

Compared the catalogue's boiled-then-pan-fried potato chaat with Dassana's Street Style Aloo Chaat, Hebbars Kitchen's aloo chaat, Sanjeev Kapoor Khazana's Chatpata Aloo Chaat, NDTV Food and Maneet Chauhan's Food Network recipe.

- The catalogue's parboil, thorough draining/drying, pan-frying to crisp, seasoning with cumin/chilli/chaat masala, and immediate assembly with onion, tomato, herbs, chutneys, optional yogurt, sev and pomegranate are all supported by North Indian street-style variants.
- Some versions fry raw potato cubes directly; others boil or parboil first and then shallow-fry. Both are established methods. The catalogue explicitly uses the lower-oil boiled-then-pan-fried route and does not misrepresent it as the only traditional method.
- The instruction to assemble immediately is important: wet chutneys and yogurt soften the crisp potatoes and sev. Keeping toppings separate until service is sound.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Aloo Chaat Recipe (Street Style)”: https://www.vegrecipesofindia.com/aloo-chaat-recipe/
- Hebbars Kitchen, “Spicy Aloo Chaat”: https://hebbarskitchen.com/SPICY-ALOO-CHAAT-RECIPE-POTATO-CHAAT/
- Sanjeev Kapoor Khazana, “Chatpata Aloo Chaat”: https://www.youtube.com/watch?v=azE2qhw5m38
- NDTV Food, “Aloo Ki Chaat”: https://food.ndtv.com/recipe-aloo-ki-chaat-951151
- Food Network, Maneet Chauhan, “Aloo Chaat with Green Chutney”: https://www.foodnetwork.com/fnk/recipes/aloo-chaat-with-green-chutney-9431176

No recipe JSON, index, image, or image path was changed.

## Source-backed technique follow-up — Bengali-Style Chenna Rasgulla (Angoor) (ID 434, 2026-12-28)

Compared the catalogue's small-batch Bengali-style chenna rasgulla with a peer-reviewed review of rasgulla manufacture, an Indian food-technology teaching resource citing BIS syrup requirements, and dairy-confectionery production guidance.

- Fresh full-fat milk coagulated with diluted lemon juice, rinsing the chenna, draining while retaining moisture, kneading to a smooth paste and shaping crack-free balls are consistent with established chhana/rasgulla manufacture. The catalogue's 20–30 minute drain is controlled by the tactile endpoint (moist, not dripping), which is preferable to pressing the chenna completely dry.
- The small 10–12 g portions and 12–15 minute cooking time are within documented production ranges: technical references describe 10–12 g balls and cooking for approximately 15–20 minutes, while other dairy guidance gives 10–15 minutes depending on process. The catalogue correctly calls its output small rasgullas and specifies a steady boil and sufficient pan space.
- Cooling in syrup and refrigeration are consistent with chilled rasgulla service. The recipe explicitly says to refrigerate once cooled and its chef tip repeats prompt refrigeration. No source-backed defect requiring a recipe edit was found.
- Historical origin is contested between Bengal and Odisha; the recipe's description explicitly acknowledges this and labels its method Bengali-style rather than claiming exclusive origin. Preserve this careful framing.
- No recipe JSON, index, image, or image path was changed.

Sources:
- Peer-reviewed review, “Rasgulla—the ethnic Indian sweetmeat delicacy and its evolutionary journey through contemporary research”: https://link.springer.com/article/10.1186/s42779-021-00091-7
- e-PG Pathshala / INFLIBNET, “Dairy Products: Rasogolla manufacture and BIS syrup requirements”: https://epgp.inflibnet.ac.in/epgpdata/uploads/epgp_content/S000015FT/P000357/M002919/ET/1472445667Pp07Mdl14TextRevised.pdf
- Dairy Confectionery technical text, “Production of Rasogolla”: https://www.doc-developpement-durable.org/file/Elevages/fabricationFromageBeurreProduitsLaitiers/Dairy%20Confectionary.pdf


## Source-backed technique follow-up — Balushahi (ID 525, 2026-12-28)

Compared the catalogue's North Indian balushahi with MasterChef Pankaj Bhadouria, Sanjeev Kapoor Khazana, Dassana's Veg Recipes, Nisha Madhulika and Uttarakhand Open University's regional cuisine teaching material.

- Maida, a high proportion of ghee rubbed in as moyan, yogurt, a small amount of leavening, minimal mixing, a covered rest, shallow central depression, slow deep-frying and sugar-syrup coating are all supported by established balushahi methods.
- The recipe's 125 g ghee for 500 g flour is a rich but plausible moyan ratio; published versions vary substantially in ghee and yogurt amounts. The 35–40 g portions produce a large halwai-style piece, explaining the lower piece count compared with smaller home versions.
- Slow frying at 140–150°C is a useful measurable control consistent with the low-heat instruction in the sources. Published frying durations differ with portion size and fryer control, so the catalogue correctly treats 12–18 minutes as approximate and prioritizes a deeply golden, evenly cooked centre rather than time alone.
- Syrup thickness varies across recipes from one-string to two-string. The catalogue explicitly targets a light coating and a brief dip followed by surface crystallization; this is a coherent lighter-glaze variant, not a defect. It also avoids unsafe hot-finger syrup testing.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- MasterChef Pankaj Bhadouria, “Halwai Jaisi Balushahi”: https://www.youtube.com/watch?v=dCMgeeUIMLg
- Sanjeev Kapoor Khazana, “Balushahi”: https://www.youtube.com/watch?v=iVsUKXQjtj8
- Dassana's Veg Recipes, “Balushahi Recipe | Badusha Sweet”: https://www.vegrecipesofindia.com/balushahi-recipe-badusha-recipe/
- Nisha Madhulika, “Balushahi Recipe”: https://nishamadhulika.com/en/269-balushahi-balu-shahi.html
- Uttarakhand Open University, “Regional Cuisines of India-II,” Balushahi: https://www.uou.ac.in/sites/default/files/slm/BHM-602AT.pdf

## Source-backed technique follow-up — Besan Barfi (ID 444, 2026-12-28)

Compared the catalogue's besan barfi with Nitha Kitchen's reduced-ghee besan burfi, Sher Atta's besan barfi, and Indian confectionery formulations.

- Slowly roasting sifted besan in ghee until evenly aromatic and nutty is the essential technique. Ratios of ghee, sugar and besan vary substantially by regional and household style; the catalogue's 150 g ghee to 200 g besan and 300 g sugar is a rich, sweet, sliceable formulation rather than an obvious quantity error.
- One-string sugar syrup is a documented approach for besan burfi. The recipe's 105–110°C target, careful gradual syrup addition, continuous stirring and quick tray setting are consistent with confectionery practice.
- The saffron milk is explicitly optional and listed in the ingredient section; cardamom is added to the syrup. The storage note appropriately avoids an unsupported fixed shelf-life claim and directs refrigeration for longer storage.
- The recipe does not include milk solids/khoya, but this is a recognized simpler besan-only style. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Nitha Kitchen, “Besan Ki Burfi”: https://www.nithaskitchen.com/2015/11/besan-ki-burfi-gram-flour-fudge-reduced.html
- Sher Atta, “Besan Barfi”: https://sherbrarmills.com/recipes/besan-barfi/
- Zero Therapy, “Besan Ki Barfi / Laddu”: https://zerotherapy.com/books/Recipes%20Book.pdf

## Source-backed technique follow-up — Aloo Dum (ID 473, 2026-12-28)

Compared the catalogue's home-style onion-tomato potato curry with Swasthi's restaurant-style Dum Aloo and Dassana's North Indian restaurant-style Dum Aloo.

- The catalogue uses a broad home-style approach: boil and lightly brown the potatoes, prepare a whole-spice onion-tomato masala, then simmer the potatoes covered in gravy. Onion-tomato Dum Aloo variations are well established; other regional versions use yogurt, cashew, fennel, chilli, or no onion/garlic/tomato.
- The title does not claim Kashmiri or a narrowly defined regional preparation, and the description accurately identifies the recipe as a home-style potato curry rather than claiming a strict sealed-pot dum technique. The method's covered low simmer lets the potatoes absorb the gravy but is less elaborate than traditional sealed-pot dum cooking; no misleading regional claim is present.
- The two separate 2 tbsp oil additions are correctly reflected in the potato and gravy stages. Potato size guidance, gentle mixing and the optional blended gravy are practical.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Dum Aloo Recipe (Restaurant Style)”: https://www.indianhealthyrecipes.com/dum-aloo-recipe/
- Dassana's Veg Recipes, “Dum Aloo Recipe (Restaurant Style)”: https://www.vegrecipesofindia.com/dum-aloo-recipe/

No recipe JSON, index, image, or image path was changed for these three reviews.


## Regional identity follow-up — Bengali Aloo Chop (ID 417, 2026-12-28)

Compared the catalogue's Bengali aloo chop with Dassana's Veg Recipes' Aloo Chop / Alur Chop and additional Bengali aloo chop references.

- Spiced mashed potato shaped into discs/ovals, coated in a seasoned besan batter and deep-fried is consistent with Bengali aloo chop. The recipe's panch phoron (fenugreek, nigella, cumin, mustard and fennel) is a meaningful Bengali flavour marker; substituting cumin alone would create a simpler non-identical variation, which the description correctly distinguishes.
- Mustard oil, green chilli, ginger, turmeric, coriander and kasundi accompaniment are coherent with the regional profile. The potato filling is cooked before shaping and cooled; the batter is medium-thick and allowed a short rest.
- The 170–175°C frying target is a practical measurable range for the pre-cooked filling and besan shell. Batch frying and restoring oil temperature are explicitly addressed. The mustard-oil handling avoids leaving hot oil unattended or allowing it to smoke heavily.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Aloo Chop Recipe | Alur Chop | Aloor Chop”: https://www.vegrecipesofindia.com/aloo-chop-recipe/
- Bengali recipe archive, “Aloor Chop”: https://www.bongcookbook.com/2010/10/aloor-chop.html

## Source-backed technique follow-up — Aloo Matar Bhaji (ID 467, 2026-12-28)

Compared the catalogue's relatively dry potato-and-pea bhaji with Cooking With Sapana's dry Aloo Matar, Swasthi's Aloo Matar, Jeyashri's Kitchen and North Indian home-style formulations.

- Potato and green peas cooked with onion, tomato, ginger-garlic, cumin, coriander, turmeric, chilli and garam masala are standard aloo matar ingredients. Dry and gravy versions are both established; the catalogue explicitly identifies this as a relatively dry bhaji.
- The covered low-medium cook with only 2–3 tbsp initial water and small additions as needed is consistent with a dry sabzi approach. Even ½-inch potato cubes, occasional stirring and the tender-but-intact endpoint are sensible; the 12–15 minute estimate is subordinate to doneness.
- Fresh and frozen peas are both suitable. Briefly thawing frozen peas is optional rather than necessary, but does not compromise the method. Mustard seed is explicitly optional and regional/household tempering varies.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cooking With Sapana, “Aloo Matar ~ Dry Version”: https://cookingwithsapana.com/aloo-matar-dry-version/
- Swasthi's Recipes, “Aloo Matar”: https://www.indianhealthyrecipes.com/aloo-matar-recipe-aloo-mutter-recipe/
- Jeyashri's Kitchen, “Aloo Matar Masala”: https://www.jeyashriskitchen.com/aloo-mutter-masala-side-dish-for-roti/

## Source-backed technique follow-up — Stuffed Bread Pakoda (ID 414, 2026-12-28)

Compared the catalogue's potato-stuffed bread pakoda with Dassana's Veg Recipes' Punjabi/Delhi-style stuffed Bread Pakora, Nish Kitchen's stuffed Bread Pakora and other North Indian preparations.

- The sandwich construction with spiced mashed potato, besan batter, deep-frying and hot service with chutney is consistent with stuffed North Indian bread pakora. Mustard/cumin tempering in the filling and hing in the batter are valid household variations.
- The recipe's 1 cup besan is within the same measured quantity used by Dassana's tested recipe for a smaller bread batch; the catalogue scales the bread and potato filling up, so batter quantity may need to be adjusted by actual coating demand. The current instruction says water is added as needed but does not promise an exact batter volume. Record as a scale-sensitive point, not a proven defect: no unsupported quantity edit made.
- The 170–175°C oil target is slightly lower than some general deep-frying references but can suit a large stuffed sandwich so the centre heats before the coating over-colours. The recipe correctly says to lower the heat if the exterior browns too quickly and to check that the sandwich is hot throughout. Avoid prolonged soaking in batter; coat immediately before frying.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Bread Pakora Recipe (Stuffed Bread Pakoda)”: https://www.vegrecipesofindia.com/bread-pakora/
- Nish Kitchen, “Stuffed Bread Pakora”: https://nishkitchen.com/stuffed-bread-pakora-video/
- The Great Indian Taste, “Bread Pakora — Stuffed Potato”: https://thegreatindiantaste.com/bread-pakora/

No recipe JSON, index, image, or image path was changed for these three reviews.


## Source-backed technique follow-up — Fish Curry (ID 496, 2026-12-28)

Compared the catalogue's white-fish coconut curry with established Indian coconut-fish curries and general fish-cooking guidance.

- The onion-tomato masala, mustard oil, turmeric/chilli/coriander/cumin, coconut milk and fish stock/water form a coherent Indian home-style curry. Coconut milk and mustard oil appear together in several coastal and eastern Indian curry adaptations, although the combination is not claimed as a single narrow regional canonical style.
- The 10-minute refrigerated marinade, gentle simmer and late addition of fish help preserve the fillet pieces. The instruction to avoid vigorous boiling and turn fish only once is technically sound.
- The 63°C thickest-part endpoint is consistent with standard fish safety guidance; opacity/flaking is used as a visual cue but not as the sole endpoint. The recipe correctly offers vegetable oil as an alternative to mustard oil and cautions against unattended/heavy smoking.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- FDA, “Selecting and Serving Fresh and Frozen Seafood Safely”: https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely
- FoodSafety.gov, “Safe Minimum Internal Temperature Chart”: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures
- Swasthi's Recipes, “Fish Curry”: https://www.indianhealthyrecipes.com/fish-curry-recipe/

## Regional and food-safety follow-up — Fish Amritsari (ID 494, 2026-12-28)

Compared the catalogue's Amritsari fish pakora with Chef Kunal Kapur, Nish Kitchen, Spice Eats, and additional Punjabi fish-fry formulations.

- White fish, ginger-garlic, chilli, turmeric, lemon, ajwain, besan and crisp starch (cornflour/rice flour) are all documented in Amritsari-style fish fry. Exact flour ratios vary: some recipes use only besan, while others combine besan with rice flour or cornflour. The catalogue's 4 tbsp besan plus 2 tbsp cornflour for 500 g fish is a light, crisp coating variation rather than a proven shortage.
- Refrigerated first marination, coating immediately before frying (or keeping coated fish chilled if it rests), small batches and a 170–180°C oil target are coherent. The 63°C internal endpoint is a better doneness criterion than colour or fixed minutes.
- The title and description identify the Punjabi/Amritsari style; ajwain is retained as the defining aroma. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Kunal Kapur, “Amritsari Fish”: https://www.chefkunalkapur.com/recipe/amritsari-fish/
- Nish Kitchen, “Amritsari Fish”: https://nishkitchen.com/amritsari-fish-indian-fish-chips-video/
- Spice Eats, “Amritsari Fish Fry”: https://spiceeats.com/amritsari-fish-fry/
- FDA, “Safe Minimum Internal Cooking Temperature for Fish”: https://www.fda.gov/food/buy-store-serve-safe-food/safe-food-handling

## Regional identity follow-up — Special Masala Fish Curry (ID 497, 2026-12-28)

Compared the catalogue's explicitly Bengali-inspired fish curry with Bengali mustard-fish preparations and general fish-curry methods.

- Mustard oil, panch phoron, poppy-seed paste, tomato, green chilli and rice service provide a credible Bengali-inspired base. The recipe is not labelled as a canonical shorshe machh or one specific regional dish, so its additional ginger-garlic, kasuri methi and broader spice paste read as a house-style adaptation rather than an authenticity claim.
- Lightly frying the marinated fish before a short, gentle curry finish is a documented Bengali home-cooking technique. Reserving a measured tablespoon of fish-frying oil for the curry is correctly accounted for in the ingredient list and method.
- The fish is checked to 63°C at the thickest part; the method avoids vigorous stirring and keeps the pieces intact. The 10-minute rest should be served promptly while hot, rather than treated as room-temperature storage.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Bong Eats, “Machher Jhol”: https://www.bongeats.com/recipe/machher-jhol
- Bong Eats, “Shorshe Bata Maach”: https://www.bongeats.com/recipe/shorshe-bata-maach
- FDA, “Selecting and Serving Fresh and Frozen Seafood Safely”: https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-fresh-and-frozen-seafood-safely

No recipe JSON, index, image, or image path was changed for these three reviews.


## Source-backed technique follow-up — Chicken 65 (ID 495, 2026-12-28)

Compared the catalogue's crispy restaurant-style Chicken 65 with Chef Sanjyot Keer's Your Food Lab, Sanjeev Kapoor Khazana, Pankaj Bhadouria, Sailu's Kitchen and other South Indian formulations.

- Boneless thigh, yogurt, ginger-garlic, red/green chilli, curry leaves, rice flour and cornflour are all documented Chicken 65 ingredients. Some versions use egg, some yogurt, and some combine both; the catalogue's yogurt plus egg-white coating is a plausible crisp-texture variation.
- The two-stage method—refrigerated marinade, separate coating/frying, then a fast garlic/green-chilli/curry-leaf tempering—is strongly supported. The recipe's quick toss after frying protects the crisp coating and is preferable to simmering it in a large sauce for this dry style.
- The 175–180°C oil target and batch frying are practical. The 74°C thickest-piece endpoint is the correct poultry safety control; 4–6 minutes is explicitly subordinate to the thermometer check. The optional long marination is refrigerated.
- Chicken 65's exact origin/name story is disputed; the recipe does not make a specific unsupported origin claim. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Chicken 65”: https://www.youtube.com/watch?v=_c6LkHxaSec
- Sanjeev Kapoor, “Chicken 65”: https://www.sanjeevkapoor.com/Recipe/Chicken-65---SK-Khazana.html
- Pankaj Bhadouria, “Chicken 65”: https://www.youtube.com/watch?v=kf2k8ECkMzY
- Sailu's Kitchen, “Chicken 65”: https://www.sailusfood.com/chicken-65-recipe

## Regional identity follow-up — Chicken Vindaloo (Goan-Style) (ID 490, 2026-12-28)

Compared the catalogue's Goan-style chicken vindaloo with historical and culinary accounts of Goan vindaloo, regional recipes and the Uttarakhand Open University Indian cookery material.

- Vinegar-marinated meat, dried red chillies, garlic, ginger and a warm spice paste are the defining vindaloo pattern, reflecting the Goan adaptation of Portuguese carne de vinha d'alhos. The catalogue correctly describes chicken as an adaptation of the pork tradition rather than presenting it as the historical original.
- Onion and tomato are present in documented Goan home-style variations, although other traditional formulations focus on the vinegar-chilli-garlic paste and may omit tomato. Optional coconut is a house-style enrichment and should remain explicitly optional; it is not a defining ingredient of classic vindaloo.
- The 2–3 hour refrigerated vinegar marinade, slow onion browning, dry-roasted spice paste, gentle covered braise and late acidity adjustment are coherent. Vinegar strength varies, so the recipe's advice to adjust tang near the end is useful. The chicken is checked to 74°C at the thickest pieces.
- The description already calls the dish “Goan-inspired” and identifies the onion-tomato base as a home-style version. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- The Splendid Table, “Vindaloo,” historical background from Lizzie Collingham: https://www.splendidtable.org/story/2000/12/12/vindaloo
- Uttarakhand Open University, “Introduction to Indian Cookery,” Vindaloo paste: https://uou.ac.in/sites/default/files/slm/BHM-401T.pdf
- Maunika Gowardhan, “Goan Pork Vindaloo”: https://maunikagowardhan.co.uk/cook-in-a-curry/curry-trail-of-a-goan-pork-vindaloo/
- Goan Association of Victoria, “Goan Cooking Recipe Book”: https://www.goav.org.au/documents/Goan%20Cooking%20Recipe%20Book-%202010.pdf

No recipe JSON, index, image, or image path was changed for these reviews.


## Source-backed technique follow-up — Bhature (ID 507, 2026-12-28)

Compared the catalogue's no-yeast Punjabi bhature with WhiskAffair, Cook With Manali, Dassana's Veg Recipes, Hebbars Kitchen and other Punjabi home methods.

- Maida, a little semolina, yogurt, sugar, salt, baking powder and baking soda are established ingredients for a no-yeast bhatura dough. Ratios of yogurt and water vary considerably; the catalogue's ¼ cup yogurt plus approximately ½ cup warm water for 2 cups flour is plausible and explicitly adjustable by feel.
- A soft, slightly sticky dough, covered 2-hour rest, division into 8–10 portions, rolling and deep-frying with gentle spoon pressure to encourage puffing are all consistent with documented methods. Some sources rest for 30–45 minutes, while others use 2–6 hours or overnight; the catalogue's 2-hour rest is within the range.
- The recipe correctly distinguishes resting from proofing: with chemical leavening and yogurt, the dough need not double. It also cautions against treating visible rise as a requirement. This is technically helpful.
- The oil test and batch temperature adjustments are practical; the instruction to avoid smoking oil and to turn the bhatura after puffing helps prevent burning. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- WhiskAffair, “Bhatura Recipe”: https://www.whiskaffair.com/bhatura-recipe/
- Cook With Manali, “How to make Bhatura”: https://www.cookwithmanali.com/how-to-make-bhatura/
- Dassana's Veg Recipes, “Bhatura Recipe (Easy Bhature)”: https://www.vegrecipesofindia.com/bhatura-recipe-bhature-bhatura/
- Hebbars Kitchen, “Punjabi Bhatura”: https://hebbarskitchen.com/bhatura-bhature-recipe-restaurant-style/

No recipe JSON, index, image, or image path was changed.

## Source-backed technique follow-up — Aloo Gobi (ID 477, 2026-12-28)

Compared the catalogue's mostly dry potato-and-cauliflower sabzi with British Dietetic Association's Aloo Gobi teaching recipe, SBS Food's aloo gobhi sabzi and additional North Indian home-style methods.

- Potato-first sequencing, optional separate parboiling, a covered low-to-medium cook and small measured water additions are coherent ways to finish both vegetables without turning the dish into a wet curry. Published methods vary between parboiling, direct pan cooking and roasting; the catalogue clearly labels parboiling as optional.
- The 1-inch potato pieces and medium cauliflower florets, with a 5-minute potato head start and a 15–20-minute covered finish, are plausible. The instructions correctly prioritize complete potato tenderness and intact cauliflower over a rigid timer.
- Onion-tomato masala, cumin, turmeric, coriander, chilli and garam masala are established home-style flavourings. The description accurately identifies a relatively dry version rather than claiming a single canonical regional formula.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- British Dietetic Association, “Aloo Gobi”: https://www.bda.uk.com/static/a3ed6145-5f4c-44f1-aea04949bc61318b/BDA303AlooGobi.pdf
- SBS Food, “Aloo gobhi sabzi (Dry curry of cauliflower and potato)”: https://www.sbs.com.au/food/the-cook-up-with-adam-liaw/recipe/aloo-gobhi-sabzi/m3g3vaykz

## Source-backed technique follow-up — Badam Barfi (ID 439, 2026-12-28)

Compared the catalogue's almond barfi with AskNestlé's Badam Barfi and a traditional home-style almond burfi formulation.

- Finely ground blanched almonds cooked into one-thread sugar syrup, followed by ghee and cardamom, is a documented almond-burfi method. Published almond-to-sugar ratios vary substantially; the catalogue's 250 g almonds to 200 g sugar is a less-sweet formulation, not an evident quantity error.
- The 120 ml measured water is divided between grinding and syrup, and the method explicitly reserves the remainder for the syrup. Saffron milk is listed and added during cooking; pistachios and silver leaf are garnish options.
- The syrup temperature range of approximately 105–110°C is a practical guide, while the recipe also gives the one-string texture cue. Cooling before cutting and refrigeration for this moist almond preparation are sensible.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- AskNestlé, “Badam Barfi”: https://www.asknestle.in/recipes/badam-barfi
- Malas-Kitchen, “Badam Burfi | Almond Burfi / Fudge”: https://www.malas-kitchen.com/2014/10/badam-burfi-almond-burfi.html

## Source-backed technique follow-up — Boondi Raita (ID 462, 2026-12-28)

Compared the catalogue's homemade boondi and yogurt assembly with Niru Gupta's Boondi ka Raita, Hebbars Kitchen's North Indian boondi raita, Indiaphile and Food Trails.

- Besan batter at a flowing/drop consistency, passed through a perforated spoon into hot oil and fried briefly to pale golden, is a recognized homemade boondi technique. The catalogue's ½ cup besan and approximately ¼ cup water are a plausible small batch for four servings.
- The yogurt base, roasted/tempered cumin, chilli, coriander, mint, chaat masala and optional black salt are consistent with common North Indian raita variations. A small ghee tempering is optional rather than essential.
- The two assembly paths are useful and both documented: soak and drain boondi for a softer result, or add dry boondi shortly before serving for more texture. Keeping components chilled and separate for make-ahead preparation is appropriate.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Niru Gupta, “Boondi ka Raita”: https://www.niruskitchen.com/recipes/details.asp?category_id=26&recipe_id=201
- Hebbars Kitchen, “Boondi Raita”: https://hebbarskitchen.com/boondi-raita-recipe-boondi-ka-raita/
- Indiaphile, “Boondi Raita”: https://indiaphile.info/boondi-raita/
- Food Trails, “Boondi Raita”: https://foodtrails25.com/boondi-raita/

## Source-backed technique follow-up — Brown Gravy (ID 404, 2026-12-28)

Compared the catalogue's concentrated brown onion masala with chef Hari Ghotra's Brown Masala Sauce (Daag), the specifically identified source formulation.

- The ingredient list closely follows the source: 2 tbsp oil, 4 onions, 6 garlic cloves, 800 g plum tomatoes, an 8 cm ginger piece, turmeric, green chillies, chilli powder, coriander stalks/leaves and garam masala.
- The key technique—briefly starting onions over higher heat, then slowly cooking with garlic for at least 30 minutes to deep golden brown before adding tomatoes, ginger and spices—is retained. The catalogue's 5–10-minute tomato reduction produces the thick concentrated masala described by the source.
- The source describes a yield of at least eight portions; the catalogue's “At least 8 portions” yield is aligned. The 50-minute estimate is a rounded cooking estimate and may be tight once preparation is included, but not a substantive method defect.
- The description accurately calls this a thick curry base, not a finished pourable gravy. The cooling/portioning guidance is consistent with make-ahead use; refrigerate promptly and freeze portions for longer storage.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Hari Ghotra, “Brown Masala Sauce”: https://www.harighotra.co.uk/indian-recipes/courses/mains/brown-masala-sauce
- Hari Ghotra, “Brown Masala Sauce” (recipe method): https://www.harighotra.co.uk/brown-masala-sauce-recipe/amp

No recipe JSON, index, image, or image path was changed for these four reviews.

## Source-backed technique follow-up — Gobi Masala (ID 476, 2026-12-28)

Compared the catalogue's sautéed-cauliflower curry with established North Indian gobi masala and cauliflower-gravy methods.

- Lightly sautéing or briefly blanching florets before simmering them in onion-tomato masala is a recognized way to keep the cauliflower intact. The catalogue's separate 2 tbsp cauliflower oil and 3 tbsp gravy oil are explicitly assigned to separate stages, so the quantities are not an accidental duplicate.
- The two-stage seasoning (turmeric/chilli on the florets, then a separate measured masala for the gravy) is coherent. Amchur or lemon at the finish provides the stated tang; the recipe lists both alternatives.
- The 8–12-minute covered finish is plausible for lightly pre-cooked, bite-sized florets. The instruction to judge tenderness by piercing and add water only if the gravy catches is preferable to relying on time alone.
- The chef tip about blanching is optional and does not contradict the main method. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Yummy Indian Kitchen, “Cauliflower Curry / Gobi Masala”: https://yummyindiankitchen.com/cauliflower-curry-recipe-cauliflower-gravy-gobi-curry/
- From Sushma's Kitchen, “Cauliflower Curry / Gobi Masala”: https://www.fromsushmaskitchen.com/2020/04/cauliflower-curry-gobi-masala.html

## Source-backed technique follow-up — Chole Bhature (ID 508, 2026-12-28)

Compared the catalogue's complete North Indian chole-bhature meal with Punjabi chole and bhatura methods, including the Uttarakhand Open University Indian cookery material and established recipe references.

- The overnight soak, pressure-cooking chickpeas until fully tender, separate onion-tomato masala, whole-spice tempering, amchur/chole masala finish and 20–25-minute curry simmer are coherent. The method correctly treats cooker time as variable with chickpea age and equipment.
- Tea bag use is explicitly optional and removed after cooking; it is a colour aid, not a required flavour ingredient. The separate salt additions are assigned to chickpea cooking and final curry seasoning.
- The bhatura formula (maida, semolina, yogurt, chemical leavening, covered rest) is consistent with no-yeast Punjabi methods. The 175–185°C frying target, small batches and adjustment between batches are practical. The 2-hour dough rest is compatible with the time estimate.
- The recipe clearly separates overnight soaking and dough resting in its approximately 11-hour total. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- WhiskAffair, “Chole Bhature”: https://www.whiskaffair.com/chole-bhature/
- Cook With Manali, “Chole Bhature”: https://www.cookwithmanali.com/chole-bhature/
- Cook With Manali, “How to make Bhatura”: https://www.cookwithmanali.com/how-to-make-bhatura/
- Uttarakhand Open University, “Introduction to Indian Cookery”: https://uou.ac.in/sites/default/files/slm/BHM-401T.pdf

## Source-backed technique follow-up — Churma Ladoo (ID 449, 2026-12-28)

Compared the catalogue's Rajasthani fried-wheat churma ladoo with Sanjeev Kapoor Khazana's Churma Laddoo and AskNestlé's churma ladoo method.

- Whole-wheat flour rubbed with ghee, formed into firm dough pieces, slowly fried until cooked through, cooled, coarsely ground and bound with melted jaggery and ghee is a well-established Rajasthani churma-ladoo process. The catalogue's use of milk for kneading and semolina for texture is a household variation.
- Jaggery should be melted gently and not taken to a hard caramel stage; the recipe explicitly removes it from heat once fluid. Nuts, poppy seeds, cardamom and nutmeg are plausible flavour and texture additions.
- The ¾ cup binding ghee is generous compared with some published formulas. Published fat quantities vary, and the method gives no fixed absorption endpoint; record this as a scale-sensitive richness point rather than a proven error. A future kitchen test could determine whether the full amount is needed for the listed 2 cups of flour. No speculative quantity change made.
- No other source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sanjeev Kapoor Khazana, “Churma Laddoo”: https://www.sanjeevkapoor.com/Recipe/Churma-Laddoo---SK-Khazana.html
- Sanjeev Kapoor Khazana, “Churma Laddoo - SK Khazana”: https://www.sanjeevkapoor.com/Recipe/Churma-Laddoo---SK-Khazana.html
- AskNestlé, “Churma Ladoo (Wheat Flour Ladoo)”: https://www.asknestle.in/recipes/churma-ladoo-wheat-flour-ladoo

## Source-backed technique follow-up — Classic Bengali Sandesh (ID 442, 2026-12-28)

Compared the catalogue's fresh-chenna sandesh with Dassana's Veg Recipes, Cook With Manali, Spice Up The Curry, Sanjeev Kapoor Khazana and Uttarakhand Open University's regional-cuisine teaching material.

- Freshly split milk, rinsed and drained chenna, kneading until smooth, adding fine sugar and gently cooking the mixture on low heat until it just thickens are all documented sandesh methods. Published cooking times vary from about 4–5 to 8–9 minutes with pan and batch size; the catalogue's 5–7-minute range is within that practical spread.
- The recipe correctly warns that overcooking makes the chenna dry and crumbly. Its instruction to keep the finished mixture moist and pliable is central to the desired texture.
- Cardamom, saffron, optional rose/kewra water and nut garnish are reasonable flavour variants. Chilling promptly and keeping fresh chenna sweets refrigerated is appropriate.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Sandesh Recipe (Traditional Bengali Sweet)”: https://www.vegrecipesofindia.com/sandesh-recipe-for-durga-pooja/
- Cook With Manali, “Sandesh - Bengali Sweet”: https://www.cookwithmanali.com/sandesh-bengali-sweet/
- Spice Up The Curry, “Sandesh Recipe (Bengali Sweet Sondesh)”: https://www.spiceupthecurry.com/sandesh-recipe/
- Uttarakhand Open University, “Regional Cuisines of India-II,” Sandesh: https://uou.ac.in/sites/default/files/slm/BHM-602AT.pdf

No recipe JSON, index, image, or image path was changed for these four reviews.

## Source-backed technique follow-up — Coconut Chutney (ID 464, 2026-12-28)

Compared the catalogue's South Indian fresh-coconut chutney with recipes from Madhavi's Everyday Indian, Vidhya's Home Cooking, Achala Food and other South Indian home methods.

- Fresh or thawed coconut, roasted chana dal, green chilli, ginger and water blended to a thick/pourable consistency are a standard chutney base. The catalogue's 1 cup coconut and 2 tbsp roasted gram ratio is directly represented in published versions.
- Mustard seeds, urad dal, dried red chilli, curry leaves and hing form a conventional tempering. The 1 tbsp oil is somewhat generous relative to some small-batch references but within the variation seen in household recipes; no definite quantity defect is established.
- The recipe correctly distinguishes roasted chana dal in the blend from raw urad dal in the tempering. Chilling promptly and preparing close to service are appropriate for fresh coconut chutney.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Madhavi's Everyday Indian, “South Indian Coconut Chutney”: https://www.madhuseverydayindian.com/coconut-chutney/
- Vidhya's Home Cooking, “Coconut Chutney”: https://www.vidhyashomecooking.com/coconut-chutney-for-tiffins/
- Achala Food, “Coconut Chutney Recipe”: https://www.achalafood.com/coconut-chutney-recipe/

## Food-safety and technique follow-up — Curd Rice (Thayir Sadam) (ID 512, 2026-12-28)

Compared the catalogue's South Indian curd rice with established thayir sadam preparations and public food-safety guidance for cooked rice.

- Soft, slightly overcooked short/medium-grain rice folded into fresh yogurt, then finished with mustard, urad dal, curry leaves, chilli and ginger is consistent with South Indian thayir sadam. Milk, carrot and pomegranate are optional household variations.
- The recipe explicitly spreads the rice in a shallow dish, refrigerates it within one hour if not serving promptly, and keeps the finished curd rice chilled. This is a strong, clear control for the Bacillus cereus risk associated with slowly cooled cooked rice.
- New Zealand Ministry for Primary Industries and UK government guidance both advise eating rice immediately or cooling it rapidly and refrigerating it within one hour; reheating does not reliably destroy heat-stable toxin already produced. The catalogue's more conservative wording is appropriate.
- The 1 cup rice to 2 cups water and 2 cups yogurt produces a soft, generous curd-rice texture; the recipe correctly allows milk and final liquid adjustment. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- New Zealand Ministry for Primary Industries, “Bacillus cereus bacteria in rice and other starchy food”: https://www.mpi.govt.nz/food-safety-home/food-poisoning-symptoms-causes/bacillus-cereus-bacteria-rice-starchy-food
- GOV.UK, “Home food fact checker”: https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker
- Sharmis Passions, “Curd Rice”: https://www.sharmispassions.com/curd-rice-thayir-sadam/

## Source-backed technique follow-up — Dahi Aloo (ID 474, 2026-12-28)

Compared the catalogue's North Indian yogurt-based potato curry with established dahi aloo preparations and yogurt-curry technique.

- Boiled and lightly fried potatoes in a spiced yogurt gravy are a recognized North Indian preparation. Cumin, ginger, green chilli, turmeric, coriander, fennel and garam masala provide a coherent flavour profile; kasuri methi is an optional house-style finish.
- Whisking full-fat yogurt, lowering the heat before adding it, and maintaining only a gentle simmer are sound controls against splitting. The small besan slurry provides additional stabilization and is explicitly measured in the ingredients.
- The two 1 tbsp cooking-fat stages correctly account for the listed 2 tbsp total. The alternative oil-plus-butter wording is carried through the method without accidentally adding butter to the ghee version.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Dahi Aloo”: https://www.vegrecipesofindia.com/dahi-aloo-recipe/
- Swasthi's Recipes, “Dahi Aloo”: https://www.indianhealthyrecipes.com/dahi-aloo-recipe/

## Source-backed technique follow-up — Dal Tadka (ID 470, 2026-12-28)

Compared the catalogue's toor/optional masoor dal with Your Food Lab's double-tempering dal tadka, Foodie Trail's dhaba-style double tadka and additional home-style methods.

- Toor dal with optional masoor, pressure-cooked until fully soft and lightly mashed, then simmered in an onion-tomato-spice base is a coherent dal tadka formulation. Pressure-cooker time is correctly left variable and the recipe directs users to follow the appliance's operating and release instructions.
- A first tempering incorporated into the masala followed by a separate hot ghee/garlic/Kashmiri-chilli finish is an established double-tadka style. The listed 3 tbsp first-stage fat and 1 tbsp finishing fat are accounted for in separate steps.
- Kasuri methi is listed as a finishing ingredient and added after the second tadka; this is a sequencing choice, not a missing ingredient. The recipe does not require charcoal smoking and offers a safe stovetop preparation.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Restaurant Style Double Dal Tadka”: https://www.youtube.com/watch?v=yHLSvkxrKg0
- Foodie Trail, “Tadka Dal / Dal Tadka (Dhaba Style / Restaurant Style)”: https://www.foodie-trail.com/recipe_recipe/tarka-dal-dal-tarka-dhaba-style-restaurant-style/
- Food Of Interest, “Dal Tadka”: https://foodofinterest.com/dal-tadka/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Source-backed technique follow-up — Gajar Ka Halwa (ID 452, 2026-12-28)

Compared the catalogue's slow-cooked carrot halwa with Your Food Lab, Dassana's Veg Recipes, Sinfully Spicy and additional traditional milk-and-khoya formulations.

- Grated winter carrots simmered in full-fat milk until tender and the liquid evaporates, followed by khoya, ghee, sugar and cardamom, is a well-established North Indian method. Milk-to-carrot and ghee ratios vary widely; the catalogue's 500 g carrots, 500 ml milk, 100 g khoya and 60 g ghee are a plausible moderate-rich batch.
- The method accounts for all 60 g ghee: most is used for the late sauté and 1 tsp is reserved for the nuts/raisins. The optional cream is listed and added at the correct stage.
- Adding sugar after milk reduction and continuing to cook as the sugar releases moisture is technically sound. The recipe correctly avoids relying on a fixed evaporation percentage and prioritizes tenderness and final consistency.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Your Food Lab / Chef Sanjyot Keer, “Gajar Ka Halwa”: https://www.youtube.com/watch?v=amRCZK34HG0
- Dassana's Veg Recipes, “Carrot Halwa (Gajar Ka Halwa) – 4 Ways”: https://www.vegrecipesofindia.com/gajar-halwa-recipe-gajar-ka-halwa/
- Sinfully Spicy, “Gajar Halwa With Khoya”: https://sinfullyspicy.com/gajar-halwa/

## Source-backed technique follow-up — Gulab Jamun (ID 448, 2026-12-28)

Compared the catalogue's khoya-based gulab jamun with Swasthi's Recipes, J Cooking Odyssey, MadhurasRecipe and Kerala SCERT dairy-technology teaching material.

- Khoya with a small flour binder, optional chemical leavening and only enough milk to form a soft dough is a standard formulation. The recipe's instruction to avoid kneading, shape crack-free balls and keep the dough soft is technically important.
- The 140–150°C frying target is directly consistent with dairy-technology guidance for khoa-based gulab jamun. Gentle movement and small batches help produce an evenly browned outside without a raw centre.
- The syrup is deliberately kept sticky and pourable rather than cooked to a thick thread; this is supported by khoya-jamun references because overly concentrated syrup is absorbed poorly. Warm syrup and a 1–2-hour soak are reasonable, though some recipes allow longer soaking for larger pieces.
- Refrigerating leftovers promptly is appropriate because fresh khoya is used. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Khoya Gulab Jamun”: https://www.indianhealthyrecipes.com/khoya-gulab-jamun-recipe/
- J Cooking Odyssey, “Gulab Jamun with Khoya”: https://www.jcookingodyssey.com/gulab-jamun-khoya/
- Kerala SCERT, “Dairy Technology,” khoa-based products: https://scert.kerala.gov.in/wp-content/uploads/2020/06/10-diary%20technology.pdf

## Food-safety and technique follow-up — Kheer (ID 453, 2026-12-28)

Compared the catalogue's milk-and-rice kheer with Nepal Tourism Board's Nepalese heritage-cuisine recipe, Tilda's rice kheer and Indian rice-pudding methods.

- The catalogue's 2 L milk to 80 g rice makes a creamy, milk-forward kheer; published rice quantities vary considerably by region and desired thickness. Slow simmering, stirring to prevent scorching, and adding sugar after the rice softens are all established methods.
- The 1 tbsp ghee is accounted for between sautéing the rice and frying the nuts. Cardamom, saffron, cashews, almonds, pistachios and optional raisins are coherent additions; rose water is added off heat.
- The recipe instructs prompt cooling in shallow containers and refrigeration within two hours. This is a sensible conservative handling instruction for a milk dessert. The stated 3–4-day refrigerated use window is consistent with general cooked-leftover guidance, provided the kheer is cooled and stored promptly at safe refrigerator temperature.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Nepal Tourism Board, “Experience Nepal: Globalizing Nepalese Heritage Cuisine,” Kheer: https://trade.ntb.gov.np/wp-content/uploads/2018/05/Experience_Nepal_Globalizing_Nepalese_Heritage_Cuisine_Recipe_Book.pdf
- Tilda, “Rice Kheer with Jasmine Rice”: https://www.tilda.com/recipes/rice-kheer-with-jasmine-rice/
- New Zealand Ministry for Primary Industries, “Bacillus cereus bacteria in rice and other starchy food”: https://www.mpi.govt.nz/food-safety-home/food-poisoning-symptoms-causes/bacillus-cereus-bacteria-rice-starchy-food

## Source-backed technique follow-up — Jalebi (ID 437, 2026-12-28)

Compared the catalogue's yogurt-fermented jalebi batter with King Arthur Baking's jalebi recipe and additional South Asian jalebi methods.

- A flour-and-yogurt batter fermented at room temperature, piped into hot oil, then dipped in warm saffron/cardamom syrup is a documented jalebi process. King Arthur's recipe also uses a long room-temperature fermentation and a syrup in the same approximate temperature region.
- The catalogue's 8–12-hour room-temperature rest (or 4–5 hours in a warm place) matches its 5–13-hour overall estimate once preparation and frying are included. Baking powder is an additional leavening aid and does not negate the fermentation step.
- A 170–175°C frying target, thick but flowing batter, short syrup dip and service while fresh are sensible controls for a crisp exterior. The syrup's light one-string target is a recognized home-style approach; the recipe warns against testing hot syrup with fingers.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- King Arthur Baking, “Jalebi”: https://www.kingarthurbaking.com/recipes/jalebi-recipe
- King Arthur Baking, “Jalebi: A South Asian sweet worth breaking out the fryer for”: https://www.kingarthurbaking.com/blog/2021/09/13/homemade-jalebi-south-asian-fried-sweet

No recipe JSON, index, image, or image path was changed for these four reviews.

## Source-backed technique follow-up — Classic Indian Chole (ID 468, 2026-12-28)

Compared the catalogue's North Indian chickpea curry with Cook With Manali's Punjabi chole, Custer Dhaba, Indian Ambrosia and additional Punjabi preparations.

- Overnight soaking, pressure-cooking dried chickpeas until fully tender, reserving cooking liquid and simmering the chickpeas in an onion-tomato masala are established methods. The recipe correctly makes cooker timing dependent on chickpea age and appliance, and offers a longer stovetop option.
- The 2 large onions, 2 large tomatoes, 2 tbsp oil and measured ginger-garlic/spice quantities are plausible for 1 cup dried chickpeas or 2½–3 cups canned chickpeas. Published versions vary in oil, whole spices and whether tea is used for colour; none establishes a clear defect in this simpler home-style formula.
- Amchur or lemon is an appropriate tangy finish; reserved chickpea cooking liquid is used to build body. The recipe does not make a strict Amritsari/Pindi claim and its onion-tomato base is accurately described as a general North Indian chole.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cook With Manali, “Punjabi Chole (Chickpeas Curry)”: https://www.cookwithmanali.com/punjabi-chole-chickpeas-curry/
- Custer Dhaba, “Punjabi Chole Recipe”: https://custerdhaba.com/punjabi-chole.html
- Indian Ambrosia, “Punjabi Chole Recipe”: https://indianambrosia.com/punjabi-chole-recipe/

## Regional identity and technique follow-up — Coconut-Based Gravy (Thengai Kuzhambu Style) (ID 526, 2026-12-28)

Compared the catalogue's roasted-coconut and tamarind gravy with Tamil Nadu/Nanjil Nadu thengai aracha kuzhambu and related coconut kuzhambu preparations.

- Roasting coriander, cumin, pepper and dried chillies; sautéing shallots and aromatics; browning fresh coconut; grinding with tamarind; and simmering the paste in a mustard/curry-leaf tempering are documented South Tamil Nadu coconut-kuzhambu techniques.
- The source recipes differ in the precise spice mix, use of dal, oil and vegetables. The catalogue's optional fennel, ginger-garlic and mixed-vegetable pathway is a house-style variation; the broad “Thengai Kuzhambu Style” label is appropriately qualified rather than claiming one canonical recipe.
- The 1–1½ cups water is an adjustable starting point for 1 cup coconut and the recipe explicitly directs a gentle 10–15-minute simmer with stirring to prevent the paste catching. The caution against a hard boil is reasonable for a concentrated coconut emulsion.
- Rice is the strongest regional serving match; idli and dosa are plausible alternatives. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Subbus Kitchen, “Thengai Varuthu Aracha Kuzhambu”: https://www.subbuskitchen.com/thengai-varuthuaraitha-kuzhambu/
- Subbus Kitchen, “Ulli Thengai Aracha Kuzhambu”: https://www.subbuskitchen.com/ulli-thengai-araitha-kozhambu/
- Subbus Kitchen, “Coconut Garlic Kuzhambu”: https://www.subbuskitchen.com/coconut-garlic-kuzhambu-recipe-thengai/

## Technique and food-storage follow-up — Dhaniya Chutney (ID 457, 2026-12-28)

Compared the catalogue's fresh coriander chutney with Dassana's Veg Recipes coriander chutney and other hari-chutney preparations, plus food-science guidance on fresh herb dips.

- Fresh coriander leaves and tender stems, green chilli, ginger, lemon and roasted cumin form a well-established dhania chutney base. The 2 tightly packed cups coriander with only 2–3 tbsp water is plausible for a thick one-cup condiment; water is correctly added gradually.
- Optional garlic and yogurt are common household variations. The yogurt is incorporated after the base is blended, and the recipe correctly recommends adding it close to serving and keeping the finished condiment chilled.
- The 1–2-day refrigerated use guidance is appropriately conservative for a fresh, unpreserved herb dip. BARC describes mint-coriander dip as highly perishable under ambient storage, supporting the recipe's prompt refrigeration rather than any room-temperature shelf-life claim.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Coriander Chutney (Cilantro Chutney)”: https://www.vegrecipesofindia.com/coriander-chutney/
- Bhabha Atomic Research Centre, “Preservative-free Shelf Stable Ready-to-Eat Blended Mint Coriander Spice Dip”: https://www.barc.gov.in/technologies/ab66ftd/index.html

## Technique and dairy-storage follow-up — Doodh Barfi (ID 440, 2026-12-28)

Compared the catalogue's scratch-made milk-solid barfi with milk-reduction methods and traditional khoya-based barfi techniques.

- Starting with 1 L full-fat milk and reducing it in a heavy pan to thick, grainy milk solids before adding sugar, ghee and cardamom is a valid from-scratch method. It is distinct from quicker recipes that start with milk powder or purchased khoya; those shortcuts are not directly comparable.
- The instructions correctly emphasize frequent stirring and scraping, since milk solids can scorch as moisture falls. Adding sugar only after reduction and cooking until the mixture leaves the pan sides is a practical setting cue.
- Two teaspoons ghee for 1 L milk is a restrained enrichment rather than a rich commercial mithai formula; the recipe does not claim a soft, high-fat mawa burfi. The 2–3-hour estimate is explicitly variable with pan width and heat. The 20-piece yield depends on tray size and cut size but is plausible as small mithai portions.
- Prompt cooling and refrigeration are appropriate for a sweet made from fresh milk solids. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Mildly Indian, “Doodh Barfi”: https://mildlyindian.com/doodh-barfi-milkpowder-fudge/ (the article distinguishes the quick milk-powder method from starting with whole milk and reducing it to mawa)
- General milk-solid reduction technique cross-check: https://www.vegrecipesofindia.com/khoya-recipe-mawa-recipe/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional technique follow-up — Jodhpuri Mirchi Vada (ID 463, 2026-12-28)

Compared the catalogue's stuffed Rajasthani chilli fritters with Chef Ranveer Brar's Jodhpuri method, Mamta's Kitchen's two Jodhpur variants and other regional preparations.

- Large, thick-walled Bhavnagri-type chillies slit lengthwise, optionally deseeded, filled with spiced mashed potato, coated in besan batter and deep-fried over steady medium heat are the defining Jodhpur-style method. The catalogue's potato filling uses cumin, fennel, coriander, amchur and ginger; these are consistent with documented versions.
- Rice flour in the besan coating is a plausible crispness variation. Batter thickness, pepper size and frying time vary; the catalogue's 170–175°C target and 5–7-minute range are reasonable for large stuffed peppers and include a tenderness check.
- The yield of 8–10 pieces is consistent with the stated pepper count. Cooling the filling before stuffing and drying the washed peppers are sound practical controls.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Ranveer Brar, “Jodhpuri Mirchi Vada”: https://www.youtube.com/watch?v=Bq13NfBy_0Q
- Mamta's Kitchen, “Mirchi Vada Stuffed Green Chillies Jodhpur Style”: https://www.mamtaskitchen.com/recipe_display.php?id=10277
- Cubes N Juliennes, “Jodhpuri Mirchi Vada”: https://www.cubesnjuliennes.com/jodhpuri-mirchi-vada-html/

## Regional fermentation and steaming follow-up — Goan Sannas (ID 503, 2026-12-28)

Compared the catalogue's rice-and-coconut steamed cakes with Goan sannas recipes from Celebration in My Kitchen, NDTV Food and Aromatic Essence.

- Goan sannas are characterized by a fermented rice batter with coconut, traditionally leavened with toddy; yeast is a recognized substitute when toddy is unavailable. The recipe clearly separates the toddy and yeast alternatives and explicitly avoids combining both starters.
- Parboiled/red rice, coconut and a small amount of cooked rice for softness are plausible. The listed ½ cup toddy for 1 cup rice is lower than some published ratios, but the recipe allows warm water as needed during grinding; batter consistency and a visible rise are the controlling cues. No proven liquid shortfall can be established from the written method.
- Fermentation duration varies by starter and ambient temperature. The recipe uses 6–8 hours and directs the cook to wait for a noticeable rise and bubbles rather than relying on time alone. Published toddy methods can ferment faster in warm conditions.
- A 12–15-minute steam and skewer/centre-set check are consistent with published sannas methods. The description appropriately identifies both Goan and Mangalorean traditions and does not claim exclusive origin.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Celebration in My Kitchen, “Sannas”: https://www.celebrationinmykitchen.com/sannas/sannas
- NDTV Food, “Sannas Recipe”: https://food.ndtv.com/recipe-sannas-218364
- Aromatic Essence, “Sanna | Sannas | Goan Steamed Rice Cakes”: https://aromaticessence.co/sanna-sannas-goan-steamed-rice-cakes/

## Technique and yield follow-up — Hara Bhara Kebab (ID 416, 2026-12-28)

Compared the catalogue's spinach, peas and potato patties with Cook With Manali, Dassana's Veg Recipes, Patak's, SBS Hindi and other North Indian restaurant-style methods.

- Blanching spinach, squeezing it very dry, combining with peas and potato, then binding with breadcrumbs and cornflour/besan before shaping and shallow-frying is a well-established hara bhara kebab technique. The recipe correctly treats moisture removal as the key to shape retention.
- The 2 cups spinach, ½ cup peas and one potato form a relatively green-forward mixture. Paneer and garlic are explicitly optional; cashews are used as a topping, consistent with restaurant-style versions.
- Yield of 12–15 medium kebabs is more dependent on actual drained spinach weight and portion size than the source recipes' differing yields. Flagged as portion-sensitive, not a demonstrated error: the recipe defines 2–3-inch patties and the binder is added only until the mixture holds together.
- Shallow-frying 3–4 minutes per side and the alternative 190°C oven method are plausible; the recipe correctly makes baking time depend on thickness and browning.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cook With Manali, “Hara Bhara Kebab”: https://www.cookwithmanali.com/hara-bhara-kebab/
- Dassana's Veg Recipes, “Hara Bhara Kabab”: https://www.vegrecipesofindia.com/hara-bhara-kabab/
- Patak's, “Hara Bhara Kebab”: https://www.pataks.co.uk/recipes/hara-bhara-kebab
- SBS Hindi, “Hara bhara kebab”: https://www.sbs.com.au/language/hindi/en/article/perfect-for-australian-winter-parties-hara-bhara-kebab/4zl408v6f

## Technique follow-up — Idiyappam (String Hoppers) (ID 502, 2026-12-28)

Compared the catalogue's hot-water rice-flour dough and press-steamed nests with ICAR–Central Rice Research Institute's Kerala idiyappam recipe and established Kerala string-hopper methods.

- Finely roasted rice flour mixed with salt, boiling water added gradually, brief kneading into a soft non-cracking dough, pressing through a fine idiyappam mould and steaming on greased plates are directly supported by ICAR's Kerala recipe.
- The catalogue's 1½–2 cups hot water for 2 cups flour corresponds to 0.75–1 cup water per cup flour, within the range of the ICAR recipe (1¼–1½ cups for 1½ cups flour). The instruction correctly prioritizes dough texture over forcing all the water into the flour.
- An 8–10-minute steam is close to ICAR's 7–9-minute method; the recipe also checks that the strands are cooked through rather than floury. Coconut garnish and coconut-milk/curry accompaniments are appropriate.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- ICAR–Central Rice Research Institute, “Idiyappam” (Kerala recipe): https://icar-crri.in/wp-content/uploads/2023/05/final_book_ldas.pdf
- Jinoo's Kitchen, “Idiyappam recipe, Kerala Nool puttu”: https://www.jinooskitchen.com/idiyappam-recipe-with-rice-flour/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Source-backed follow-up — Idli (ID 501, 2026-12-28)

Compared the catalogue's parboiled-rice/urad batter, soaking, fermentation and steaming with ICAR/food-industry and appliance idli methods.

- The 3:1 rice-to-urad ratio, optional poha, separately ground fluffy urad batter, coarser rice batter and warm fermentation are established approaches. Published ratios and fermentation times vary with rice, dal and room temperature.
- The recipe's refrigeration during longer soaking is a conservative handling choice. Fermentation is correctly judged by visible rise and an airy batter rather than time alone.
- **Correction:** Removed a verbatim duplicated “stir batter gently / fill moulds” instruction from the steaming stage. The steaming method, 10–12-minute range and doneness check remain unchanged.
- No other source-backed defect requiring a recipe edit was found. Preserve image and image path.

Sources:
- Hawkins Cookers, “Idli”: https://www.hawkinscookers.com/Cookbooks/IM%20153%20-%20HAWKINS%20IDLI%20STAND.pdf
- Bosch Home, “Recipe Book — Idli”: https://media3.bosch-home.com/Documents/24883530_Recipe_book_A4.pdf

## Source-backed technique follow-up — Jeera Rice (ID 517, 2026-12-28)

Compared the catalogue's absorption-cooked basmati jeera rice with standard basmati absorption methods and Indian cumin-rice formulations.

- Rinsing and soaking basmati, draining it, blooming cumin and whole spices in ghee, coating the rice, then simmering covered and resting before fluffing are coherent absorption-cooking steps.
- The stated 1½–1¾ cups water per cup of soaked rice is within the range used by home-cooking methods, but the exact amount varies with rice age, soaking/draining, pan width and lid seal. The recipe explicitly allows adjustment and a small hot-water correction near the end.
- The time estimate correctly includes the 20–30-minute soak and the covered cook/rest. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Jeera Rice”: https://www.vegrecipesofindia.com/jeera-rice-recipe/
- Cook With Manali, “Jeera Rice”: https://www.cookwithmanali.com/jeera-rice/

## Source-backed technique follow-up — Kachumber Salad (ID 459, 2026-12-28)

Compared the catalogue's cucumber-tomato-onion salad with The Steaming Pot, Tea for Turmeric, Tesco and a university international recipe collection.

- Cucumber, tomato, onion, coriander, lemon/lime, roasted cumin and optional chilli/black salt are a well-established kachumber combination. The catalogue's 1 cup each cucumber and tomato with ½ cup onion is a plausible balanced four-serving batch.
- Deseeding watery vegetables, uniform small dice and dressing immediately before serving all support the stated crisp texture. Sources vary between immediate tossing and dressing shortly before service; the recipe's make-ahead separation is practical.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- The Steaming Pot, “Kachumber Salad”: https://www.steamingpot.com/kachumber-salad/
- Tea for Turmeric, “Super Simple Kachumber Salad”: https://www.teaforturmeric.com/kachumber-salad/
- Tesco, “Make-ahead Kachumber”: https://www.tesco.com/recipes/en-GB/recipe/make-ahead-kachumber

## Source-backed method reconciliation — Kadai Mushroom (ID 527, 2026-12-28)

Compared the catalogue's freshly ground kadai masala, sautéed mushrooms and onion-tomato gravy with Dassana's Veg Recipes, NDTV Food, Chef Nilesh Limaye and other kadai mushroom methods.

- Freshly roasting coriander, cumin, dried chillies, cloves, cinnamon, cardamom and pepper; sautéing mushrooms separately; cooking an onion-tomato base; then finishing with capsicum and kasuri methi are all established kadai mushroom techniques.
- **Correction:** The ingredient list contained a separate large onion under “For the Curry” that the original method never used. Changed it to onion petals/squares and added them with the capsicum for a brief stir-fry. This uses the listed ingredient and matches documented kadai-style use of onion squares while retaining bite.
- The two medium onions remain assigned to the onion-tomato base. The listed 2–3 tbsp oil covers mushroom searing and the gravy stage; no duplicate fat addition was introduced.
- No image, image path, recipe identity or index entry was changed.

Sources:
- Dassana's Veg Recipes, “Kadai Mushroom”: https://www.vegrecipesofindia.com/kadai-mushroom-recipe/
- NDTV Food, “Kadai Mushroom Recipe”: https://food.ndtv.com/food-drinks/kadai-mushroom-recipe-how-to-make-this-lip-smacking-delicacy-at-home-1773834
- Chef Nilesh Limaye, “Kadai Mushroom”: https://www.kalnirnay.com/blog/october-2022/the-most-incredible-recipe-about-kadai-mushroom-youll-ever-read/
- Foodies Terminal, “Kadai Mushroom”: https://foodiesterminal.com/kadai-mushroom/

No image files or paths were changed in this review group.

## Source-backed technique follow-up — Kaju Katli (ID 441, 2026-12-28)

Compared the catalogue's cashew-to-sugar ratio, syrup stage, dough handling and rolling with Swasthi's Recipes, Hebbars Kitchen, Dassana's Veg Recipes and Subbus Kitchen.

- 250 g cashews to 125 g sugar is a 2:1 nut-to-sugar ratio, a recognized less-sweet kaju katli formulation. The 60 ml water is consistent with recipes using a light one-thread syrup; the cashew powder is cooked until it comes together rather than being dried into a brittle mass.
- Pulsing/grinding in short bursts and sifting are important to avoid releasing too much cashew oil and to keep the finished texture smooth. Published advice differs on whether to chill or use room-temperature cashews; this is a technique variation, not a proven defect in the current recipe.
- Cooling until safe to handle before kneading, rolling between parchment and cutting while the dough remains pliable are sensible handling steps. The optional rose/kewra water and silver leaf are appropriate finishing variations.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Kaju Katli Recipe”: https://www.indianhealthyrecipes.com/kaju-katli-kaju-barfi/
- Hebbars Kitchen, “Kaju Katli Recipe”: https://hebbarskitchen.com/kaju-katli-recipe-kaju-barfi-recipe-2/
- Dassana's Veg Recipes, “Kaju Katli”: https://www.vegrecipesofindia.com/kaju-katli-recipe-kaju-katli/
- Subbus Kitchen, “Kaju Katli”: https://www.subbuskitchen.com/kaju-katli-cashew-burfi/

## Technique and dairy-handling follow-up — Kalakand (ID 443, 2026-12-28)

Compared the catalogue's milk-reduced paneer kalakand with traditional milk-curdling and paneer/condensed-milk shortcut variants.

- Reducing full-fat milk, adding fresh paneer/chenna, then cooking with condensed milk and sugar until the mass leaves the pan is a recognized grainy kalakand method. Published versions vary from traditional milk-only reduction/curdling to quicker paneer-condensed-milk versions; the catalogue deliberately combines milk reduction with fresh or purchased paneer.
- The extra litre of milk is clearly reserved only for making paneer from scratch; the litre for reduction remains separate. The acid is only used in the scratch-paneer path, and the method explicitly skips it when purchased paneer is used.
- The 2–2½-hour estimate is plausible for milk reduction and setting, with extra time noted for paneer preparation. Prompt cooling and refrigeration are appropriate for this fresh-dairy sweet.
- **Correction:** Marked edible silver leaf as optional in the ingredient list and made the method conditional, matching the description's existing “optional” wording.
- No other source-backed defect requiring a recipe edit was found. Preserve image and image path.

Sources:
- Dassana's Veg Recipes, “Quick Kalakand”: https://www.vegrecipesofindia.com/kalakand-recipe-quick-kalakand-recipe/
- Sandhiya's Cookbook, “Kalakand Recipe”: https://www.sandhiyascookbook.com/2024/10/kalakand-recipe-indian-milk-cake.html
- Zerotherapy, traditional milk-curdled kalakand preparation: https://zerotherapy.com/books/Recipes%20Book.pdf

## Regional identity and technique follow-up — Kopra Paak (ID 445, 2026-12-28)

Compared the catalogue's fresh-coconut/khoya burfi with Gujarati kopra paak methods from Spice Up The Curry, Neha's Cook Book, Mayuri's Jikoni and Times of India.

- Fresh grated coconut, khoya/mawa, sugar, milk, ghee, saffron and cardamom are all established kopra paak ingredients. Some recipes combine coconut, sugar and milk directly and reduce; others prepare sugar syrup before adding mawa and coconut. The catalogue uses the latter approach.
- The 4 tbsp ghee is allocated across coconut sauté (2 tbsp), khoya cooking (1 tbsp) and final cooking (1 tbsp), so the full quantity is accounted for. A 1½-cup sugar quantity is sweet relative to some formulations, but published ratios vary with fresh versus desiccated coconut, khoya amount and desired mithai firmness; no clear quantity error is established.
- A light one-string syrup and cooking the combined mixture until it leaves the pan are consistent setting cues. Cooling completely before cutting is important to avoid a soft, collapsing slab.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Spice Up The Curry, “Kopra Pak Recipe (Gujarati Topra Pak)”: https://www.spiceupthecurry.com/kopra-pak-coconut-burfi-recipe/
- Neha's Cook Book, “Kopra Pak Recipe”: https://www.nehascookbook.com/kopra-pak-recipe-gujarati-topra-pak-nariyal-ki-barfi-coconut-barfi/
- Mayuri's Jikoni, “Fresh Coconut Barfi”: https://mayuris-jikoni.com/2015/11/04/coconut-barfi/
- Times of India, “Kopra Pak”: https://recipes.timesofindia.com/recipes/kopra-pak/amp_recipeshow/60119187.cms

## Regional identity and food-safety follow-up — Kori Gassi (ID 487, 2026-12-28)

Compared the catalogue's Mangalorean chicken curry with Karnataka Tourism's regional cuisine material, Kannamma Cooks, Maunika Gowardhan and Archana's Kitchen.

- Kori gassi is a Mangalorean coastal chicken curry built around coconut, dried red chillies, coriander, cumin, pepper, fenugreek and tamarind. Freshly ground coconut-spice paste and curry leaves are appropriate regional markers.
- The catalogue's onion-tomato base and optional poppy seeds are house-style variations; it does not claim to be the only canonical Bunt/Mangalorean formulation. Other sources use coconut milk, roasted coconut or a different onion/tempering sequence.
- The 1 kg bone-in chicken to 1 cup coconut and 8–10 dried chillies is a generous, spicy family-style batch. The method accounts for all listed ingredients and the 25–30-minute covered simmer is controlled by the explicit 74°C internal chicken endpoint, not time alone.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Karnataka Tourism, “Karnataka Cuisine” (Mangalore Chicken Curry/Kori Ghassi): https://karnatakatourism.org/wp-content/uploads/2020/05/Karnataka-Cuisine.pdf
- Kannamma Cooks, “Kori Gassi – Mangalorean Chicken Curry”: https://www.kannammacooks.com/kori-gassi/
- Maunika Gowardhan, “Kori Ghassi”: https://maunikagowardhan.co.uk/cook-in-a-curry/kori-ghassi-mangalorean-chicken-curry-with-curry-leaves-chillies-and-coconut-milk/
- Archana's Kitchen, “Kori Gassi Recipe”: https://www.archanaskitchen.com/recipe/kori-gassi-mangalorean-style-chicken-curry-in-coconut-gravy

No recipe images or image paths were changed in this review group.

## Food-safety and regional technique follow-up — Lemon Rice (ID 514, 2026-12-28)

Compared the catalogue's freshly cooked lemon rice with Subbus Kitchen, Archana's Kitchen, Tarla Dalal and South Indian elumichai sadam/chitranna methods, plus cooked-rice safety guidance already applied in the Curd Rice audit.

- Mustard seeds, curry leaves, dried and green chillies, turmeric, peanuts, sesame oil and fresh lemon juice are a well-established South Indian lemon-rice tempering. Optional cumin and optional sugar are acceptable household variations.
- The raw-rice water range distinguishes aged basmati from Sona Masoori; the recipe correctly allows adjustment by variety. Adding lemon after the tempering and rice are combined and removing the pan from heat preserves fresh citrus aroma.
- **Food-safety strength:** The method spreads cooked rice in a shallow dish and refrigerates within one hour if not mixed/served promptly; it explicitly states lemon juice does not make cooked rice safe at room temperature. Chilled rice is reheated until steaming hot throughout before serving.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Subbus Kitchen, “Lemon Rice”: https://www.subbuskitchen.com/lemon-rice/
- Archana's Kitchen, “Lemon Rice / Elumichai Sadam / Chitranna”: https://www.archanaskitchen.com/recipe/lemon-rice-recipe-elumichai-sadam-chitranna
- New Zealand Ministry for Primary Industries, “Bacillus cereus bacteria in rice and other starchy food”: https://www.mpi.govt.nz/food-safety-home/food-poisoning-symptoms-causes/bacillus-cereus-bacteria-rice-starchy-food

## Source-backed technique follow-up — Makhani Gravy (ID 406, 2026-12-28)

Compared the catalogue's tomato-cashew butter gravy with Uttarakhand Open University's Indian cookery material, Indian hotel-management teaching resources and NDTV Food's makhani gravy formulation.

- A boiled/blanched tomato base, cashew paste, butter, whole spices, red chilli, kasuri methi and optional cream are standard makhani-gravy components. The catalogue's cashews are softened with the tomatoes before blending, which is a practical alternative to separately soaking and grinding them.
- The 1½ tbsp butter is accounted for as ½ tbsp in the initial tempering and 1 tbsp at the finish. Oil is separately listed to prevent the butter from browning too quickly.
- The 4–5-minute blanch, gentle 10-minute simmer and final butter/cream enrichment are plausible for this small 1½-cup batch. The description accurately states that cream is optional and the gravy is a base for several dishes, not a complete curry by itself.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Uttarakhand Open University, “Introduction to Indian Cookery,” Makhni Gravy: https://www.uou.ac.in/sites/default/files/slm/BHM-401T.pdf
- CBSE Skill Education, “Food Production XII,” Makhani Gravy: https://skilleducation.cbseit.in/web_material/publications/2020-2021/srsec/809_FOOD_PRODUCTION-XII.pdf
- NDTV Food, “Makhani Gravy Recipe”: https://food.ndtv.com/recipe-makhani-gravy-952364

## Technique and assembly follow-up — Malai Kofta Curry (ID 483, 2026-12-28)

Compared the catalogue's paneer-potato koftas and cashew-tomato cream gravy with Dassana's Veg Recipes, Cook With Manali, Maunika Gowardhan, Tarla Dalal and other restaurant-style methods.

- Paneer and boiled potato bound with flour/cornstarch, optionally enriched with nuts and raisins, then deep-fried until golden is a well-established malai-kofta style. The catalogue's test-kofta procedure and reserved binder are particularly useful controls against breakage.
- Onion-tomato masala, soaked cashew paste, cream, garam masala and a gentle simmer are consistent with common North Indian restaurant gravies. Published recipes vary in whether koftas are stuffed or nuts/raisins are mixed into the outer mixture; the catalogue clearly uses the latter.
- The instruction to keep koftas separate and add only at plating is supported by sources that warn soft paneer-potato dumplings can disintegrate if left simmering in gravy. The 1 hr 15 min estimate is plausible for frying plus gravy preparation.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Malai Kofta”: https://www.vegrecipesofindia.com/malai-kofta/
- Cook With Manali, “Malai Kofta”: https://www.cookwithmanali.com/malai-kofta/
- Maunika Gowardhan, “Mughlai Malai Kofta”: https://maunikagowardhan.co.uk/cook-in-a-curry/mughlai-malai-kofta/
- Tarla Dalal, “Malai Kofta”: https://www.youtube.com/watch?v=7iPcKpxcQ4M

## Fermentation and regional technique follow-up — Masala Dosa (ID 505, 2026-12-28)

Compared the catalogue's rice/urad/poha batter and potato masala with South Indian dosa methods and institutional/established recipe references.

- Separate soaking and grinding of rice and urad dal, optional chana dal, fenugreek, poha for softness, warm fermentation until visibly risen, and a thin spread on a hot tawa are established dosa techniques. Exact ratios and fermentation time vary by rice, dal and ambient temperature.
- The recipe's refrigerator control for soaking beyond four hours is conservative. It correctly uses visible rise, bubbles and pleasant tang rather than clock time alone; batter is folded gently after fermentation and thinned only as needed for spreading.
- The potato filling's mustard, dals, curry leaves, onion, chilli and turmeric is a conventional masala-dosa filling. Serving with chutneys and sambar is appropriate. The recipe correctly keeps each dosa crisp by serving immediately.
- The 74°C/15-second internal-temperature check is more conservative than most dosa recipes require, but it is not harmful and does not create a cooking defect.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Archana's Kitchen, “Masala Dosa”: https://www.archanaskitchen.com/masala-dosa-recipe
- Cook With Manali, “Masala Dosa”: https://www.cookwithmanali.com/masala-dosa/
- Hawkins Cookers, “Idli” (rice/urad batter ratio and steaming method): https://www.hawkinscookers.com/Cookbooks/IM%20153%20-%20HAWKINS%20IDLI%20STAND.pdf

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional technique follow-up — Matar Paneer (ID 478, 2026-12-28)

Compared the catalogue's North Indian peas-and-paneer curry with Tea for Turmeric, Kunal Kapur, Lathi's Kitchen and Binjal's Veg Kitchen.

- Paneer and green peas simmered in an onion-tomato masala with cumin, coriander, turmeric, chilli, garam masala and kasuri methi are a standard matar paneer profile. Fresh and frozen peas are both suitable; the recipe distinguishes their handling.
- The 250 g paneer and 1 cup peas for four servings are within common home-cooking proportions. Briefly sautéing paneer is optional, and warming it gently near the end avoids a rubbery texture.
- Cream or yogurt is correctly treated as an optional enrichment; the method lowers the heat before adding yogurt to reduce splitting. The separate oil stages for paneer and gravy are clearly accounted for.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Tea for Turmeric, “Matar Paneer”: https://www.teaforturmeric.com/matar-paneer/
- Chef Kunal Kapur, “Matar Paneer”: https://www.youtube.com/watch?v=AYpuNjgMrXQ
- Lathi's Kitchen, “Matar Paneer”: https://www.lathiskitchen.org/matar-paneer/

## Technique and portion follow-up — Medu Vada (ID 455, 2026-12-28)

Compared the catalogue's whole-urad vada batter, aeration, shaping and frying with Dassana's Veg Recipes, Hebbars Kitchen, Oventales and Chef Ranveer Brar.

- Whole or split skinless urad dal soaked for 4–5 hours, ground with minimal water to a thick fluffy batter, seasoned with ginger/chilli/curry leaves/pepper/cumin, shaped with a central hole and deep-fried are standard medu vada techniques.
- The catalogue's 2 cups urad dal is a double-batch scale relative to many one-cup reference recipes; its 8-serving yield is plausible for a shared breakfast/snack. The small optional rice-flour amount is a minor crispness aid, not the primary binder.
- The recipe appropriately describes the water-float test as only a rough clue and emphasizes visible batter structure. The 170–175°C oil target and 4–5-minute fry window are reasonable for small-to-medium vadas, with colour and cooked-through texture as the practical endpoint.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Medu Vada”: https://www.vegrecipesofindia.com/medu-vada-recipe-medu-vada/
- Hebbars Kitchen, “Medu Vada”: https://hebbarskitchen.com/medu-vada-recipe-medhu-vadai/
- Oventales, “Medu Vada”: https://oventales.com/medu-vada/
- Chef Ranveer Brar, “Medu Vada”: https://www.youtube.com/watch?v=ng3_Q8G6KGs

## Technique and food-storage follow-up — Mint Chutney (Pudina Chutney) (ID 456, 2026-12-28)

Compared the catalogue's mint-coriander chutney with Dassana's Veg Recipes, Nish Kitchen, Maayeka and Indian culinary teaching material.

- Equal packed cups of mint and coriander, green chilli, ginger, lemon, roasted cumin, salt and a little sugar are a well-established mint-coriander chutney combination. Tender coriander stems can be used; removing thick mint stems helps avoid bitterness.
- Optional garlic and yogurt are common variations. The recipe blends the herb base first and folds in yogurt only for the creamy variation, which is consistent with published methods.
- The 1–2-day refrigerated guidance is conservative and appropriate for a fresh herb condiment; the recipe explicitly calls for a clean covered container and prompt refrigeration.
- **Correction:** Consolidated two repeated freezing instructions into one clear instruction to freeze in ice-cube trays or other small portions and thaw in the refrigerator.
- No other source-backed defect requiring a recipe edit was found. Preserve image and image path.

Sources:
- Dassana's Veg Recipes, “Pudina Chutney”: https://www.vegrecipesofindia.com/pudina-chutney-recipe/
- Nish Kitchen, “Coriander Mint Chutney”: https://nishkitchen.com/mint-chutney-pudina-chutney/
- Maayeka, “Green Chutney, Mint and Coriander Chutney”: https://maayeka.com/2016/11/green-chutney-mint-and-coriander-chutney.html
- Maharashtra State Bureau of Textbook Production, “Mint (Pudina) Chutney”: https://books.ebalbharati.in/pdfs/990903000004.pdf

## Technique and food-safety follow-up — Mixed Vegetable Salad (ID 460, 2026-12-28)

Compared the catalogue's mixed vegetable salad with Sanjeev Kapoor's mixed vegetable salad, Mamta's Kitchen's North Indian seasonal salad, Swasthi's vegetable salad and Indian chaat-style salad methods.

- Cucumber, carrot, tomato, capsicum and onion with lemon, green chilli, coriander and roasted cumin are a conventional Indian chopped-salad base. Peas and boiled potato make this a more substantial mixed-vegetable variation; raw mango, onion and garnishes are correctly marked optional.
- The recipe's washing-before-cutting, draining/cooling cooked vegetables promptly, keeping prepped components refrigerated and dressing shortly before serving are sensible hygiene and texture controls.
- The 25-minute estimate is plausible for chopping and boiling/cooling a small amount of peas and potato, though it depends on whether those items are already cooked. The recipe explicitly allows omission of potato and other optional vegetables.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sanjeev Kapoor, “Kachumber Salad” (cucumber, tomato, onion, capsicum, carrot and lemon): https://www.sanjeevkapoor.com/Recipe/Kachumber-Salad.html
- Mamta's Kitchen, “Kachumbar Salad North Indian”: https://www.mamtaskitchen.com/recipe_display.php?id=13131
- Swasthi's Recipes, “Vegetable Salad”: https://www.indianhealthyrecipes.com/vegetable-salad/

No image files or image paths were changed in this review group.

## Technique and food-storage follow-up — Motichoor Ladoo (ID 436, 2026-12-28)

Compared the catalogue's fine besan boondi, syrup absorption and ladoo shaping with Dassana's Veg Recipes, Hebbars Kitchen, Subbus Kitchen and IFB's motichoor-laddu method.

- One cup besan with approximately ¾ cup water makes a flowing batter for tiny boondi; the exact water varies with flour. A perforated boondi ladle, moderate frying and stopping before the pearls become crisp are central to the soft motichoor texture.
- One cup sugar to ½ cup water cooked to a light one-thread stage is supported by IFB and Dassana. The catalogue's saffron, cardamom and optional rose water are standard flavourings.
- The 25-small-ladoo yield is plausible for the stated one-cup besan batch; published yields vary with pearl size and portioning. The recipe includes saffron-infused milk and correctly directs prompt cooling and covered refrigeration rather than claiming an ambient shelf life.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Motichoor Ladoo”: https://www.vegrecipesofindia.com/motichoor-ladoo-recipe-motichur-laddu/
- IFB, “How to Make Motichoor Ladoo at Home”: https://www.ifbappliances.com/blog/how-to-make-motichoor-laddu
- Hebbars Kitchen, “Motichoor Ladoo”: https://hebbarskitchen.com/motichoor-ladoo-recipe-motichoor-laddu/
- Subbus Kitchen, “Motichoor Ladoo”: https://www.subbuskitchen.com/motichoor-ladoo-recipe/

## Regional history and technique follow-up — Mulligatawny Soup (ID 426, 2026-12-28)

Compared the catalogue's red-lentil, vegetable, apple and coconut-milk soup with NDTV Food's Anglo-Indian history/recipe, the British Dietetic Association's mulligatawny soup, Clove Garden and historical Anglo-Indian cookery sources.

- The description correctly frames mulligatawny as an Anglo-Indian soup whose name derives from Tamil “milagu thanni” (pepper water), related to South Indian rasam traditions. The soup evolved into many versions, including lentil, vegetable, apple, chicken and coconut-milk variations.
- Red lentils, carrot, apple, onion, garlic, ginger, warm spices, stock and coconut milk/cream are all documented in modern Anglo-Indian variants. The catalogue's fully vegetarian base with optional cooked chicken or tofu is clearly identified as a version, not a single canonical recipe.
- A 25–30-minute gentle simmer is appropriate for red lentils and diced vegetables; blending to a smooth or textured finish is an established choice. The recipe includes safe blender venting instructions and prompt leftover cooling/reheating guidance.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- NDTV Food, “Mulligatawny Soup: How Soup Met Rasam”: https://food.ndtv.com/food-drinks/mulligatawny-soup-how-soup-met-rasam-and-became-a-favourite-anglo-indian-dish-1730457
- British Dietetic Association, “Mulligatawny Soup”: https://www.bda.uk.com/static/0287822d-b8e1-4bef-a2ec2b4cc8ad21e8/BDA407MulligatawnySoup.pdf
- Clove Garden, “Mulligatawny Soup”: https://www.clovegarden.com/recipes/boc_mullig1.html
- Pfeiffer Family, “Mulligatawny”: https://cookbook.pfeiffer.net.au/mulligatawny/

## Regional authenticity and technique follow-up — Kashmiri Rogan Josh (Pandit Style) (ID 498, 2026-12-28)

Compared the catalogue's no-onion/no-garlic/no-tomato mutton curry with Uttarakhand Open University's Regional Cuisines of India-I, Nalini Moti Sadhu's family recipe as published by Mint Lounge, Piping Pot Curry and other Kashmiri Pandit-style references.

- Bone-in mutton, mustard oil, yogurt, Kashmiri chilli, fennel, dry ginger, asafoetida and whole spices are supported elements of the Pandit-style profile. Omitting onion, garlic and tomato is an important distinction from many restaurant adaptations.
- The 2 tbsp fennel and 1 tbsp dry ginger are assertive quantities; published formulations vary widely, from a few teaspoons to several tablespoons of fennel per kilogram. The catalogue's 2 tbsp is therefore not demonstrably erroneous.
- The recipe uses Kashmiri chilli powder for colour rather than ratan jot/mawal. This is a documented practical substitute when the traditional colourant is unavailable; the method does not falsely claim to use ratan jot.
- Gradual yogurt incorporation over low heat, gentle covered braising and a relatively fluid finish are consistent with the style. The 75–100-minute simmer is adjusted for the cut and age of mutton.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Uttarakhand Open University, “Regional Cuisines of India-I,” Roganjosh: https://www.uou.ac.in/sites/default/files/slm/BHM-502AT.pdf
- Mint Lounge, Nalini Moti Sadhu's “Mutton Roganjosh”: https://www.livemint.com/mint-lounge/features/recipe-reclaiming-a-kashmiri-pandit-sunday-lunch-staple-after-lockdown/amp-11597231880413.html
- Piping Pot Curry, “Rogan Josh”: https://pipingpotcurry.com/rogan-josh/
- Free Press Journal, “The Truth About Rogan Josh”: https://www.freepressjournal.in/food/the-truth-about-rogan-josh

## Regional technique follow-up — Mysore Pak (ID 451, 2026-12-28)

Compared the catalogue's besan-ghee-sugar sweet with Karnataka Tourism's regional-cuisine recipe, Hebbars Kitchen and food-technology descriptions of the traditional Mysore pak process.

- Equal-volume besan, ghee and sugar with water for syrup is a recognized home-style Mysore pak formula. Karnataka Tourism and other sources show richer formulations with more ghee and sugar; this is a legitimate lighter home batch, not an incorrect ratio.
- Lightly roasting/sieving besan, dissolving sugar to one-thread consistency, gradually incorporating besan and adding ghee in stages until the mixture becomes porous and leaves the pan are established steps.
- Cutting while warm and allowing the pieces to firm as they cool is appropriate for this style. The recipe correctly avoids a fixed shelf-life promise and advises refrigeration in hot or humid conditions.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Karnataka Tourism, “Cuisine of Karnataka,” Mysore Pak: https://karnatakatourism.org/wp-content/uploads/2020/05/Karnataka-Cuisine.pdf
- Hebbars Kitchen, “Ghee Mysore Pak”: https://hebbarskitchen.com/GHEE-MYSORE-PAK-RECIPE-SOFT-MYSORE-PAK/
- Government of India, Department of Food & Public Distribution, “Flavours of the Indian Food,” Mysore Pak: https://dfe.gov.in/uploads/documents/flavours_of_the_indian_food_coimbatore.pdf

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional technique and food-safety follow-up — Nargisi Kofta (ID 499, 2026-12-28)

Compared the catalogue's egg-centred minced-meat koftas with NDTV Food's Nargisi Kofta recipes and Awadhi/Mughlai preparations.

- Hard-boiled eggs wrapped completely in seasoned minced meat, browned or fried, then served in a spiced gravy are the defining Nargisi kofta form. Four eggs to 500 g mince gives a substantial but plausible meat layer.
- The catalogue's grated onion, ginger-garlic, green chilli, coriander and warm spices are coherent seasoning; optional besan is used only if the mixture needs binding. Onion-tomato gravy with cream or yogurt is a common household/restaurant variation.
- **Food-safety strength:** The meat coating is not assumed cooked after browning. The method finishes it in simmering gravy and explicitly checks the thickest centre for 71°C, appropriate for ground lamb/beef. The eggs are fully hard-boiled before wrapping.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- NDTV Food, “Nargisi Kofta”: https://food.ndtv.com/recipe-nargisi-kofta-217995
- NDTV Food, “Kesari Nargisi Koftas”: https://food.ndtv.com/recipe-nargisi-koftas-1-468443

## Regional technique follow-up — Neer Dosa (ID 504, 2026-12-28)

Compared the catalogue's unfermented rice-only batter with Subbus Kitchen, Deliciously Indian, My Food Story and Mangalorean neer dosa methods.

- Neer dosa is a Mangalorean/Udupi coastal rice crepe made from soaked raw rice, sometimes coconut, water and salt, without urad dal or fermentation. The catalogue accurately distinguishes it from fermented dosa batter.
- Two cups rice with 3–4 cups water gives the required very thin, buttermilk-like batter; published ratios vary by rice and grinding method. Resting the batter briefly and stirring before each pour are practical because rice settles quickly.
- Pouring onto a hot greased tawa, allowing a lacy pattern with small holes, covering briefly and not flipping are all supported methods. The 18–20-piece yield is plausible for this double-cup batch.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Subbus Kitchen, “Neer Dosa”: https://www.subbuskitchen.com/neer-dosa/
- Deliciously Indian, “Panpolay / Neer Dosa”: https://deliciouslyindian.net/panpolay-neer-dosa/
- My Food Story, “Neer Dosa”: https://myfoodstory.com/neer-dosa-recipe/

## Technique and ratio follow-up — Pakoda (Onion Base) (ID 411, 2026-12-28)

Compared the catalogue's onion pakoda with Dassana's Veg Recipes, Swasthi's Recipes, Subbus Kitchen and Sharmis Passions.

- Thinly sliced onions salted briefly to draw moisture, then coated with besan, rice flour, ajwain, cumin, chilli and herbs before being dropped as loose clusters into hot oil is a recognized onion-pakoda method.
- The 1 cup besan for two medium onions is supported by North Indian references; other South Indian versions use ½ cup besan with more rice flour. These are style and texture differences, not a demonstrated quantity error. The recipe's 3–5 tbsp water is added sparingly after onion moisture begins binding the flour.
- The 170–175°C target and 4–5-minute batch fry are reasonable for irregular clusters; the method warns against overcrowding and browning before the centre cooks.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Onion Pakoda”: https://www.vegrecipesofindia.com/onion-pakoda/
- Swasthi's Recipes, “Onion Pakoda”: https://www.indianhealthyrecipes.com/crispy-onion-pakoda-pakora-recipe/
- Subbus Kitchen, “Onion Pakoda”: https://www.subbuskitchen.com/onion-pakoda/
- Sharmis Passions, “Onion Pakoda”: https://www.sharmispassions.com/onion-pakoda-recipe/

## Technique and regional follow-up — Palak Paneer (ID 479, 2026-12-28)

Compared the catalogue's spinach puree, onion-tomato masala and paneer finish with Hebbars Kitchen, Kunal Kapur, Aarti Madan and additional North Indian palak paneer methods.

- Briefly blanching 500 g spinach, shocking it in cold water, squeezing excess moisture and blending to a puree is a standard approach to preserve colour and reduce raw spinach flavour. A 1–2-minute blanch is supported by published methods.
- 250 g paneer for 500 g fresh spinach is a common home-style ratio. Onion-tomato gravy, ginger, garlic, green chilli, cumin and garam masala are familiar variants; some restaurant recipes use much less onion/tomato to emphasize spinach, so this catalogue's richer masala is a style choice.
- The method accounts for the separate masala oil, optional paneer sauté fat and finishing butter/ghee. Gentle finishing with cream or yogurt and avoiding a hard boil are sensible controls.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Hebbars Kitchen, “Palak Paneer”: https://hebbarskitchen.com/palak-paneer-recipe/
- Chef Kunal Kapur, “Palak Paneer”: https://www.youtube.com/watch?v=vCDy7vjbz_M
- Aarti Madan, “Palak Paneer”: https://aartimadan.com/palak-paneer/
- Farmah's, “Palak Paneer”: https://indiensupermarkt.com/palak-paneer/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional assembly and food-safety follow-up — Pani Puri (Golgappa) (ID 430, 2026-12-28)

Compared the catalogue's semolina puris, potato/chickpea filling and chilled mint-tamarind pani with Chef Ranveer Brar, Chef's Pencil, Awesome Cuisine and Indian street-food preparation references.

- Semolina with a small amount of maida, stiff dough, very thin rolling, small rounds and frying while gently pressing the puris to puff are established golgappa-shell techniques. The catalogue's 1 cup semolina plus 2 tbsp flour is within common formulations.
- Potato/chickpea filling and mint-coriander-tamarind water with roasted cumin, black salt, chaat masala and optional jaggery represent a common North Indian pani-puri style. Boondi, sev and pomegranate are optional toppings, not core ingredients.
- **Food-safety strength:** Sprouts are explicitly cooked before use because raw sprouts can carry harmful bacteria. Cooked fillings and pani are kept covered and refrigerated; puris are cooled completely before airtight storage and filled only at service.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Ranveer Brar, “Pani Puri Recipe”: https://www.youtube.com/watch?v=fOu3wB0Inx8
- Chef's Pencil, “Golgappa | Pani Puri”: https://www.chefspencil.com/golgappa-pani-puri/
- Awesome Cuisine, “Pani Puri”: https://www.awesomecuisine.com/recipes/138/pani-puri/
- CDC, “About Sprouts”: https://www.cdc.gov/food-safety/foods/sprouts.html

## Spice-blend technique follow-up — Pani Puri Masala (ID 431, 2026-12-28)

Compared the catalogue's roasted dry masala and fresh herb-tamarind pani with commercial pani-puri masala compositions and established home recipes.

- Roasted cumin/coriander/fennel, pepper, dried chilli, cloves, cinnamon, black salt, dry ginger, amchur and hing form a plausible aromatic-sour spice blend. Commercial blends vary widely and often include dried mint/coriander or citric acid; the catalogue uses fresh mint/coriander separately in the pani.
- The method correctly cools roasted spices before grinding and requires a completely dry airtight jar. It then uses a measured 2–3 tbsp blend in 1.5 L chilled water with fresh tamarind-herb paste, adjusting to taste.
- The 1-hour chilling step is appropriate for flavour integration and safe cold service. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Roopaks, “Pani Puri Masala” (ingredient profile and preparation): https://roopaks.com/products/pani-puri-masala
- Chef Ranveer Brar, “Pani Puri Recipe” (mint, tamarind, jaggery, roasted cumin and black salt): https://www.youtube.com/watch?v=fOu3wB0Inx8
- Manjula's Kitchen, “Pani Puri / Gol Gappa”: https://www.youtube.com/watch?v=OBUM86Q87HA

## Technique and food-safety follow-up — Paya Shorba (ID 428, 2026-12-28)

Compared the catalogue's goat/lamb trotter broth with traditional paya preparations and published pressure-cooker/slow-simmer methods.

- Cleaned trotters, a brief parboil, onion/ginger/garlic masala, whole spices and a long water-based cook until the connective tissue softens and the broth becomes gelatinous are standard paya-shorba techniques.
- Pressure-cooker times vary by animal, size of trotters and equipment; the recipe correctly requires tenderness and a gelatinous broth as the endpoint, and directs users to follow the manufacturer's fill and pressure-release instructions. The 3–4-hour stovetop method is a reasonable low-simmer alternative.
- The instruction not to rinse raw trotters under a running tap is a sensible cross-contamination precaution. Parboiling and draining are included before the main cook; the recipe does not make unsupported health claims about collagen.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cooking with Chef Kapil, “Paya Soup / Goat Trotters Soup”: https://www.youtube.com/watch?v=_2sGQzQeqsc
- Mudaliars Today, “Goat Trotters Curry”: https://view.publitas.com/38310/1014267/pdfs/3b36dd60c9e6149aaea278e4e1a77e1bfb2808b1.pdf
- USDA FSIS, “Keep Food Safe! Food Safety Basics”: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics

## Technique and ingredient reconciliation — Peda (ID 435, 2026-12-28)

Compared the catalogue's quick milk-powder/condensed-milk peda with Chitra's Food Book, Hebbars Kitchen, Greedy Eats and other instant doodh-peda formulations.

- Milk powder, sweetened condensed milk, ghee, cardamom and optional saffron are a recognized quick peda method. This is a shortcut version of milk peda rather than a traditional slow-reduced khoya peda; the description already states the milk-powder method.
- The 2–3 tbsp ghee and ½ cup condensed milk with 1 cup milk powder are within published variations. Cooking until the mixture leaves the pan, cooling until warm, then shaping by hand is appropriate. The 12–15-piece yield is plausible for medium pedas.
- **Correction:** Removed a duplicate 1 tbsp warm-milk ingredient. The saffron ingredient already specifies soaking the strands in that measured tablespoon; the method uses the infused milk once.
- The refrigeration instruction is conservative for a dairy-based sweet. Preserve image and image path.

Sources:
- Chitra's Food Book, “Instant Doodh Peda With Milk Powder and Condensed Milk”: https://chitrasfoodbook.com/instant-doodh-peda-with-milk-powder/
- Hebbars Kitchen, “Milk Peda”: https://hebbarskitchen.com/milk-peda-recipe-doodh-peda-recipe-doodh/
- Greedy Eats, “Peda Recipe”: https://greedyeats.com/peda-recipe/
- Bawarchi Rasoi, “Milk Peda”: https://www.bawarchirasoi.com/recipe/recipe-milk-peda-dudh-peda/

No recipe images or image paths were changed in this review group.

## Modern presentation and regional technique follow-up — Poriyal (Restaurant-Style Presentation) (ID 466, 2026-12-28)

Compared the catalogue's beans/carrot/bell-pepper poriyal with NDTV Food, AskNestlé, Ministry of Curry, South Indian poriyal methods and restaurant vegetable-side techniques.

- Mustard seeds, urad dal, chana dal, chillies, curry leaves, coconut oil and grated coconut are consistent with South Indian poriyal tempering. The catalogue's beans-and-carrot base is a documented combination; bell pepper, sesame, lime and microgreens are a clearly stated restaurant-style variation.
- Blanching the denser vegetables separately, shocking/cooling them, then briefly tossing them in tempering is a sound way to keep colour and a tender-crisp texture. The 25-minute estimate is plausible for small-cut vegetables.
- The title accurately calls this a restaurant-style presentation rather than a canonical regional poriyal. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- NDTV Food, “Beans Poriyal”: https://food.ndtv.com/recipe-beans-poriyal-957574
- AskNestlé, “Carrot and Beans Poriyal”: https://www.asknestle.in/recipes/carrot-beans-poriyal
- Ministry of Curry, “Beans Poriyal”: https://ministryofcurry.com/beans-poriyal/
- South Indian Foods, “Beans Poriyal”: https://southindianfoods.in/beans-poriyal.html

## Regional technique follow-up — Poriyal (ID 465, 2026-12-28)

Compared the catalogue's basic vegetable poriyal with Subbus Kitchen, Dassana's Veg Recipes, NDTV Food, Ministry of Curry and other Tamil/South Indian methods.

- Green beans (or carrot/cabbage variations), mustard seeds, urad dal, dried chilli, curry leaves, turmeric and fresh coconut are a standard poriyal structure. Optional chana dal adds crunch and is common in several regional versions.
- The recipe's quick blanch, thorough draining and short toss in tempering are a practical restaurant/home shortcut compared with direct covered pan-cooking. Coconut is folded in off heat, preserving its fresh aroma.
- The 2 tsp oil is lower than some reference recipes, but blanching reduces the need for more cooking fat; the quantity is not a proven error. The recipe correctly describes the dish as a vegetable side, not a full curry.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Subbus Kitchen, “Beans Poriyal”: https://www.subbuskitchen.com/beans-poriyal/
- Dassana's Veg Recipes, “Avarakkai Poriyal”: https://www.vegrecipesofindia.com/avarakkai-poriyal-recipe/
- NDTV Food, “Beans Poriyal”: https://food.ndtv.com/recipe-beans-poriyal-957574
- Ministry of Curry, “Beans Poriyal”: https://ministryofcurry.com/beans-poriyal/

## Regional identity and food-safety follow-up — Pork Vindaloo (ID 493, 2026-12-28)

Compared the catalogue's Goan-style pork curry with Goan Association of Victoria's Goan Cooking booklet, Maunika Gowardhan, ItsGoa and traditional Goan pork vindalho recipes.

- Pork marinated in garlic, ginger, red chilli, cumin, warm spices and vinegar is the defining Goan vindaloo/vindalho profile, derived from Portuguese carne de vinha d'alhos. Goan toddy/palm vinegar is a regional marker; white wine vinegar is an explicit practical substitute.
- The catalogue includes onion and tomato for a fuller home-style curry base and labels that variation honestly. Goan household recipes vary on onion, tamarind, jaggery and vinegar amounts; the listed 3 tbsp vinegar for 1 kg pork is less acidic than some recipes but not a proven defect given the optional acidity adjustment and home-style framing.
- **Food-safety strength:** Raw pork is marinated under refrigeration. The recipe checks whole pork pieces at 63°C and rests for three minutes, matching USDA guidance for whole cuts; this does not apply to ground pork, which requires 71°C.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Goan Association of Victoria, “Goan Cooking Recipe Book,” Pork Vindalho: https://www.goav.org.au/documents/Goan%20Cooking%20Recipe%20Book-%202010.pdf
- Maunika Gowardhan, “Goan Pork Vindaloo”: https://maunikagowardhan.co.uk/cook-in-a-curry/curry-trail-of-a-goan-pork-vindaloo/
- ItsGoa, “Goan Pork Vindalho”: https://itsgoa.com/food/goan-pork-vindalho-xantilicious
- USDA FSIS, “Is it safe to consume undercooked pork?”: https://ask.fsis.usda.gov/article/Is-it-safe-to-consume-undercooked-pork

## Regional technique follow-up — Puri Bhaji (ID 510, 2026-12-28)

Compared the catalogue's whole-wheat puri and simple potato bhaji with Dassana's Veg Recipes and Spice Up The Curry's Maharashtrian poori-bhaji methods.

- Whole-wheat flour, a little semolina for crispness, firm dough, short rest, moderately thick rolling and deep-frying at 175–180°C are established puri techniques. Pressing the puri gently under the oil encourages puffing.
- Boiled potatoes finished with cumin, optional mustard, ginger, green chilli, turmeric, salt, coriander and amchur/lemon are a plausible simple bhaji. Some Maharashtrian versions use onion, curry leaves and more mustard tempering; this catalogue presents a simpler household variant rather than claiming a strict regional canonical recipe.
- The 45-minute total is plausible for parallel dough resting, potato cooking and frying. The method correctly directs immediate service so puris remain crisp.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Puri Bhaji | Batata Bhaji”: https://www.vegrecipesofindia.com/poori-bhaji/
- Spice Up The Curry, “Maharashtrian Poori Bhaji”: https://www.spiceupthecurry.com/poori-bhaji-recipe/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Technique follow-up — Puri (Deep-Fried Bread) (ID 403, 2026-12-28)

Compared the catalogue's whole-wheat puri dough and frying method with Swasthi's Recipes, Piping Pot Curry, Prima Flour, Sang's Kitchen and traditional Indian puri methods.

- Whole-wheat atta, a small optional amount of semolina, salt, a little oil/ghee and water added gradually to a firm dough are standard puri ingredients. The catalogue's ¾ cup water for 2 cups/250 g flour is within published ranges; the method correctly says to stop when the dough is firm and non-sticky rather than forcing all the water in.
- Rolling evenly, using oil rather than loose flour on the rolling surface, frying around 175–180°C and pressing gently to puff are supported methods. The 20-piece yield and 4–5-inch size are plausible.
- Resting 15–20 minutes is somewhat longer than some puri specialists recommend for maximum puff, but other recipes rest dough 10–30 minutes. It is not a clear defect.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Poori Recipe”: https://www.indianhealthyrecipes.com/poori-recipe-puri-recipe/
- Piping Pot Curry, “Poori Recipe”: https://pipingpotcurry.com/wprm_print/puri-recipe-how-to-make-poori
- Prima Flour, “Poori”: https://www.primaflour.com/recipes/poori/
- Sang's Kitchen, “Poori Recipe”: https://sangskitchen.com/poori-recipe/

## Regional technique follow-up — Ragi Mudde (ID 500, 2026-12-28)

Compared the catalogue's finger-millet dough balls with FSSAI's Eat Right India Thali recipe, TNAU's ragi information, Dassana's Veg Recipes and Kannamma Cooks.

- One cup ragi flour to about two cups water is a directly documented Karnataka-style ratio. Salt and a little ghee are optional; the dough is cooked until cohesive and thoroughly done, then shaped while hot with wet hands.
- The catalogue's optional brief dry-roast is a household technique variation. Its gradual flour addition and continuous stirring prevent lumps; the covered 5–7-minute finish is consistent with methods that cook the flour thoroughly before shaping.
- The description correctly identifies Karnataka as the staple region and mentions saaru/bassaru as traditional accompaniments. Serving hot is important because the mudde firms as it cools.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- FSSAI, “Eat Right India Thali — Special Millet Recipe of Karnataka: Ragi Mudde”: https://fssai.gov.in/docs/knowledge-hub/books/Eat-Right-India-Thali-English.pdf
- Tamil Nadu Agricultural University, “Ragi Mudde”: https://www.agritech.tnau.ac.in/expert_system/ragi/postharvest.html
- Dassana's Veg Recipes, “Ragi Mudde”: https://www.vegrecipesofindia.com/ragi-mudde/
- Kannamma Cooks, “Ragi Mudde / Ragi Kali”: https://www.kannammacooks.com/ragi-mudde-ragi-kali-recipe/

## Technique and dairy-storage follow-up — Raita (ID 461, 2026-12-28)

Compared the catalogue's cucumber-herb yogurt raita with Dassana's Veg Recipes, Subbus Kitchen, Nicky's Kitchen Sanctuary and Indiaphile.

- Thick unsweetened yogurt, deseeded cucumber, mint/coriander, roasted cumin and salt are a standard cucumber-raita base. Onion, tomato and green chilli are optional household variations.
- Whisking the yogurt smooth, draining/deseeding watery cucumber, folding herbs through and chilling before service are supported techniques. The optional water/milk loosens the yogurt without changing the recipe's identity.
- The 1–2-day refrigerated leftover guidance is conservative. Raita is a fresh dairy preparation and should remain chilled; the recipe does not imply room-temperature holding.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Cucumber Raita”: https://www.vegrecipesofindia.com/cucumber-raita-recipe/
- Subbus Kitchen, “Cucumber Raita”: https://www.subbuskitchen.com/cucumber-raita-recipe-cucumber-yogurt-dip/
- Nicky's Kitchen Sanctuary, “Raita”: https://www.kitchensanctuary.com/raita/
- Indiaphile, “Cucumber Raita”: https://indiaphile.info/cucumber-raita/

## Food-safety and regional technique follow-up — Rajma Masala (ID 469, 2026-12-28)

Compared the catalogue's North Indian kidney-bean curry with Health Canada's dry red-kidney-bean guidance, Hong Kong Centre for Food Safety, USDA/food-safety references and North Indian rajma methods.

- Soaking, discarding soak water, cooking beans fully until creamy, then simmering them in onion-tomato masala is consistent with rajma-chawal methods. The 1½ cups dried beans for four servings is plausible.
- **Food-safety strength:** The stovetop method requires a vigorous rolling boil for at least 10 minutes before simmering, warns against low-temperature slow cookers, and calls for completely tender beans. This addresses phytohaemagglutinin (lectin) risk in undercooked red kidney beans.
- The recipe's high-altitude note directs cooks to use a pressure cooker where water boils below 100°C rather than relying on a lower-temperature stovetop simmer. This is a particularly important precaution at elevated locations.
- The pressure-cooker method follows the appliance instructions and uses full tenderness as the endpoint. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Health Canada, “Lectins in Dry Legumes”: https://www.canada.ca/en/health-canada/services/food-nutrition/food-safety/chemical-contaminants/natural-toxins/lectins-legumes.html
- Hong Kong Centre for Food Safety, “Phytohaemagglutinin Poisoning”: https://www.cfs.gov.hk/english/multimedia/multimedia_pub/files/FSF208_2023_11_15.pdf
- Utah State University Extension, “Killer Kidney Beans”: https://extension.usu.edu/nutrition/research/killer-kidney-beans

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional technique follow-up — Rasam (ID 429, 2026-12-28)

Compared the catalogue's tamarind-tomato-toor-dal rasam with Jeyashri's Kitchen, Kannamma Cooks, Subbus Kitchen, Kunal Kapur and other South Indian rasam methods.

- Tamarind extract, tomato, a small amount of cooked/mashed toor dal, rasam powder, turmeric and a mustard/cumin/chilli/curry-leaf tempering are a standard paruppu/thakkali rasam structure. Optional garlic and a small amount of jaggery are common variations.
- The catalogue's ¼ cup cooked dal, 3 cups water and 2 tbsp tamarind pulp create a lightly thick, tangy soup; published versions vary in dal and tamarind strength. The instruction to simmer tamarind/tomato first and avoid prolonged boiling after adding dal preserves the light rasam texture.
- The optional homemade rasam powder is clearly separated from the measured 2 tsp required for the recipe. Its coriander, cumin, pepper, chilli and toor dal profile is a plausible home blend.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Jeyashri's Kitchen, “Tomato Rasam”: https://www.jeyashriskitchen.com/tomato-rasam-recipe/
- Kannamma Cooks, “Tomato Rasam”: https://www.kannammacooks.com/tomato-rasam/
- Chef Kunal Kapur, “Rasam”: https://www.chefkunalkapur.com/recipe/rasam/
- Subbus Kitchen, “Tomato Rasam”: https://www.subbuskitchen.com/tomato-rasam-recipe-thakkali-rasam-recipe/

## Technique and dairy-storage follow-up — Rasmalai (ID 447, 2026-12-28)

Compared the catalogue's fresh chenna discs, light sugar syrup and rabri with Swasthi's Recipes, Madhur Sugar, Nams Corner and established Bengali rasmalai methods.

- Freshly curdled full-fat milk, rinsed and drained moist chenna, kneading until smooth, shaping discs and cooking them in a light sugar syrup are standard rasmalai techniques. One cup sugar to 3½–4 cups water and a covered 12–15-minute cook are supported by published methods.
- A separate 1 L milk rabri, reduced until creamy but pourable, with cardamom, saffron and nuts is appropriate. The 2 L chenna milk plus 1 L rabri milk gives a generous batch for six servings.
- The recipe correctly avoids pressing chenna completely dry and warns against over-kneading. It also requires prompt refrigeration and a 2–3-hour chill before service because the finished sweet contains fresh chenna and milk.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Rasmalai”: https://www.indianhealthyrecipes.com/rasmalai-recipe-easy-rasmalai-in-10-mins-diwali-recipes/
- Madhur Sugar, “Rasmalai”: https://www.madhursugar.com/recipe-detail/rasmalai-8
- Nams Corner, “Rasmalai Recipe”: https://www.namscorner.com/rasmalai-recipe-how-to-make-rasmalai/
- Hallmark, “Rasmalai Recipe”: https://corporate.hallmark.com/wp-content/uploads/2021/10/2021_Diwali_RecipeCard.pdf

## Technique and food-storage follow-up — Rava Coconut Laddu (ID 450, 2026-12-28)

Compared the catalogue's milk-bound semolina-coconut laddus with Ammini Aunty's A Pinch of Kerala, Sang's Kitchen, Indian Curry Trail, Aarti Madan and Maharashtrian rava-naral laddoo methods.

- Semolina, fresh coconut, sugar, ghee, cardamom, cashews and raisins are established rava-coconut laddu ingredients. Milk is a recognized binding method in softer household versions; some traditional versions use sugar syrup instead. The catalogue accurately describes its milk-bound version.
- The 1 cup rava, ¾ cup coconut, ¾ cup sugar and ½ cup milk are within the range of published small-batch recipes. The method roasts the semolina, reduces some moisture from fresh coconut and cooks the milk/sugar mixture only until it binds, rather than making a hard thread syrup.
- **Food-safety strength:** The recipe identifies fresh coconut and milk as perishable, requires prompt refrigeration and gives a short three-day use window. This is more cautious than shelf-life claims for dry, syrup-bound versions.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Ammini Aunty's A Pinch of Kerala, “Rava Laddu with Coconut”: https://aaapinchofkerala.com/rava-laddu-with-coconut/
- Sang's Kitchen, “Rava Laddu with Coconut and Milk”: https://sangskitchen.com/rava-laddu/
- Indian Curry Trail, “Rava Coconut Laddu”: https://indiancurrytrail.com/rava-laddu/
- Aarti Madan, “Rava Laddu”: https://aartimadan.com/rava-laddu-recipe/

## Technique and ratio follow-up — Rava Kesari (ID 432, 2026-12-28)

Compared the catalogue's saffron-cardamom semolina kesari with Cooking Curries, Chitra's Food Book, ISKCON Desire Tree and other South Indian kesari-bath methods.

- One cup rava to approximately 2½–3 cups hot liquid, sugar added after the semolina has cooked, and ghee incorporated in stages are established kesari techniques. The catalogue's optional milk and separate saffron milk are both clearly distinguished in the ingredient list and method.
- The 1–1¼ cups sugar and ½ cup ghee make a rich, sweet version; published ratios range from less-sweet ¾-cup sugar/¼-cup ghee to richer 1½-cup sugar/½-cup ghee versions. The current amounts are within that variation.
- Roasting rava until aromatic without browning, adding hot liquid carefully while stirring, and allowing the mixture to loosen after sugar before thickening again are correct process controls.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cooking Curries, “Rava Kesari”: https://www.cookingcurries.com/rava-kesari/
- Chitra's Food Book, “Rava Kesari”: https://chitrasfoodbook.com/rava-kesari-recipe-easy-sweet-recipes/
- ISKCON Desire Tree, “Rava Kesari”: https://food.iskcondesiretree.com/rava-kesari/
- Ammini Aunty's A Pinch of Kerala, “Rava Kesari”: https://aaapinchofkerala.com/rava-kesari/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Technique and storage follow-up — Red Gravy (ID 405, 2026-12-28)

Compared the catalogue's tomato-onion curry base with restaurant-style North Indian red-gravy preparations and published multipurpose gravy-base methods.

- A tomato-forward onion masala with ginger-garlic, chilli, coriander, cumin, turmeric, kasuri methi and garam masala is a recognized red curry base. Roasting/peeling tomatoes before blending is a valid flavour and texture variation; other restaurant bases use blanched or simply cooked tomatoes.
- The listed 6 tbsp fat is generous but consistent with a large batch of restaurant-style base and slow onion browning. The recipe accounts for gradual water/stock adjustment and does not claim the gravy is a finished curry without adding the chosen main ingredient.
- The 90-minute estimate is plausible for slowly browning onions and reducing 8–10 tomatoes. Cooling in shallow containers, prompt refrigeration, freezing in portions and reheating thoroughly are appropriate storage controls.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Super Duper Kitchen, “Red Gravy Base for Restaurant Style North Indian Curries”: https://superduper-kitchen.com/index.php/2018/03/27/red-gravy-base-for-restaurant-style-north-indian-curries/dadpinfo/
- Motions and Emotions, “Indian Base Gravy”: https://motionsandemotions.com/indian-base-gravy-curry-base/

## Regional technique and food-safety follow-up — Reshmi Kabab (ID 422, 2026-12-28)

Compared the catalogue's creamy chicken skewers with Awesome Cuisine's Reshmi Murgh Kebab, Sanjeev Kapoor's chicken reshmi kebab and other Mughlai-style methods.

- Boneless chicken marinated in yogurt, cream, cashew paste, ginger-garlic, mild spices and herbs is a recognized reshmi-kebab profile. The cashew/cream combination explains the silky texture; chicken thighs are a sensible juicier choice than breast.
- A short lemon-salt first stage followed by a longer refrigerated dairy marinade is a reasonable two-stage method. The 4–6-hour/overnight window is supported by recipes that marinate for 3–4 hours or longer.
- The tandoor, grill, oven and stovetop paths all include a 74°C internal endpoint. This is consistent with FoodSafety.gov guidance for all chicken, and is more reliable than relying on char or surface colour. Raw chicken remains refrigerated during marination.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Awesome Cuisine, “Reshmi Murgh Kebab”: https://www.awesomecuisine.com/recipes/21993/reshmi-murgh-kebab/
- Sanjeev Kapoor, “Chicken Reshmi Kebab”: https://www.sanjeevkapoor.com/Recipe/Chicken-Reshmi-Kebab.html
- FoodSafety.gov, “Safe Minimum Internal Temperatures”: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures

## Technique and food-safety follow-up — Seekh Kebab (ID 420, 2026-12-28)

Compared the catalogue's minced lamb/beef skewers with Food Network UK, Vivek Singh/BBC Food, Nish Kitchen, NDTV Food and Indian restaurant-cooking methods.

- Finely minced lamb/mutton or beef with squeezed onion, ginger-garlic, green chilli, coriander, mint and warm spices, mixed until cohesive, chilled and pressed around skewers is a well-established seekh-kebab method.
- The 20%-fat meat recommendation, moisture removal and gram-flour binder are supported by sources that emphasize non-lean mince, squeezed onion and optional besan. The catalogue's herb quantity is generous but within the variation of green seekh styles.
- Grill, tandoor and oven methods all include a measured centre-temperature endpoint: 71°C for ground lamb/beef and 74°C for chicken mince. These align with FoodSafety.gov guidance for ground meats and poultry. The 240°C oven method is high but short and includes a thermometer check and optional brief browning only after the meat is cooked.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Food Network UK, “Seekh Kebabs”: https://foodnetwork.co.uk/recipes/seekh-kebabs
- Vivek Singh, “Lamb Seekh Kebab” (BBC Food archive): https://beebrecipes.co.uk/recipe/lamb_seekh_kebab_07913
- Nish Kitchen, “Seekh Kebab”: https://nishkitchen.com/seekh-kebab-spicy-grilled-ground-minced-meat-skewers-video/
- FoodSafety.gov, “Safe Minimum Internal Temperatures”: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures

## Regional technique and dairy-storage follow-up — Shahi Tukda (ID 454, 2026-12-28)

Compared the catalogue's ghee-fried bread, light syrup and khoya-enriched rabri with Dassana's Veg Recipes, Al Jazeera's family recipe, Hebbars Kitchen, Subbus Kitchen and Mughlai/Awadhi shahi tukda methods.

- Ghee-fried bread slices, briefly coated in cardamom/rose sugar syrup and topped with reduced milk rabri, nuts and saffron are the defining Shahi Tukda structure. Khoya enrichment is a richer variation; the catalogue's description correctly distinguishes it from the simpler milk-only rabri.
- One litre milk reduced by about half, then enriched with 100–150 g khoya, gives a thick but pourable topping. Published recipes reduce milk further or use more khoya; this is a texture variation rather than a defect.
- Brief 3–5-second syrup dipping preserves some bread structure; other recipes soak longer. The catalogue correctly advises assembling near service because the bread softens as it sits.
- Prompt refrigeration and a 2–3-day use window are appropriate for the milk/khoya rabri. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Shahi Tukda”: https://www.vegrecipesofindia.com/shahi-tukra-recipe-shahi-tukda/
- Al Jazeera, “Ramadan recipe: Sweet shahi tukda and Indian family bonds”: https://www.aljazeera.com/features/2023/4/14/ramadan-recipe-sweet-shahi-tukda-and-indian-family-bonds
- Hebbars Kitchen, “Shahi Tukda / Double Ka Meetha”: https://hebbarskitchen.com/shahi-tukda-recipe-double-ka-meetha/
- Subbus Kitchen, “Shahi Tukda”: https://www.subbuskitchen.com/shahi-tukda-recipe/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Technique and regional follow-up — Samosa (ID 410, 2026-12-28)

Compared the catalogue's Punjabi-style potato-pea samosa with Chef Sanjyot Keer's Your Food Lab method, Dassana's Veg Recipes, Swasthi's Recipes and established North Indian samosa methods.

- The flour-to-fat ratio, ajwain, firm dough, 30-minute rest, cone shaping and cooled potato-pea filling are consistent with flaky Punjabi samosa methods. The listed 80–88 ml water for 200 g flour is a plausible firm-dough range; water is added gradually.
- Coriander, fennel and cumin seeds with ginger, green chilli, amchur and garam masala form a coherent potato filling. The 320 g potato and 60 g peas quantity is plausible for 8–10 medium pieces.
- The staged fry—moderate initial heat to cook the pastry through, followed by a hotter finish for colour and crispness—is a recognized low-and-slow approach. The exact temperature varies among recipes; the catalogue includes thermometer monitoring and safe pot-fill instructions.
- Freezing advice correctly calls for cooling completely, sealing and frying from frozen rather than thawing at room temperature. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Punjabi Samosa”: https://www.youtube.com/watch?v=HCyalu9KMIs
- Dassana's Veg Recipes, “Punjabi Samosa”: https://www.vegrecipesofindia.com/samosa-recipe-punjabi-samosa/
- Swasthi's Recipes, “Samosa Recipe”: https://www.indianhealthyrecipes.com/samosa-recipe/

## Fermentation and technique follow-up — Dosa (ID 506, 2026-12-28)

Compared the catalogue's multi-rice/urad batter with Dassana's classic dosa batter, IFB's regional dosa guide and South Indian fermentation methods.

- A blend of parboiled and raw rice with urad dal, optional chana dal, poha and fenugreek is an established dosa-batter formulation. Rice and dal are soaked and ground separately; poha supports softness, while fenugreek contributes to fermentation.
- The catalogue's 3 cups rice to 1 cup urad ratio is a recognized 3:1 style. The 8–12-hour fermentation range and visual cues (rise, aeration and mild tang) are appropriate.
- The method correctly distinguishes fermented dosa batter from instant batter and requires refrigeration for longer soaking. Its 74°C check is more conservative than ordinary dosa recipes require, but it does not create a defect.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Classic Dosa Recipe”: https://www.vegrecipesofindia.com/dosa-recipe-dosa-batter-recipe/
- IFB, “12 Regional Table — Dosa”: https://www.ifbappliances.com/content/dam/ifbappliancesspicesecret/in/en/testing/testing-pdf/breads-of-bombay.pdf

## Regional method and food-safety follow-up — Hyderabadi Dum Biryani (Chicken) (ID 488, 2026-12-28)

Compared the catalogue's raw-marinated-chicken/partially-cooked-rice layering with Hyderabadi kacchi dum biryani references and food-safety guidance.

- Layering raw yogurt-marinated chicken under 70%-cooked basmati rice, adding fried onions, mint/coriander and saffron milk, sealing the pot and finishing over low heat is the defining kacchi-dum approach. The description accurately explains this method rather than confusing it with pakki biryani, where meat is cooked before layering.
- Two cups rice to 1 kg chicken is meat-forward but plausible for four servings. Rice is boiled separately and drained at the 70% stage; the chicken is cooked from raw under the rice during dum.
- **Food-safety strength:** The dum time is explicitly an estimate, and the recipe requires the thickest chicken pieces to reach 74°C and the rice to be fully tender before serving. It directs continued cooking if either is underdone, rather than treating the timer as proof of doneness.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cook with Kushi, “Hyderabadi Chicken Dum Biryani”: https://www.cookwithkushi.com/hyderabadi-chicken-dum-biryani-recipe/
- FoodSafety.gov, “Safe Minimum Internal Temperatures”: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures
- Your Food Lab / Chef Sanjyot Keer, “Hyderabadi Chicken Dum Biryani”: https://www.youtube.com/watch?v=J7m4f4kG4Ew

## Regional identity and technique follow-up — Kashmiri Pulao (ID 515, 2026-12-28)

Compared the catalogue's saffron basmati pulao with FSSAI's Kashmiri millet pulao, Tilda, Dassana's Veg Recipes, Subbus Kitchen and Kashmiri home-style fruit-and-nut pulao methods.

- Saffron, aged basmati, ghee, whole spices, dried ginger, fennel, nuts, raisins and fresh fruit are supported Kashmiri-pulao markers. Apple, pineapple and pomegranate are all found in published versions; pineapple is correctly marked as an optional restaurant-style variation.
- The catalogue uses a parboil-and-drain rice method, then gently folds rice into a spiced saffron base and finishes covered over very low heat. Other recipes cook the rice directly in milk/water with the spices; both methods are documented.
- The 1½ cups rice to 6 cups boiling water is a drain-cooking method, not an absorption ratio. The 45-minute estimate includes a 20-minute soak and is plausible.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- FSSAI, “Eat Right India Thali — Kashmiri Millet Pulao”: https://fssai.gov.in/docs/knowledge-hub/books/Eat-Right-India-Thali-English.pdf
- Tilda, “Kashmiri Pulao”: https://www.tilda.com/en-us/recipes/kashmiri-pulao/
- Dassana's Veg Recipes, “Kashmiri Pulao”: https://www.vegrecipesofindia.com/kashmiri-pulao/
- Subbus Kitchen, “Kashmiri Pulao”: https://www.subbuskitchen.com/kashmiri-pulao/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Technique and dairy-storage follow-up — Kulfi (ID 438, 2026-12-28)

Compared the catalogue's condensed-milk-enriched kulfi with traditional slow-reduced kulfi and home-style condensed-milk versions.

- Full-fat milk reduced to concentrate, cardamom, saffron, nuts and frozen in molds are the defining kulfi elements. The catalogue clearly identifies condensed milk and optional cream as time-saving enrichments rather than presenting them as the only traditional method.
- The 1 L milk, 200 g condensed milk and optional 100 ml cream are plausible for eight dense kulfis. Sugar is explicitly optional/adjustable because condensed milk is already sweetened.
- Cooling the milk base promptly, chilling it before molding, freezing for 6–8 hours and keeping molds covered are appropriate texture and food-handling steps. The recipe correctly warns against refreezing fully thawed kulfi.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Kulfi Recipe”: https://www.vegrecipesofindia.com/kulfi-recipe/
- Swasthi's Recipes, “Kulfi Recipe”: https://www.indianhealthyrecipes.com/kulfi-recipe/
- Hebbars Kitchen, “Kulfi Recipe”: https://hebbarskitchen.com/kulfi-recipe-malai-kulfi-recipe/

## Technique and identity follow-up — Paneer Shami Kebab (ID 424, 2026-12-28)

Compared the catalogue's vegetarian paneer/chana-dal shami-style patties with vegetarian shami-kebab and paneer-kebab methods.

- Chana dal cooked until fully tender, ground coarsely, combined with paneer, onion, ginger, garlic, herbs and warm spices, then shaped and shallow-fried is a coherent vegetarian shami-style adaptation. It is not represented as the traditional minced-meat Awadhi shami kebab.
- The 50 g chana dal to 250 g paneer gives the paneer the leading role while the dal provides body. The recipe correctly dries the cooked dal before grinding and offers either besan or breadcrumbs as the binder, not both.
- The 8–10 kebab yield and 2 cm thickness are plausible for the listed mixture. The 15-minute chilled rest helps firm the patties before shallow-frying.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Tarla Dalal, “Paneer Shami Kebab”: https://www.tarladalal.com/paneer-shami-kebab-42005r
- Sanjeev Kapoor Khazana, “Paneer Shami Kebab”: https://www.youtube.com/watch?v=3b6ZKqQf6fM
- Hebbars Kitchen, “Paneer Kebab”: https://hebbarskitchen.com/paneer-kebab-recipe/

## Technique and food-safety follow-up — Paneer Tikka (ID 418, 2026-12-28)

Compared the catalogue's yogurt-besan-mustard-oil marinade and paneer skewers with Dassana's Veg Recipes, Swasthi's Recipes, Sanjeev Kapoor and restaurant-style tandoori methods.

- Thick yogurt, besan, ginger-garlic, chilli, coriander, garam masala, chaat masala, lemon and mustard oil form a documented paneer-tikka marinade. Onion and capsicum chunks are standard skewer additions; cherry tomatoes are a plausible optional vegetable.
- The 1-hour refrigerated marinade is appropriate; overnight marination is possible but should remain refrigerated and is best kept within the recipe's one-day limit because the yogurt/lemon mixture can soften paneer over time.
- Oven, grill and stovetop paths all use high heat and short cooking to char the outside without drying the paneer. The instruction not to overcook paneer is technically important; unlike raw meat, paneer does not require a meat-style internal temperature endpoint.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Paneer Tikka”: https://www.vegrecipesofindia.com/paneer-tikka-recipe/
- Swasthi's Recipes, “Paneer Tikka”: https://www.indianhealthyrecipes.com/paneer-tikka-recipe/
- Sanjeev Kapoor, “Paneer Tikka”: https://www.sanjeevkapoor.com/Recipe/Paneer-Tikka.html

## Technique and food-safety correction — Plain Rice (ID 518, 2026-12-28)

Compared the catalogue's absorption-cooked basmati with standard rinsing/soaking and absorption methods, plus rice-specific food-safety guidance.

- One cup soaked basmati with 1½–1¾ cups water, optional ghee/spices, covered low simmer and a covered rest are plausible absorption-cooking proportions. The recipe correctly distinguishes soaked rice from the higher water quantities used for unsoaked rice.
- **Correction:** Tightened leftover handling from the generic two-hour window to rice-specific guidance: cool rapidly in a shallow container, refrigerate within one hour at 4°C or below, use within 24 hours and reheat only once until steaming hot throughout. This aligns with UK Food Standards Agency and Food Standards Scotland advice because *Bacillus cereus* spores can survive normal cooking and toxins may not be destroyed by reheating.
- No other source-backed defect requiring a recipe edit was found. Preserve image and image path.

Sources:
- UK Food Standards Agency, “Home food fact checker — Rice”: https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker
- Food Standards Scotland, “Food storage — Rice”: https://www.foodstandards.gov.scot/consumer-advice/food-safety/food-safety-in-the-kitchen/food-storage
- New Zealand Ministry for Primary Industries, “Bacillus cereus bacteria in rice and other starchy food”: https://www.mpi.govt.nz/food-safety-home/food-poisoning-symptoms-causes/bacillus-cereus-bacteria-rice-starchy-food

No image files or image paths were changed in this review group.

## Regional technique and dairy-storage follow-up — Sandesh (ID 433, 2026-12-28)

Compared this fresh-chhena Bengali sandesh with Dassana's Veg Recipes, Cook With Manali, Spice Up The Curry and regional sweet-making references.

- Freshly curdled full-fat milk, rinsing the chhena to remove acid, draining until moist but not dripping, kneading smooth, then gently cooking with sugar until soft are established sandesh techniques. The catalogue's 5–8-minute knead and 5–7-minute low-heat cook fall within published variations.
- The ¼–⅓ cup sugar per litre of milk is a moderate-sweetness formulation; recipes vary in sweetness and whether sugar is added before or during cooking. Cardamom, saffron, rose/kewra and nut garnish are optional flavour variations.
- Prompt cooling, refrigeration and a 2–3-day use window are appropriate for fresh chhena sweets. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Sandesh Recipe”: https://www.vegrecipesofindia.com/sandesh-recipe-for-durga-pooja/
- Cook With Manali, “Sandesh — Bengali Sweet”: https://www.cookwithmanali.com/sandesh-bengali-sweet/
- Spice Up The Curry, “Sandesh Recipe”: https://www.spiceupthecurry.com/sandesh-recipe/

## Technique and portion follow-up — Restaurant-Style Mushroom Masala with Matar (ID 524, 2026-12-28)

Compared the catalogue's mushroom-pea curry with Traditionally Modern Food, My Food Story, Sharmis Passions and Chef Sanjyot Keer's Your Food Lab mushroom masala.

- Mushroom, green peas, onion-tomato base, Kitchen King masala, cashew paste, curd and kasuri methi are supported restaurant-style matar-mushroom components. The mustard/curry-leaf tempering is a contemporary Indian house variation rather than a claim of one regional canonical formula.
- The 200 g mushrooms and ½ cup peas for 3–4 servings are plausible. The ½ cup water is divided between the initial pea simmer and final gravy adjustment; all measured liquid is accounted for.
- **Correction:** Increased the mushroom cook window from 2–3 to about 4–5 minutes, with piece-size and tenderness cues. This better reflects methods that cook a similar 200 g mushroom batch for several minutes after adding it to the gravy, while preserving the stated juicy texture.
- No image or image path was changed.

Sources:
- Traditionally Modern Food, “Mushroom Masala | Matar Mushroom Gravy”: https://traditionallymodernfood.com/mushroom_peas_masala/
- My Food Story, “Restaurant Style Mushroom Masala with Matar”: https://myfoodstory.com/mushroom-masala/0/
- Chef Sanjyot Keer / Your Food Lab, “Mushroom Masala”: https://www.youtube.com/watch?v=3UC7hyRyV-I
- Sharmis Passions, “Matar Mushroom Masala”: https://www.sharmispassions.com/matar-mushroom-masala-recipe/

## Regional technique follow-up — South Indian Coconut-Based Gravy (ID 520, 2026-12-28)

Compared the catalogue's coconut-shallot paste and mustard/fenugreek tempering with Malabar fish curry, Tamil coconut-paste curries and Kerala coastal gravy methods.

- Fresh coconut, shallots, green chilli, ginger/garlic, coconut oil, mustard seeds, fenugreek, curry leaves and tamarind are supported components of South Indian coastal gravies. Exact combinations vary across Kerala, Tamil Nadu and coastal Karnataka.
- The recipe's 1 cup water is fully allocated: about ½ cup for grinding and up to ½ cup for the simmer/consistency adjustment. Cooking the ground paste gently before adding tamarind and final water is a reasonable way to remove raw coconut flavour without scorching.
- The description accurately labels this a flexible coastal-style base rather than a single named fish curry. Seafood is added only near the end in the serving guidance, avoiding overcooking.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Onmanorama, “Malabar Fish Curry: A Traditional Preparation Enriched with Coconut Milk”: https://www.onmanorama.com/food/recipe/2023/12/06/malabar-fish-curry-coconut-milk-recipe.html
- Onmanorama, “Special Pomfret Curry in Coconut Paste”: https://www.onmanorama.com/food/recipe/2021/07/29/special-pomfret-curry-coconut-paste.html
- Kannamma Cooks, “Tamil Nadu Fish Curry / Meen Kuzhambu”: https://www.kannammacooks.com/tamilnadu-fish-curry-recipe-meen-kuzhambu/

## Technique and optional-ingredient follow-up — Suji Halwa (ID 446, 2026-12-28)

Compared the catalogue's semolina halwa with Swasthi's Recipes, Patel Brothers, PM POSHAN/Obéroi school-food recipes and other suji halwa methods.

- One cup fine semolina, ½ cup ghee, 1 cup sugar and 2½ cups water is a documented rich suji halwa ratio. Some sources use 3–4 cups water depending on semolina coarseness; the catalogue's 2½ cups produces a thicker, glossy halwa and gives a hot-water adjustment if it tightens before the grains soften.
- Roasting the semolina until aromatic, adding hot syrup slowly while stirring, and cooking until fully tender are correct process controls. Cashews, almonds, raisins and cardamom are conventional additions.
- **Correction:** Marked saffron optional in the ingredient list, matching the method's “if using” instruction. The warm milk is used only to infuse saffron, not a required extra liquid.
- No image or image path was changed.

Sources:
- Swasthi's Recipes, “Sooji Halwa”: https://www.indianhealthyrecipes.com/halwa/
- Patel Brothers, “Suji Halwa Recipe”: https://www.patelbros.com/indian-recipes/suji-sooji-halwa-recipe-creamy-suji-halwa-with-milk
- PM POSHAN, “Suji Ka Halwa”: https://pmposhan.education.gov.in/Files/School%20Health%20Programme/Nutrition_Support/Recipes-by-Oberio.pdf

No recipe images or image paths were changed in this review group.

## Regional technique and food-storage follow-up — Tomato Chutney (ID 458, 2026-12-28)

Compared the catalogue's peeled-tomato, onion and spice chutney with Dassana's Veg Recipes, Kannamma Cooks, Mayuri's Jikoni and sweet-sour tomato chutney methods.

- Ripe tomatoes, onion, ginger/garlic, mustard, fenugreek, dried chilli, curry leaves, jaggery and optional tamarind are a coherent South Indian-style tomato chutney profile. Published recipes vary in whether they blanch/peel tomatoes or cook them directly with onion; both are valid.
- The 800 g tomato to 150 g onion ratio and 25 g jaggery make a large, tangy-sweet batch. Fenugreek is explicitly limited and fried briefly to avoid bitterness.
- **Food-safety strength:** The recipe rejects room-temperature shelf-storage claims for an ordinary homemade chutney and requires prompt cooling, clean jars and refrigeration. It does not imply that an oil layer or sterilized jar alone makes the chutney shelf-stable.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Tomato Chutney”: https://www.vegrecipesofindia.com/tomato-chutney-recipe/
- Kannamma Cooks, “Tomato Onion Chutney”: https://www.kannammacooks.com/tomato-onion-chutney-red-chutney/
- Mayuri's Jikoni, “Tomato Onion Chutney”: https://mayuris-jikoni.com/2024/09/25/tomato-onion-chutney/
- Sahaja Siri, “Sweet & Sour Tomato Onion Chutney”: https://www.sahajasiri.com/2019/10/tomato-chutney-sweet-sour-tomato-onions.html

## Regional technique and food-safety follow-up — Tomato Rice (ID 513, 2026-12-28)

Compared the catalogue's separately cooked basmati and rich tomato-onion masala with Sanjeev Kapoor's onion-tomato pulao, Subbus Kitchen's tomato pulao and Sang's Kitchen's tomato rice.

- Cooking basmati separately and folding it into a cooked tomato-onion masala is a recognized pulao-style tomato rice variation. The description correctly distinguishes it from South Indian thakkali sadam, which often cooks rice and tomato masala together.
- The 2 cups soaked basmati to 3 cups stock is an appropriate absorption ratio; the recipe uses a shallow-tray cool-down and does not leave cooked rice to cool in the pot. Saffron milk, whole spices, ghee and roasted cashews are optional restaurant-style enrichment.
- **Food-safety strength:** If not combined and served immediately, rice is refrigerated within one hour. If refrigerated rice is used, the finished dish is reheated until steaming hot throughout.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sanjeev Kapoor, “Onion Tomato Pulao”: https://www.sanjeevkapoor.com/Recipe/onion-tomato-pulao-7350031
- Subbus Kitchen, “Tomato Pulao”: https://www.subbuskitchen.com/tomato-pulao/
- Sang's Kitchen, “Tomato Pulao / Tomato Rice”: https://sangskitchen.com/tomato-pulao/

## Technique follow-up — Tomato Shorba (ID 425, 2026-12-28)

Compared the catalogue's thin spiced tomato soup with Dassana's Veg Recipes and Symbi Chef's institutional tomato-dhaniya shorba.

- 300 g ripe tomatoes, 2 cups water/stock, cumin, bay leaf, ginger-garlic and small measured amounts of turmeric, chilli, coriander, garam masala and pepper closely match Dassana's tomato-shorba formulation.
- The 8–10-minute gentle simmer after adding stock is sufficient for a light soup; the recipe correctly distinguishes shorba from creamy tomato soup and keeps cream out of the base.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Dassana's Veg Recipes, “Tomato Shorba”: https://www.vegrecipesofindia.com/tomato-shorba-recipe-tomato-soup/
- Symbi Chef, “Tamatar Dhaniya Shorba”: https://symbichef.ssca.edu.in/tamatar-dhaniya-shorba

## Technique and portion follow-up — Vegetable Cutlets (ID 415, 2026-12-28)

Compared the catalogue's potato-and-mixed-vegetable patties with Cook With Manali, Spicy Indian Kitchen, MadhurasRecipe and additional Indian snack methods.

- Mashed potato with cooked carrots, peas, beans and optional corn, seasoned with ginger/chilli and warm spices, then shaped, dipped in a thin flour slurry, crumb-coated and shallow-fried is a standard vegetable-cutlet structure.
- The catalogue uses less potato and a smaller initial breadcrumb binder than some reference versions, but its vegetables are sautéed to drive off moisture and the instructions add crumbs gradually until the mixture holds. Extra breadcrumbs are also reserved for coating. The 12–15 yield depends on portion size; no definite binder shortfall is established.
- Cooling the cooked vegetables before combining with potato is a sound texture control. Medium-heat shallow-frying for 3–4 minutes per side is plausible for evenly sized patties.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Cook With Manali, “Veg Cutlet”: https://www.cookwithmanali.com/veg-cutlet/
- Spicy Indian Kitchen, “Vegetable Cutlet”: https://spicyindiankitchen.com/vegetable-cutlet/
- MadhurasRecipe, “Vegetable Cutlets”: https://www.youtube.com/watch?v=DV3zH-Y1YzE
- Rajeshree Gandhi's Kitchen, “Vegetable Cutlet”: https://rajeshreegandhi.com/2023/03/06/199vegetable-cutlet/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional technique follow-up — Vegetable Jalfrezi (ID 482, 2026-12-28)

Compared the catalogue's crisp-tender mixed-vegetable stir-fry with Your Food Lab, Chef Kunal Kapur, Swasthi's Recipes, NHS and established restaurant-style jalfrezi methods.

- Jalfrezi is a high-heat stir-fry/curry of mixed vegetables in a cooked onion-tomato masala. Bell peppers, carrots, beans and cauliflower are common; zucchini is a reasonable seasonal substitution. The recipe's separate blanched cauliflower and staged addition of denser vegetables before peppers support the crisp-tender result.
- The 2-onion/2-tomato base, tomato paste, ginger-garlic, cumin/coriander, Kashmiri chilli and kasuri methi are consistent with restaurant-style versions. Paneer is explicitly optional.
- The method uses a brief covered finish with a tenderness check for carrot and cauliflower rather than assuming all vegetables cook at the same rate. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Chef Sanjyot Keer / Your Food Lab, “Veg Jalfrezi”: https://www.youtube.com/watch?v=NrYmeJSNmVU
- Chef Kunal Kapur, “Veg Jalfrezi”: https://www.youtube.com/watch?v=KU9tGnf0xEU
- Swasthi's Recipes, “Vegetable Jalfrezi”: https://www.indianhealthyrecipes.com/vegetable-jalfrezi/
- NHS, “Vegetable Jalfrezi”: https://www.nhs.uk/healthier-families/recipes/vegetable-jalfrezi/

## Regional technique follow-up — Vegetable Korma (ID 481, 2026-12-28)

Compared the catalogue's nut-and-dairy vegetable korma with Swasthi's Recipes, Deliciously Indian, Cooking and Me and Mrs Balbir Singh's cashew vegetable korma.

- Mixed vegetables, onion, cashew, ginger/garlic, green chilli, whole spices, yogurt and coconut milk/cream are all established korma components. Regional versions vary: South Indian kurma often emphasizes coconut and fennel, while North Indian restaurant korma may use cashew, melon seeds, poppy, yogurt and cream.
- The recipe explicitly offers coconut milk or cream, with optional melon/poppy seeds and saffron; it therefore describes a rich house-style korma rather than claiming one regional canonical recipe.
- Blanching dense vegetables first and simmering until tender is a practical way to avoid overcooking the sauce. Lowering heat before whisked yogurt is added is an appropriate curdling control. The quantities are rich but plausible for 4–6 servings.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Vegetable Kurma”: https://www.indianhealthyrecipes.com/veg-kurma-recipe-vegetable-korma-recipe/
- Deliciously Indian, “Vegetable Kurma/Korma”: https://deliciouslyindian.net/vegetable-kurma-korma/
- Cooking and Me, “Veg Kurma”: https://www.cookingandme.com/vegetable-kurma-kurma-recipe/
- Mrs Balbir Singh, “Cashew Nut & Vegetable Korma”: https://mrsbalbirsingh.com/blogs/recipes/mrs-balbir-singhs-cashew-nut-vegetable-korma

## Technique and ratio follow-up — Vegetable Pakoda (Onion, Potato & Spinach) (ID 412, 2026-12-28)

Compared the catalogue's onion-potato-spinach pakodas with Nitra Foods, Binjal's Veg Kitchen, Manjula's Kitchen and other mixed-vegetable pakora methods.

- One cup besan plus 2 tbsp rice flour for onion, potato and spinach is a documented ratio. Nitra's formulation uses the same besan/rice-flour amounts for a similar vegetable set and about ½ cup water; the catalogue's 70–90 ml is added gradually and the cook is told to add more besan if onion moisture loosens the mix.
- Salt resting for 5–7 minutes to draw moisture, a thick coating batter, 170–175°C oil and 3–5-minute small-batch frying are sound. The 18–22 yield is plausible for medium portions.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Nitra Foods, “Crispy Mixed Vegetable Pakora”: https://nitrafoods.com/pages/recipe/crispy-mixed-vegetable-pakora
- Binjal's Veg Kitchen, “Mix Vegetable Pakora”: https://binjalsvegkitchen.com/mix-vegetable-pakora/
- Manjula's Kitchen, “Spinach Potato Pakora”: https://www.youtube.com/watch?v=eijP8DodF0g

## Technique and ratio follow-up — Vegetable Pakoda (Cabbage, Cauliflower & Carrot) (ID 413, 2026-12-28)

Compared the catalogue's shredded-vegetable fritters with Swasthi's Recipes, Binjal's Veg Kitchen, I Knead to Eat and mixed-vegetable pakora references.

- One cup besan, 2 tbsp rice flour and approximately 1½–2 cups shredded/chopped vegetables is a plausible thick-batter ratio. The method first coats vegetables in the dry spices, then adds only 1–2 tbsp water because cabbage and other vegetables release moisture.
- The instruction to use irregular loose handfuls rather than compact balls is consistent with crisp pakoda texture. Frying at 170–175°C in small batches for 3–5 minutes with a tender-vegetable endpoint is reasonable.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Swasthi's Recipes, “Vegetable Pakora”: https://www.indianhealthyrecipes.com/pakora-recipe-vegetable-pakora-pakoda/
- Binjal's Veg Kitchen, “Mix Vegetable Pakora”: https://binjalsvegkitchen.com/mix-vegetable-pakora/
- I Knead to Eat, “Crispy Mixed Vegetable Pakora”: https://ikneadtoeat.com/mixed-vegetable-pakora/
- RSSB, “Pakoras (Deep-Fried Vegetables in Batter)”: https://rssb.org/pdfs/Greenway%20to%20Healthy%20Living.pdf

No recipe JSON, index, image, or image path was changed for these four reviews.

## Regional technique follow-up — Vegetable Pulao (ID 516, 2026-12-28)

Compared the catalogue's separately parboiled basmati and vegetable masala with Tarla Dalal, Dassana's Veg Recipes, Mamta's Kitchen and other vegetable-pulao methods.

- Basmati, whole spices, mixed vegetables, onion, ginger-garlic and ghee are a standard pulao base. Some recipes cook rice and vegetables together; others use separately cooked rice folded into the vegetable masala and finished covered. The catalogue clearly describes and follows the latter method.
- The 1½ cups rice to 3 cups boiling water is used for open-pot parboiling and draining, not absorption cooking. The recipe correctly stops at 80–90% doneness and drains promptly before the final 5–8-minute steam.
- The one-cup vegetable amount is modest for four servings but plausible for a rice-led side; seasonal vegetables and optional cashews are listed. No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Tarla Dalal, “Vegetable Pulao”: https://www.youtube.com/watch?v=ReoIMpSvLiM
- Dassana's Veg Recipes, “Vegetable Pulao”: https://www.vegrecipesofindia.com/vegetable-pulao-recipe-veg-pulao/
- Mamta's Kitchen, “Mixed Vegetable Pulao/Pilaf Rice”: https://www.mamtaskitchen.com/recipe_display.php?id=10147
- Indian Food Recipes, “Vegetable Pulao” (separately boiled rice method): https://floritaindia.com/wp-content/uploads/2020/09/Indian-Recipes.pdf

## Regional technique follow-up — Ven Pongal (ID 402, 2026-12-28)

Compared the catalogue's rice/moong-dal porridge with Kannamma Cooks, Subbus Kitchen, Lathi's Kitchen, Authentic Royal and ISKCON Bangalore's ven pongal methods.

- Rice and yellow moong dal cooked with about four cups water until very soft, then finished with ghee, cumin, crushed black pepper, ginger, curry leaves and cashews are well-established Tamil ven pongal elements.
- The catalogue's 1 cup rice to ¼ cup dal is at the lower end of dal-rich formulations, but published versions range from ¼ cup to 1 cup dal per cup rice. Four cups water is directly supported for the lighter 1:¼ version.
- The recipe correctly separates ghee mixed into the cooked pongal from the smaller amount used for tempering. Its stovetop method gives a longer 25–35-minute cook for a soft porridge; pressure-cooker timing is appliance-dependent.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Kannamma Cooks, “Ven Pongal / Khara Pongal”: https://www.kannammacooks.com/ven-pongal-khara-pongal/
- Subbus Kitchen, “Ven Pongal”: https://www.subbuskitchen.com/ven-pongal/
- Lathi's Kitchen, “Ven Pongal”: https://www.lathiskitchen.org/ven-pongal-recipe/
- ISKCON Bangalore, “Ven Pongal”: https://www.youtube.com/watch?v=v7yIDVBvdmo

## Technical and regional follow-up — White Gravy (Shahi/Korma Base) (ID 407, 2026-12-28)

Compared the catalogue's pale onion-cashew-melon-seed base with CBSE Food Production XII, Uttarakhand Open University's Indian cookery material, Dassana's Shahi Paneer and Spice Up The Curry's Mughlai white gravy.

- Boiled or gently cooked pale onions, cashew and melon-seed/poppy paste, whole spices, milk and cream/curd are directly documented components of professional white gravy. CBSE's food-production material describes the same base and specifically warns that onions must not colour.
- The catalogue's 250 g onion, 75 g cashew and 25 g melon-seed ratio is consistent with the institutional formula. Its low-heat onion cooking, safe cooling before blending, milk incorporation and cream finish follow the expected technique.
- The 750 ml yield is plausible for the listed milk, cream, nuts and adjustable water. The recipe is clearly a base gravy, not a complete dish; main ingredients are simmered separately until cooked through.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- CBSE Skill Education, “Food Production XII,” White Gravy: https://skilleducation.cbseit.in/web_material/publications/2020-2021/srsec/809_FOOD_PRODUCTION-XII.pdf
- Dassana's Veg Recipes, “Shahi Paneer (Mughlai Restaurant Style)”: https://www.vegrecipesofindia.com/shahi-paneer/
- Spice Up The Curry, “Mughlai Shahi Paneer (In White Gravy)”: https://www.spiceupthecurry.com/shahi-paneer-recipe/
- Uttarakhand Open University, “Introduction to Indian Cookery”: https://www.uou.ac.in/sites/default/files/slm/BHM-401T.pdf

## Variant and technique follow-up — White Gravy for Paneer or Chicken (ID 521, 2026-12-28)

Compared this simpler cashew-onion milk-and-cream gravy with Sang's Kitchen's white shahi paneer, Minal's Spice World, CBSE Food Production XII and Mughlai white-chicken methods.

- Cashew-onion paste, milk, cream, white pepper, mild cardamom/nutmeg and a pale, unbrowned base are coherent white-gravy components. The optional cumin/cardamom tempering and small lemon finish make this a different, simpler house variant from ID 407's whole-spice/melon-seed Shahi-Korma base.
- The ½ cup cashews, 1 cup milk and ½ cup cream produce a rich sauce; 700–800 ml yield is plausible once the onion paste and optional water are included. The recipe correctly keeps the onion paste pale and adds cream at low heat.
- The two white-gravy catalogue entries overlap in purpose but use distinct formulations and finishing profiles. They are retained as variants; no merge or deletion was made.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sang's Kitchen, “Shahi Paneer | Mughlai Paneer White Gravy”: https://southerneatsandgoodies.com/shahi-paneer-white-gravy/
- Minal's Spice World, “Indian Basic Gravy (White Gravy)”: https://minalspiceworld.com/indian-gravywhite-gravy/
- CBSE Skill Education, “Food Production XII,” White Gravy: https://skilleducation.cbseit.in/web_material/publications/2020-2021/srsec/809_FOOD_PRODUCTION-XII.pdf
- AmateurProChef, “Mughlai White Chicken Curry”: https://amateurprochef.com/2025/12/15/mughlai-white-chicken-curry-royal/

No recipe JSON, index, image, or image path was changed for these four reviews.

## Technique and blend-identity follow-up — Homemade Kitchen King Masala (ID 523, 2026-12-28)

Compared the catalogue's roasted whole-spice blend plus dried onion/garlic/tomato powders with Sanjeev Kapoor, Hebbars Kitchen, Roopaks and other Indian Kitchen King formulations.

- Kitchen King is a proprietary-style all-purpose curry blend with no single fixed home formula. Coriander, cumin, fennel, pepper, dried chillies, cinnamon, cloves, green/black cardamom, nutmeg, mace, ginger and turmeric are supported core aromatics. Some published versions add mustard, fenugreek, amchur, kasuri methi, black salt or salt.
- Onion and garlic powders are used in commercial blends and are explicitly allowed in Hebbars Kitchen's homemade version. Tomato powder is less common but a plausible house variation; the description identifies this as a quick version using prepared dry powders, not fresh ingredients ground wet.
- The low-heat 2–3-minute roast, full cooling before grinding/sealing and moisture-free storage are appropriate. No fixed shelf-life is claimed; the recipe directs discarding any blend exposed to moisture or mould.
- No source-backed defect requiring a recipe edit was found. Preserve recipe and image.

Sources:
- Sanjeev Kapoor, “Kitchen King Masala”: https://www.sanjeevkapoor.com/Recipe/kitchen-king-masala-8700271
- Hebbars Kitchen, “Homemade Kitchen King Masala”: https://hebbarskitchen.com/homemade-kitchen-king-masala-recipe/
- Roopaks, “Kitchen King Masala”: https://roopaks.com/products/kitchen-king-masala
- Tweak India, “Homemade Masala Recipes,” Kitchen King: https://tweakindia.com/living/food/indian-homemade-masala-recipes/

## Regional identity and technique follow-up — Yellow Gravy (Yogurt-Besan Gravy) (ID 519, 2026-12-28)

Compared the catalogue's yogurt-besan base with Uttarakhand Open University's Gujarati Kadhi recipe, institutional kadhi formulas, Cook With Manali and Swasthi's Recipes.

- One cup yogurt with 3 tbsp besan is a directly documented Gujarati kadhi ratio. Cumin, hing, ginger, turmeric, chilli and a gentle simmer are compatible with a simplified kadhi-style base; traditional regional versions may add mustard, fenugreek, curry leaves, whole spices and more water.
- The catalogue uses only 1–1½ cups water and cooks the besan mixture in two stages, giving a thicker gravy suitable for adapting with vegetables or paneer rather than a thin kadhi served over rice.
- **Correction:** Removed the narrower “North Indian-style” label and described it as an Indian yogurt-besan gravy with a kadhi-inspired profile. This better reflects the broad Gujarati/other regional kadhi family and avoids overclaiming a specific regional origin.
- The recipe correctly lowers heat before adding yogurt-besan, stirs to prevent lumps/curdling and cooks long enough for the raw besan taste to disappear. No image or image path was changed.

Sources:
- Uttarakhand Open University, “Regional Cuisines of India-I,” Gujarati Kadhi: https://uou.ac.in/sites/default/files/slm/BHM-502AT.pdf
- Cook With Manali, “Punjabi Kadhi Pakora”: https://www.cookwithmanali.com/punjabi-kadhi-pakora/
- Swasthi's Recipes, “Kadhi Pakora”: https://www.indianhealthyrecipes.com/kadhi-pakora-recipe/
- Government of New Zealand / Te Whatu Ora, “Kadhi” (1 cup yogurt, 2–3 tbsp besan): https://www.cdhb.health.nz/wp-content/uploads/886705b2-tewhatuora-hnz-cantnews-monday-27-march-2023.pdf

No other recipe JSON, index, image, or image path was changed in this review group.
