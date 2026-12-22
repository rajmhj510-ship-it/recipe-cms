# Chinese cookbook editorial audit

Audit date: 2026-12-21  
Source: `content/cookbook/data/chinese.json` and its 42 referenced recipe JSON files on `main`.

## Scope

Reviewed all 42 Chinese recipe records for supplied serving/yield metadata, ingredient and instruction content, and quantity-first ingredient formatting.

## Results

- Recipes reviewed: 42.
- Recipes with ingredient entries: 42.
- Recipes with instruction steps: 42.
- Recipes with supplied serving/yield metadata: 41.
- Recipes without supplied serving/yield metadata: 0.
- Missing description, time, or difficulty in the 42 reviewed records: 0.
- Ingredient entries detected with a measured quantity placed after the ingredient name: 0.

## Serving/yield follow-up

| ID | Recipe | Serving metadata | Editorial note |
| ---: | --- | --- | --- |
| 211 | Bean Curd Soup (Doufu Tang)-Chinese Tofu Soup | 4 servings | Added 2026-12-22 based on a close published six-cup-stock bean-curd soup recipe that explicitly serves four; source note below. |

All other reviewed Chinese recipes supply a serving count or a descriptive yield such as cups, buns, or rolls. These descriptive yields are retained as written; they are not forced into numeric servings.

## Ingredient formatting

The reviewed ingredient lines use quantity-first formatting for measured amounts (for example, `1 tsp light soy sauce`). Flexible quantities such as `Salt, to taste` and `Fresh coriander for garnish` remain descriptive because no fixed measurement is supplied.

## Additional method-consistency corrections

A subsequent full-file method review identified and corrected two presentation/reproducibility issues:

- `potato-chili.json`: the sauce preparation section had ingredient fragments stored as separate instruction steps. Replaced them with one complete, actionable instruction that names and combines all five sauce components.
- `mantou.json`: the optional milk/water wash and sesame-seed topping was described after steaming, although it is a pre-steam topping. Moved that operation to shaping, before the second proof and steaming; the serving step now only describes serving the cooked buns.

These changes preserve ingredient quantities and the intended recipes. They do not add an unverified yield.

## Editorial decision

Bean Curd Soup now carries `servings: 4`. A close published Basic Bean Curd Soup recipe uses 6 cups stock and states 4 servings; the current recipe uses 6 cups stock and 300–400 g tofu plus vegetables. This is a reasonable source-backed serving estimate, not a tested batch yield. Sources: https://www.dvo.com/recipe_pages/china/Basic_Bean_Curd_Soup.php and https://www.bigoven.com/recipe/basic-bean-curd-soup/32450 .

## Review status

This is an editorial audit record only. It does not certify every culinary, provenance, food-safety, or image-rights dimension. The Bean Curd Soup serving metadata was added as a source-backed editorial estimate; the recipe content and source ID remain otherwise unchanged.
