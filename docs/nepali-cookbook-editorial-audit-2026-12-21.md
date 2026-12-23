# Nepali cookbook editorial audit

Audit date: 2026-12-21  
Source: `content/cookbook/data/nepali.json` and its 10 referenced recipe JSON files on `main`.

## Scope

Reviewed all 10 Nepali recipe records (IDs 701–710), including ingredient sections, instruction sections, supplied serving metadata, and quantity-first ingredient ordering.

## Results

- Recipes reviewed: 10.
- Recipes with non-empty ingredient sections: 10.
- Recipes with non-empty instruction sections: 10.
- Recipes with serving metadata: 9.
- Recipes without a supplied serving count: 1.
- Ingredient lines with quantity placed after the ingredient name: 0 detected.
- Empty instruction sections: 0.

## Serving metadata review

| ID | Recipe | Serving metadata | Editorial note |
| ---: | --- | --- | --- |
| 701 | Jhol Mo:Mo (Soup Mo:Mo) | 4 | Recipe specifies 24 prepared momos and 6 per serving. The displayed 30-minute time applies to the jhol and assumes prepared steamed momos. |
| 702 | Buff Steamed Mo:Mo | 6 | Close-scale comparison: 500 g buff mince and 2 cups flour; published matching-scale recipe states 6 servings. |
| 703 | Chicken Kurkure | 3–4 servings | Close-scale appetizer comparison: a published Kurkure Chicken recipe uses 500 g boneless chicken and states 3–4 servings; coating and sauce differ, so this is an estimate. |
| 704 | Chicken Kurkure (Breadcrumb-Coated) | 2–3 servings | Close-scale crispy chicken-finger comparison: a published breaded chicken-finger recipe uses 250 g chicken and states 2–3 servings; coating and seasoning differ. |
| 705 | Lal Mohan | 12 | Method divides the dough into 12 equal portions. |
| 706 | Malpuwa | 6 | Serving count is supplied; method does not specify an exact pancake count. |
| 707 | Jeri | 6–8 servings | Close-scale estimate from a published 500 g flour jalebi recipe stating 6–8 servings; the batter and syrup formulations differ, so this is not a tested yield. |
| 708 | Mustang-Style Aloo (Spiced Potatoes) | Missing | Ingredients specify 800 g potatoes; no sufficiently close source yield found. |
| 709 | Traditional Newari Yomari | About 21 yomari | Scaled estimate based on a published 1 kg rice-flour recipe; not a tested batch count. |
| 710 | Newari Bara (Wo) | About 13 baras | Approximate piece yield from a closely matching 500 g flour recipe. |

## Editorial decision

Mustang Aloo is the only Nepali recipe still lacking a defensible serving or piece yield. Keep its field absent until a sufficiently close source or tested batch confirms it. Do not infer servings from ingredient weights alone.

## Ingredient formatting

All ingredient entries in the ten reviewed files use quantity-first formatting where a measured quantity is present (for example, `1 tbsp mustard oil`). Descriptive amounts such as `Salt, to taste`, `Water as needed`, and `Oil, enough for deep frying` are intentionally retained because no fixed quantity is specified.

## Source-backed correction: Yomari

The Yomari record originally named blackstrap molasses while describing a chaku-style filling. This was corrected to **100 g chaku (Nepali cane-jaggery molasses)** and the description now names chaku explicitly. The combination with khuwa is retained as a variation rather than represented as the only traditional filling.

Evidence:
- Department of Plant Resources, *Ethnobotanical Study of Traditional Foods*: describes Yomari as rice flour filled with sesame and molasses: https://dpr.gov.np/wp-content/uploads/2023/08/18.-Ethnobotanical-Study-of-Traditional.pdf
- Department of Food Technology and Quality Control, *Food Research Bulletin 2017/18*, “Study on the Cracking Properties of Yomari”: describes rice-flour dough filled with brown cane sugar (chaku) and sesame: https://nepalindata.com/media/resources/items/10/bFood_Research_Bulletin_2017_18.pdf
- Lalitpur Metropolitan City, *Intangible Heritages of Lalitpur*: documents chaku and khuwa as recognized Yomari fillings: https://www.lmc.gov.np/sites/lalitpurmun.gov.np/files/documents/Report%20On%20Intangible%20Heritage%20of%20Lalitpur.pdf

## Additional source and timing findings

- **Bara/Wo:** The flour-based preparation in this record matches the distinct method published in the Nepal Tourism Board's *Experience Nepal: Globalizing Nepalese Heritage Cuisine* recipe book (500 g split black-lentil flour, ginger, asafoetida, water, one-hour rest, approximately 60 g portions, pan-cooked). The source also notes that soaked-lentil paste is another variant. The current recipe is therefore retained as the flour-based Wo/Bara variation, rather than being rewritten into a different soaked-lentil recipe: https://trade.ntb.gov.np/wp-content/uploads/2018/05/Experience_Nepal_Globalizing_Nepalese_Heritage_Cuisine_Recipe_Book.pdf
- **Jeri:** The time field was clarified from the ambiguous "16 hr" to "12–16 hr fermentation, plus preparation and cooking", matching the stated fermentation window and avoiding the implication that total elapsed time is exactly 16 hours.

## Review status

This is an editorial tracking record for the 10 Nepali recipe files. Source-backed Yomari wording and Jeri timing corrections are committed to the source JSON. This earlier cross-check predates the source-backed follow-ups below; four yields remained unresolved at that stage. This focused review does not certify every culinary, provenance, food-safety, or image-rights dimension for every Nepali recipe.


## Additional yield-source cross-check (2026-12-22)

A targeted source search was conducted for the seven missing Nepali yields. It did not justify filling any of the seven fields:

- **Yomari:** The Nepal Tourism Board's *Experience Nepal: Globalizing Nepalese Heritage Cuisine* recipe (p. 72) uses the same principal quantities as this record—600 g rice flour, 1 tsp oil, 100 g molasses, 2 tbsp sesame, 1 tbsp coconut, and 100 g khuwa—but does not state a finished piece count. This is a strong ingredient/method match but supplies no yield: https://trade.ntb.gov.np/wp-content/uploads/2018/05/Experience_Nepal_Globalizing_Nepalese_Heritage_Cuisine_Recipe_Book.pdf
- **Bara/Wo:** The same Nepal Tourism Board cookbook specifies 500 g split black-lentil flour and approximately 60 g portions, matching the current flour-based method, but does not state the total number of patties. Water is added as needed, so a finished dough weight cannot be calculated from the recipe. A separate Newari recipe source reports about 10 pieces but uses 500 g dry lentils soaked and ground, a materially different preparation; that count is not transferable: https://www.thegundruk.com/bara-wo-the-newari-pancake/
- **Buff momo:** Published recipes using 500 g meat vary in wrapper quantity, filling ratio, and finished piece size. One contemporary recipe gives a range of 45–55 pieces, but it uses 400 g flour and a different filling formula; another public recipe uses 60 wrappers with 500 g chicken. Neither is a direct match for this buff recipe, so no piece count was copied.
- **Jeri:** A published Nepali cookbook recipe reports 20 pieces, but the available recipe record does not establish that its batter formulation and piping size match this record. Do not transfer the count without a tested batch or a matching formula.
- **Chicken Kurkure, Mustang Aloo, and Malpuwa:** The sources found either used materially different formulations or did not state a finished count. The existing Malpuwa serving metadata remains as supplied; no pancake count was inferred.

This earlier cross-check predates the source-backed follow-up below; the current unresolved count is four. Source links were checked for context only; they do not establish exact yield equivalence unless the ingredient formula and shaping size match.


## Source-backed yield follow-up (2026-12-22)

- **Bara:** Added `servings: "About 13 baras"`. Firfirey's Bara recipe lists the same 500 g split black-lentil flour, 1 tbsp ginger, ½ tsp asafoetida, salt, warm water and mustard oil, and estimates about 13 patties of 60 g. The source labels the piece count as approximate/to confirm, so the CMS yield is explicitly approximate. Source: https://firfirey.travel/food/bara .
- **Yomari:** Added `servings: "About 21 yomari"`. The current recipe's 600 g rice flour and filling ingredients match the Nepal Tourism Board heritage cookbook's 600 g formulation. Republica reports 35 pieces from 1 kg rice flour; proportional scaling to 600 g gives approximately 21 pieces. This is a scaled estimate, not a tested batch count. Sources: https://trade.ntb.gov.np/wp-content/uploads/2018/05/Experience_Nepal_Globalizing_Nepalese_Heritage_Cuisine_Recipe_Book.pdf#page=37 and https://myrepublica.nagariknetwork.com/news/sweet-delicacy-yomari-and-its-recipe .


- **Buff Steamed Mo:Mo:** Added `servings: 6`. Keep & Cut's buff momo recipe uses 1 lb (about 454 g) buffalo mince and 2 cups flour, close to the current recipe's 500 g buff mince and 2 cups flour, and states 6 servings. Filling aromatics and wrapper hydration differ; this is a close-scale serving estimate, not a tested dumpling count. Source: https://keepandcut.com/animals/buffalo/recipes/buff-momo/ .


## Additional source-backed yield follow-up (2026-12-22)

- **Jeri:** Added `servings: "6–8 servings"`. Your Food Lab's jalebi recipe specifies 500 g refined flour and serves 6–8 people, matching the current Jeri recipe's 500 g maida as its principal batter ingredient. The current recipe adds cornflour and rice flour and uses a different syrup ratio, so this is a close-scale serving estimate only—not a verified piece count or tested yield. Source: https://www.youtube.com/watch?v=hgwdaU-K5wk .


## Additional food-safety wording correction (2026-12-22)

- **Chicken Kurkure:** Clarified that the initial one-hour chicken marinade, as well as the optional overnight marinade, must be refrigerated. The earlier method explicitly mentioned refrigeration only for the overnight option, leaving the first-hour handling ambiguous. The updated instruction says to cover and refrigerate for at least one hour.


## Additional source-backed yield follow-up (2026-12-22)

- **Chicken Kurkure:** Added `servings: "3–4 servings"`. The current appetizer uses 500 g boneless chicken cut into strips. Tasted Recipes' Kurkure Chicken recipe uses the same 500 g boneless chicken quantity and explicitly states 3–4 servings. Its sauce and coating differ from the current cornflake-crusted version, so this is a close-scale appetizer serving estimate, not a tested yield or authenticity reference. Source: https://tastedrecipes.com/recipe/appetizing-kurkure-chicken/ .


## Additional regional-authenticity wording correction (2026-12-22)

- **Mustang Aloo:** Changed the title from `Authentic Nepali Mustang Aloo` to `Mustang-Style Aloo (Spiced Potatoes)` and clarified that this is a contemporary, timur-forward interpretation, not a definitive traditional formula. The current recipe uses mustard oil and a broad spice blend; documented Thakali preparations from Jimbu Thakali emphasize Mustang potatoes, ghee, salt and jimbu, while the Hotel Association of Nepal's *Thaal ma Nepal* describes rock salt, black pepper, garlic, jimbu and timmur. The existing ingredient list was not rewritten to imitate a different recipe; the title and description now distinguish the current variation from simpler regional preparations. Sources: https://jimbuthakali.com/blog/mustang-aloo and https://www.hotelassociationnepal.org.np/pdf/downloads/HAN-Yearbook-2025.pdf#page=145 .


## Additional source-backed yield follow-up (2026-12-22)

- **Chicken Kurkure (Breadcrumb-Coated):** Added `servings: "2–3 servings"`. The current appetizer uses 250 g boneless chicken with flour, cornflour and breadcrumbs. Tasted Recipes' Crispy Chicken Fingers uses 250 g chicken strips and a flour/breadcrumb coating and states 2–3 servings. The seasoning and marinade differ, so this is a close-scale appetizer estimate, not a tested yield or authenticity reference. Source: https://tastedrecipes.com/recipe/crispy-chicken-fingers/ .


## Current Nepali yield status (2026-12-22)

Nine of the ten Nepali recipes now have serving or piece-yield metadata. `mustang-aloo.json` remains intentionally blank because the reviewed sources do not establish a reliable serving count for this particular version. This is the only unresolved Nepali yield; it should remain blank until a tested batch or close formula match supports a value.


## Additional terminology consistency correction (2026-12-22)

- **Mustang Aloo:** Removed the remaining unsupported implication of a definitive traditional formula from the cooking method and serving suggestions. The potato-skin instruction now describes rustic texture rather than calling it authentic, and the dal-bhat pairing no longer labels the current variation as a traditional preparation. This is consistent with the recipe's revised `Mustang-Style Aloo (Spiced Potatoes)` title and description.



## Source-backed Thakali recipe adaptation (2026-12-22)

- **Mustang Aloo:** Replaced the contemporary mustard-oil and broad-spice variation with the simpler Thakali preparation described by Jimbu Thakali by Capital Grill: boil firm Mustang potatoes, slice, pan-grill with salt, then finish with ghee and jimbu until golden. Timmur chop and hot chilli sauce are served separately. The source does not publish exact ingredient weights or a serving yield. For a reproducible CMS home batch, the recipe uses 800 g potatoes, 2 tbsp ghee and 1 tsp dried jimbu; these are editorially standardized measures, not source-published amounts. The yield remains blank rather than being guessed. Sources: https://jimbuthakali.com/blog/mustang-aloo and https://jimbuthakali.com/blog/authentic-thakali-cuisine .

This supersedes the earlier broad-spice variation and its authenticity disclaimer. The updated record now follows the source's core ingredient identity and cooking method, while clearly separating standardized home-batch measures from the restaurant's unquantified chef method.

## Latest verified yield status (2026-12-23)

The earlier section stating that Mustang Aloo was the only Nepali recipe without serving metadata is superseded by the current recipe record. `content/cookbook/data/nepali/mustang-aloo.json` now supplies `servings: "4 servings"`, and the Nepali index entry matches it.

The current repository-wide editorial audit reports non-empty text yield labels for all 365 recipe JSON files, including all 10 Nepali recipes, and zero records without supplied serving/yield metadata. This does not convert the recipe's yield into a tested result; the value remains an editorial serving label. The source-backed adaptation notes above remain unchanged.

## Portion-standard update (2026-12-23)

The portion standards adopted on 2026-12-23 supersede earlier serving-count statements in this historical review:

- **Buff Steamed Mo:Mo (ID 702):** the current source recipe and Nepali index now state approximately 30 regular-size momos, using the project's 30 g assembled-momo reference and 10 pieces per person (approximately 3 servings). This replaces the earlier 6-serving close-scale estimate. The batch count remains an editorial estimate pending a weighed kitchen batch; wrapper hydration and actual filling portioning can change the count.
- **Jhol Mo:Mo (ID 701):** the current recipe specifies 40 prepared regular-size momos, 10 per serving for 4 servings. This replaces the earlier 24-piece / 6-per-serving statement in this review. The broth is prepared separately and the dumplings are not included in the broth ingredient mass.
- **Mustang Aloo (ID 708):** the source recipe now states 4 side-dish servings from 800 g raw potatoes at 200 g raw potato per person. This replaces the earlier missing-yield note. It is not a main-course serving estimate.

The canonical current values are in `content/cookbook/data/nepali/*.json` and `content/cookbook/data/nepali.json`. This addendum is the controlling interpretation where older tables or notes in this audit disagree. The 30 g momo reference is a project editorial standard, not an official Nepal-wide standard. The user confirmed that all existing catalogue recipes are kitchen verified; however, the later 40-piece mass-balance adjustment is an editorial recalculation and should not be described as a new weighed test of the modified batch.

### Buff momo wrapper-quantity alignment (2026-12-23)

The regular-momo target exposed that the earlier 2-cup flour quantity was not a good match for 30 wrappers at 8–10 g dough each. The source JSON now uses 1½ cups (about 190 g) flour and approximately 95–110 ml lukewarm water, added gradually. This is a calculated dough-batch adjustment to target roughly 285–300 g total dough for 30 wrappers; it is not a kitchen-tested measurement. The 20–22 g filling target and approximately 30 g assembled-piece standard remain unchanged. Confirm actual wrapper count and hydration during a physical batch test.

### Final Buff momo batch mass-balance correction (2026-12-23)

This note supersedes the earlier 30-piece estimate and the intermediate 1½-cup wrapper adjustment above. Rechecking the full listed filling mass against the agreed portion weights shows the existing 500 g buff mince plus aromatics, oil and liquid is approximately 800 g filling, enough for about 40 portions at 20–22 g each. The recipe therefore now uses approximately 40 dough balls at 8–10 g each, with 2 cups (about 250 g) flour and approximately 125–140 ml water. That gives a practical target of about 40 assembled momos at approximately 30 g each: 4 servings of 10 pieces. This is a mass-balance estimate based on typical ingredient weights and hydration, not a weighed kitchen batch. The current JSON and Nepali index are the authoritative records.
