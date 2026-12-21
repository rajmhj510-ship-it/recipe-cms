# Nepali cookbook editorial audit

Audit date: 2026-12-21  
Source: `content/cookbook/data/nepali.json` and its 10 referenced recipe JSON files on `main`.

## Scope

Reviewed all 10 Nepali recipe records (IDs 701–710), including ingredient sections, instruction sections, supplied serving metadata, and quantity-first ingredient ordering.

## Results

- Recipes reviewed: 10.
- Recipes with non-empty ingredient sections: 10.
- Recipes with non-empty instruction sections: 10.
- Recipes with serving metadata: 3.
- Recipes without a supplied serving count: 7.
- Ingredient lines with quantity placed after the ingredient name: 0 detected.
- Empty instruction sections: 0.

## Serving metadata review

| ID | Recipe | Serving metadata | Editorial note |
| ---: | --- | --- | --- |
| 701 | Jhol Mo:Mo (Soup Mo:Mo) | 4 | Recipe specifies 24 prepared momos and 6 per serving. The displayed 30-minute time applies to the jhol and assumes prepared steamed momos. |
| 702 | Buff Steamed Mo:Mo | Missing | Ingredients specify 500 g buff mince and wrapper dough, but no finished momo count or servings are supplied. |
| 703 | Chicken Kurkure | Missing | Ingredients specify 500 g chicken; no serving count or finished piece count is supplied. |
| 704 | Chicken Kurkure (Breadcrumb-Coated) | Missing | Ingredients specify 250 g chicken; no serving count or finished piece count is supplied. |
| 705 | Lal Mohan | 12 | Method divides the dough into 12 equal portions. |
| 706 | Malpuwa | 6 | Serving count is supplied; method does not specify an exact pancake count. |
| 707 | Jeri | Missing | Ingredient quantities are supplied, but no finished jeri count or serving count is stated. |
| 708 | Authentic Nepali Mustang Aloo | Missing | Ingredients specify 800 g potatoes; no serving count is stated. |
| 709 | Traditional Newari Yomari | Missing | The cited recipe gives ingredient quantities and a steaming time, but no finished dumpling count or serving count. |
| 710 | Newari Bara (Wo) | Missing | The method specifies an approximate 60 g patty portion and one-hour rest, but does not state the finished count. |

## Editorial decision

Do not infer serving counts from ingredient weights alone. In particular, the two Chicken Kurkure recipes are separate variants with different chicken quantities and coatings; do not copy one recipe's yield to the other. The Yomari and Bara recipes also remain without a serving count because the source does not specify the finished yield.

The seven missing values should be added only after a recipe author or a verified source confirms the intended yield. Until then, keep the serving field absent rather than publishing a guessed value.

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

This is an editorial tracking record for the 10 Nepali recipe files. Source-backed Yomari wording and Jeri timing corrections are committed to the source JSON. The seven missing serving counts remain intentionally blank. This focused review does not certify every culinary, provenance, food-safety, or image-rights dimension for every Nepali recipe.
