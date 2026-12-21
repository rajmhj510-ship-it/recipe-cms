# Nepali cookbook editorial audit

Audit date: 2026-12-21  
Source: `content/cookbook/data/nepali.json` and its eight referenced recipe JSON files on `main`.

## Scope

Reviewed all 8 Nepali recipe records (IDs 701–708), including ingredient sections, instruction sections, serving metadata, and ingredient quantity ordering.

## Results

- Recipes reviewed: 8.
- Recipes with non-empty ingredient sections: 8.
- Recipes with non-empty instruction sections: 8.
- Recipes with serving metadata: 3.
- Recipes without a supplied serving count: 5.
- Ingredient lines with quantity placed after the ingredient name: 0 detected.
- Empty instruction sections: 0.

## Serving metadata review

| ID | Recipe | Serving metadata | Editorial note |
| ---: | --- | --- | --- |
| 701 | Jhol Mo:Mo (Soup Mo:Mo) | 4 | Recipe specifies 24 prepared momos and 6 per serving. |
| 702 | Buff Steamed Mo:Mo | Missing | Ingredients specify 500 g buff mince and wrapper dough, but no finished momo count or servings. |
| 703 | Chicken Kurkure | Missing | Ingredients specify 500 g chicken; no serving count or finished piece count is supplied. |
| 704 | Chicken Kurkure (Breadcrumb-Coated) | Missing | Ingredients specify 250 g chicken; no serving count or finished piece count is supplied. |
| 705 | Lal Mohan | 12 | Method divides the dough into 12 equal portions. |
| 706 | Malpuwa | 6 | Serving count is supplied; method does not specify an exact pancake count. |
| 707 | Jeri | Missing | Ingredient quantities are supplied, but no finished jeri count or serving count is stated. |
| 708 | Authentic Nepali Mustang Aloo | Missing | Ingredients specify 800 g potatoes; no serving count is stated. |

## Editorial decision

Do not infer serving counts from ingredient weights alone. In particular, the two Chicken Kurkure recipes are separate variants with different chicken quantities and coatings; do not copy one recipe's yield to the other.

The five missing values should be added only after a recipe author or a verified source confirms the intended yield. Until then, keep the serving field absent rather than publishing a guessed value.

## Ingredient formatting

All ingredient entries in the eight reviewed files use quantity-first formatting where a measured quantity is present (for example, `1 tbsp mustard oil`). Descriptive amounts such as `Salt, to taste`, `Water as needed`, and `Oil, enough for deep frying` are intentionally retained because no fixed quantity is specified.

## Review status

This is an editorial audit record only. It does not change recipe content, source IDs, production records, or image assets.
