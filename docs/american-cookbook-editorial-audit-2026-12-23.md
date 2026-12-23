# American cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: the one individual recipe JSON record in `content/cookbook/data/american/`.

## Record reviewed

- **Baked Macaroni and Cheese (ID 1401)** — `mac-and-cheese.json`.

The full individual record was reviewed for ingredient quantities, yield, cheese-sauce sequence, pasta doneness, topping assembly, oven temperature, and vegetarian labeling.

## Findings

- The pasta is deliberately undercooked before baking, and the method completes cooking in the oven.
- The measured butter is explicitly divided between greasing and sauce preparation; the topping has its own measured butter.
- Cheese is added off the heat and the sauce is not boiled afterward, which is consistent with the stated goal of avoiding a grainy sauce.
- The recipe's vegetarian note correctly flags that cheese rennet source needs checking.
- No clear, source-backed defect justified changing the formula without kitchen testing.

## Limits and change control

The recipe has not been kitchen-tested for actual yield, sauce-to-pasta ratio, or final texture. No recipe JSON, index, ID, image path, or physical image asset was changed. This commit adds only this audit record.

## Portion and yield cross-check (2026-12-23)

The current label is `4–6 servings` from 400 g dry macaroni, or approximately 67–100 g dry pasta per person across the range. This is plausible as either a main-course portion at the four-serving end or a hearty side at the six-serving end, consistent with the recipe's serving suggestions. No yield change is justified without a weighed finished batch or a more specific intended meal role.
