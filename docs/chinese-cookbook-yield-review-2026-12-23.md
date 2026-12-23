# Chinese cookbook yield and portion review

Review date: 2026-12-23  
Scope: all 42 Chinese recipe JSON files on `main`. Each record's current serving/yield label and principal ingredient quantities were checked against the project's portion references. This is an editorial plausibility check, not a kitchen test.

## Overall result

- Recipe records reviewed: 42.
- Records with supplied yield labels: 42.
- Source JSON or index changes made: none.
- Image assets changed: none.
- No clear yield contradiction was established from the ingredient lists alone.

## Notable portion checks

| Recipe | Current yield | Quantity check and decision |
|---|---|---|
| Bean Curd Soup | 4 servings | 6 cups stock plus 300–400 g tofu and vegetables gives a substantial soup portion. Retain. |
| Bok Choy with Black Mushrooms | 4 servings | 500 g bok choy plus 12–15 dried mushrooms is a plausible shared vegetable side. Retain. |
| Braised Chicken Drumsticks | 4 servings | 8 drumsticks gives 2 pieces per serving. Retain. |
| Chicken Bao | 12–14 bao | Count-based batch yield; 400 g chicken filling for 12–14 buns is plausible. Keep piece count distinct from person-servings. |
| Chicken Chili | 4 servings | 500 g chicken gives 125 g raw chicken per serving. This is a lighter protein portion but plausible with rice and other shared dishes. Retain. |
| Chicken Fried Rice | 3–4 servings | 3 cups cooked rice plus 250 g chicken and eggs is a plausible main or shared-dish yield. Retain. |
| Chinese Chicken Salad | 4 servings | Two chicken breasts are shared across four salad portions; this is a lighter protein salad rather than a full 150–200 g meat main. Retain. |
| Dan Dan Noodles | 4 servings | The record has an explicit serving label; no reliable contradiction is demonstrated by the listed sauce ingredients. Retain. |
| Fish-Flavored Eggplant | 3–4 servings | 500 g eggplant is 125–167 g per person before sauce and rice; plausible as a shared dish. Retain. |
| Glass Noodle Salad | 2–3 servings | 100 g dry noodles plus 100 g cooked protein and vegetables is consistent with a light salad/meal accompaniment. Retain. |
| Hot and Sour Soup | 4–6 servings | 6 cups stock gives 1–1½ cups liquid per bowl before solids. Retain the range. |
| Hot Garlic Chicken | 4 portions | 500 g chicken gives 125 g raw chicken per portion; a lighter stir-fry portion when served with rice. Retain. |
| Kung Pao Chicken | 4 servings | 500 g chicken gives 125 g raw chicken per serving, suitable as a shared stir-fry with rice. Retain. |
| Mantou | 12 buns | Explicit piece yield. Do not treat 12 buns as 12 person-servings. Retain. |
| Sichuan Sour-Spicy Potato Strips | 1–2 servings | One approximately 200 g potato is a side/snack quantity for one or two. Retain. |
| Sichuan Chicken Chili | 2 servings | 250 g chicken gives 125 g raw chicken per serving; plausible for a stir-fry with rice. Retain. |
| Sweet and Sour Chicken | 4 servings | 500 g chicken gives 125 g raw chicken per serving before coating; a common shared-dish portion with rice. Retain. |
| Pan-Fried Fish with Sichuan Chili Sauce | 4 servings | 500 g fish gives 125 g raw fish per serving, below the project's 150–180 g fish reference for a standalone fillet main. The dish is sauced and may be served family-style with rice and other dishes; retain the supplied yield pending kitchen/menu context. |
| Vegetable Fried Rice | 4–6 servings | 2 cups raw rice is a substantial cooked batch; the range is plausible for side portions or smaller shared servings. Retain. |
| Vegetable Noodle Soup | 4 servings | 8 cups stock/water gives a large liquid base before noodles and vegetables; the recipe is a substantial bowl. Retain. |
| Vegetarian / Vegan Hot and Sour Soup | 4–6 servings | The ingredient list separately describes water for stock preparation and finished stock; liquid accounting depends on preparation sequence. Retain the supplied range and flag the stock preparation sequence for method-level review, not a yield rewrite. |
| Wonton Soup | 4–6 servings | 30–40 wontons gives roughly 5–10 pieces per bowl across the range; 1 L stock gives about 167–250 ml per serving. Retain the range. |

The remaining records were also checked for explicit count/volume yields or a plausible shared-dish serving label: Cabbage Salad, Chinese Cucumber Salad, Chinese Stir-Fried Lettuce with Garlic, Five-Spice Powder, Honey Chili Vegetable Balls, Honey Glazed Mushrooms, Hot Chili Sauce, Hot Garlic with Chinese Vegetables, Hot Garlic Sauce, Julienne Carrot Salad, Mala Chili Oil, Premium Vegetable Fried Rice, Shredded Chicken with Black Bean Sauce, Spring Rolls, Stir-Fried Vegetables with Oyster Sauce & Noodles, Homemade Chinese Noodles with Stir-Fried Vegetables, Tomato Egg Drop Soup, and Vegetable Manchurian.

## Editorial decisions and limits

- Several stir-fried meat dishes use about 125 g raw meat/fish per stated serving. That is below the project's standalone-main reference, but not proof of an error for family-style dishes served with rice and sides.
- Soup serving ranges depend on bowl size and the solids added; stock volume alone is not the finished serving weight.
- Count-based yields (bao, mantou, spring rolls) remain piece counts, not person-servings.
- Sauce and spice blends use batch-volume labels (cups) rather than meal-serving labels.
- The Vegetarian / Vegan Hot and Sour Soup stock-preparation sequence merits a separate method review because the list includes both water for making stock and a measured finished stock quantity. No yield was changed on this basis.
- No recipe was changed because the current yield labels remain plausible and a physical batch is not available for validation.

This review does not certify authenticity, culinary execution, food safety, or kitchen-tested yields.

### Two additional records in the 42-file inventory

The complete filename inventory identified two records not included in the initial detailed table/list above:

- **Chili Oil:** yield `about 1 cup` from 1 cup neutral oil plus aromatics and chili flakes. This is a batch-volume label, not a number of servings. Retain.
- **Soft Fried Chicken with Hot Bean Sauce:** yield `4 servings` from 500 g boneless chicken (125 g raw chicken per serving), a lighter shared stir-fry portion when served with rice. Retain.

Together with the table and remaining-record list, these entries complete the 42-file scope.
