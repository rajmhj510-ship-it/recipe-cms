# Remaining cuisine yield and portion review

Review date: 2026-12-23  
Scope: the five Indo-Chinese, one Malaysian, one Spanish, one Tibetan, and one Vietnamese recipe JSON files. This pass checks supplied yields against explicit piece counts, principal ingredient quantities, and the project's portion references. It is not a kitchen test.

## Findings

| Recipe | Current yield | Portion check | Decision |
|---|---|---|---|
| Indo-Chinese Butter Garlic Chicken | 4 servings | 500 g boneless chicken = 125 g raw chicken per serving, plus flour coating and a substantial butter-garlic stock sauce. Slightly below the project's 150–200 g raw meat reference if treated as a standalone meat main, but plausible as a sauced meal with rice/other dishes. | Retain; do not silently increase servings or meat quantity. |
| Chicken Manchow Soup | 4 servings | 4 cups stock plus 1 cup cooked shredded chicken, vegetables, a separate 50 g chicken garnish and fried noodles. Roughly 250 ml stock per serving before solids. | Retain. |
| Manchow Soup | 4 servings | 4 cups stock plus vegetables and fried noodle garnish; approximately 250 ml stock per serving before solids. | Retain. |
| Potato Chili | 3–4 servings | 500 g potatoes = about 125–167 g raw potato per serving. This is a snack/shared side portion and broadly consistent with the project's 150–200 g potato-side reference at the three-serving end. | Retain the supplied range. |
| Vegetable Manchow Soup | 4–6 servings | 7 cups total stock/water plus vegetables, optional egg and fried noodles; the liquid basis is approximately 275–415 ml per serving across the stated range. | Retain the supplied range; the six-serving end is a lighter bowl. |
| Malaysian Hokkien Mee (KL-Style) | 2 servings | 300 g fresh noodles plus 150 g pork, 100 g prawns and optional 100 g squid; a substantial two-person noodle main. | Retain. |
| Churros | 20–24 medium churros (about 5–6 servings) | Explicit piece count plus serving range; approximately 3–5 churros per person. | Retain; actual count depends on piping length and diameter. |
| Chicken Thenthuk | 4–6 servings | 6 cups stock, 200 g chicken and about 250 g flour for hand-pulled noodles. The stock basis is approximately 235–350 ml per serving across the range, before noodles and solids. | Retain; the stated range spans a light to full soup portion. |
| Vietnamese Fresh Spring Rolls (Gỏi Cuốn) | 8 rolls | Exactly 8 wrappers and 8 shrimp portions; one roll per counted piece. | Retain the explicit 8-roll yield. |

## Editorial decisions

- No yield was changed. Existing yields are explicit and the quantity checks do not demonstrate a clear contradiction.
- Countable yields remain separate from person-servings: the Vietnamese recipe's 8 rolls are not automatically 8 full meal servings; churros are a dessert/snack piece count with an approximate serving range.
- Soup checks use the stated stock/water volume as a lower-bound liquid basis; vegetables, noodles, chicken, and garnishes add finished volume and substance.
- Butter Garlic Chicken's 125 g raw chicken per stated serving is noted as a lighter protein portion, not an error. A dish served with rice and sides can reasonably use less than a standalone meat main.
- No ingredient quantity, method, recipe metadata, or image asset was changed during this review.

## Limits

This focused review covers the nine files listed above. It does not certify authenticity, culinary execution, food safety, or kitchen-tested yields. Where no tested batch weight or piece count exists, the existing supplied label is retained rather than replaced with a guessed number.
