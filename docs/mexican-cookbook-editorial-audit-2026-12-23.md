# Mexican cookbook editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 25 individual recipe JSON files in `content/cookbook/data/mexican/`.

## Review scope and limits

All 25 individual records were read. The review checked ingredient-to-method alignment, quantity and yield coherence, optionality, preparation sequence, food-handling instructions, and consistency between dietary labels and ingredient choices. This is a text-based editorial consistency pass, not a kitchen test or comprehensive regional-authenticity approval.

## Corrections committed

Four recipe records received vegetarian-ingredient clarifications:

| Recipe | Correction | Reason |
| --- | --- | --- |
| Vegetarian Loaded Nachos (ID 611) | Specified lard-free vegetarian refried beans and vegetarian-labeled cheddar, Monterey Jack, and queso fresco. | Refried beans may contain lard, and some cheeses use animal rennet; the title promises a vegetarian dish. |
| Mushroom Burrito (ID 622) | Clarified that optional cheese should be vegetarian-labeled. | Keeps the vegetarian claim clear when cheese is added. |
| Mushroom Tostadas (ID 624) | Clarified that queso fresco or Cotija should be vegetarian-labeled. | Keeps the vegetarian claim clear. |
| Paneer Enchiladas (ID 621) | Clarified that the melting cheese should be vegetarian-labeled. | Keeps the vegetarian claim clear. |

No recipe identity, quantity, or method was changed in this batch. No images were changed.

## Files reviewed

1. `chicken-enchiladas.json`
2. `chicken-fajitas.json`
3. `chicken-quesadillas.json`
4. `chicken-tacos.json`
5. `chimichanga.json`
6. `classic-loaded-nachos.json`
7. `corn-tortillas.json`
8. `entomatado-de-pollo.json`
9. `flour-tortillas.json`
10. `fully-loaded-nachos.json`
11. `guacamole.json`
12. `mexican-chicken-salad.json`
13. `mexican-chopped-salad.json`
14. `mexican-corn-salad.json`
15. `mexican-rice.json`
16. `mushroom-burrito.json`
17. `mushroom-tostadas.json`
18. `nachos-with-corn-salsa.json`
19. `nachos-with-roasted-tomato-salsa.json`
20. `paneer-enchiladas.json`
21. `salsa-roja.json`
22. `salsa-verde.json`
23. `sour-cream.json`
24. `spicy-beans-with-tortilla-chips.json`
25. `tortilla-chips.json`

## Follow-up and limits

- The records were not prepared in a test kitchen. Actual yields, frying behaviour, texture, and regional technique still need practical testing where publication-critical.
- No recipes were added, deleted, merged, or assigned new IDs.
- No image paths or physical image assets were changed.
- Run the repository cookbook validator, index audit, editorial audit, and relevant tests from a clean checkout after the cuisine batches are integrated.

## Change-control summary

Only the four listed vegetarian-ingredient clarifications and this audit record are part of this Mexican batch.
