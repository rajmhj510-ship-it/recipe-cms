# Continental cookbook yield and portion review

Review date: 2026-12-23  
Scope: all 89 Continental recipe JSON files on `main`. The review covered the current yield label, principal ingredient quantity, and recipe role (main, side, starter, sauce, garnish, or batch preparation). It is an editorial plausibility review, not a kitchen test.

## Overall result

- Recipe records reviewed: 89.
- Records with explicit yield or batch-output labels: all 89; some are count, volume, or variable-ratio outputs rather than person-servings.
- Recipe JSON and image assets changed: none.
- No clear serving-yield contradiction was established from the supplied quantities alone.

## Portion and batch checks

| Recipe group / representative records | Quantity check | Decision |
|---|---|---|
| Fish mains: Baked Fish with Orange-Ginger Gel; Fish Florentine; Pan-Seared/Steamed Seabass; Roasted White Fish | The listed fillet weights generally give 150–200 g raw fish per diner. | Retain. |
| Chicken mains: Chicken à la Kiev, Cordon Bleu, Schnitzel, Supreme, grilled chicken plates, Cornflakes-Coated Chicken | Most records specify one 150–200 g breast per diner or an equivalent explicit count. | Retain. |
| Lighter chicken dishes: Chicken à la King, Chicken Hawaii Salad, Mini Chicken Shashliks | About 100–125 g chicken per stated diner in some records, but each is paired with sauce, salad, vegetables, or a shared-course context. | Retain as lighter/shared portions; do not inflate servings or ingredient quantities without a menu basis. |
| Bone-in meat: Buffalo Wings, Chicken Soup, Southern-Style Buttermilk Fried Chicken, Lamb Stew Printanière | Supplied bone-in weights and serving ranges are plausible for shared plates or full meals; bone-in weight is not equivalent to edible meat weight. | Retain. |
| Pork chops and steaks | Explicit piece weights/counts give about 160–250 g raw bone-in pork or steak per diner. | Retain. |
| Fish Fingers | 500 g fish for 4 gives 125 g raw fish per serving, a lighter portion than a standalone fillet main but plausible with sides. | Retain. |
| Salads and starters: Caesar, Greek, Niçoise, Waldorf, Russian, mixed green, eggplant, chilled watermelon/feta, pineapple gazpacho | Quantities and labels are consistent with starter, salad, or shared side roles. | Retain. |
| Soups: pea, mushroom, spinach, tomato, cauliflower, potato/leek, Vichyssoise, French onion, chicken, mutton broth, prawn bisque | Stated liquid/vegetable quantities support the declared bowl or starter ranges; stock volume alone is not the finished serving weight. | Retain. |
| Potato sides: pomme purée, hash browns, croquettes, potato-egg salad | Potato quantities are broadly consistent with side portions or explicit piece counts. | Retain. |
| Count-based snacks and sides: cheese-potato balls, meatballs, onion rings, waffles, canapé sticks, boiled/fried/poached eggs | Explicit counts are retained as pieces or portions; they are not automatically converted into person-servings. | Retain. |
| Pizza and dough: pizza dough, enriched dough, Neapolitan pizza, Margherita, Hawaiian, mushroom and chicken pizzas | Dough weights were checked against stated ball/pizza counts. The principal dough formulas are internally consistent within rounding. | Retain. |
| Pasta and rice: Alfredo, pesto, aglio e olio, Bolognese, pasta salad, vegetable rice salad | Dry pasta/rice quantities are plausible for mains or sides as labelled; Bolognese meat is shared with pasta and sauce. | Retain. |
| Sauces and stocks: Béchamel, Espagnole, Hollandaise, mayonnaise, velouté, Tomate, chicken/mutton broth, court bouillon | Batch volume is stated separately from meal-serving counts. | Retain. |
| Preparation bases: Bouquet Garni and Mirepoix | A herb bundle and a variable 2:1:1 vegetable ratio are correctly expressed as preparation quantities, not fixed servings. | Retain. |

## Specific arithmetic spot checks

- **Enriched Pizza Dough:** listed ingredients total approximately 1.86 kg, consistent with 7 dough balls of about 265 g.
- **Classic Pizza Dough:** approximately 840–855 g total dough, consistent with 4 balls of about 210–215 g.
- **Neapolitan Pizza:** approximately 995 g flour/water/salt dough, consistent with 4 balls of about 250 g.
- **Pizza Margherita:** approximately 501 g dough, consistent with 2 balls of about 250 g.
- **Spaghetti Aglio e Olio:** 400 g dry pasta / 4 = 100 g per serving.
- **Creamy Fettuccine Alfredo:** 340 g dry pasta / 4 = 85 g per serving.
- **Potato sides:** 1 kg potato purée base gives about 167–250 g raw potato per diner across 4–6 servings; hash browns use 600 g for 4 patties (150 g each).
- **Prawn Cocktail:** 400 g prawns / 4 = 100 g raw prawns per serving, a plausible starter.
- **Eggs Benedict:** 4 eggs for 2 servings = 2 eggs per diner.

## Editorial decisions and limits

- Distinguish recipe yield types: people served, individual pieces, dough balls, sauce volume, stock volume, and variable preparation ratios.
- Do not interpret bone-in weights as boneless edible portions.
- Lower-protein quantities in salads, starters, sandwiches, and sauced/shared dishes are not automatically errors against the standalone-main portion reference.
- Where an ingredient list supplies no finished piece count (for example, a sauce or variable-ratio preparation), retain its batch/volume description.
- No source JSON yield or ingredient quantity was changed in this review.

This review does not certify culinary execution, authenticity, food safety, or kitchen-tested yields.
