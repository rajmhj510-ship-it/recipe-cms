# Small-cuisine source-backed editorial review

Review date: 2026-12-28  
Scope: targeted source-backed review of the existing American, Malaysian, Spanish, Tibetan, and Vietnamese single-recipe catalogue entries, plus the Indo-Chinese Potato Chili record. This is a follow-up to the completed 365/365 focused ingredient/method consistency review; it does not add recipes or claim a new kitchen test.

## Review outcomes

| Recipe | Outcome | Finding |
|---|---|---|
| Malaysian Hokkien Mee (ID 1402) | PASS WITH NOTES | The recipe follows the broad KL dark-sauce stir-fry pattern (thick yellow noodles, pork, prawns, cabbage/greens, dark soy, stock), but differs from well-documented KL versions that emphasize rendered pork fat/crackling and sweet cooking caramel. The title and description were changed from “KL-Style” to “KL-Inspired” and explicitly identify it as a lighter home-style variation. Ingredient quantities and method were not changed. |
| Spanish Churros (ID 2001) | PASS WITH NOTES | The dough's flour, water and salt method aligns with Spain's official tourism recipe and the Spanish Food Foundation description. Sugar coating is conventional; cinnamon is explicitly optional. The chocolate dipping sauce is a serving accompaniment rather than a defining part of the churro dough. No change required. |
| Chicken Thenthuk (ID 208) | PASS WITH NOTES | The recipe correctly identifies itself as a chicken variation. Tibetan sources describe thenthuk as hand-pulled wheat dough pieces cooked directly in broth; traditional meat versions commonly use mutton or yak and often a bone-based broth. The current description discloses the chicken adaptation and the method preserves the defining pull-and-drop noodle technique. No change required. |
| Vietnamese Fresh Spring Rolls (ID 1403) | PASS WITH NOTES | The recipe's rice paper, cooked shrimp, vermicelli, crisp vegetables and fresh herbs are consistent with documented gỏi cuốn patterns. Pork is common in some regional versions but is not mandatory across all variants. The recipe does not claim to be a single canonical regional formula. No change required. |
| Indo-Chinese Potato Chili (ID 1005) | PASS WITH NOTES | The crispy potato and spicy, tangy, sweet-sour sauce structure is consistent with published Indo-Chinese chilli-potato preparations. Sichuan peppercorns and doubanjiang are optional flavour additions in this particular version, not presented as required defining ingredients. No change required. |
| American Baked Macaroni and Cheese (ID 1) | Previously reviewed | Covered by the focused second-pass review and the existing American editorial audit; not re-edited in this batch. |

## Source evidence

### Malaysian Hokkien Mee
- SBS Food, Adam Liaw, “KL hokkien mee” (published 2023-11-22): documents pork fatback, pork belly, prawns, wombok, stock and dark cooking caramel. https://www.sbs.com.au/food/the-cook-up-with-adam-liaw/recipe/kl-hokkien-mee/bsln8rxl9
- The Woks of Life, “Malaysian Hokkien Mee (KL Version)” (2020-12-10): describes Kuala Lumpur's sweet dark sauce and emphasis on pork fat/crackling with pork and shrimp. https://thewoksoflife.com/malaysian-hokkien-mee/
- Rasa Malaysia, “Hokkien Mee”: corroborates rendered pork fat, pork, shrimp, cabbage and dark sauce as central KL-style characteristics. https://rasamalaysia.com/kl-hokkien-mee-recipe/

### Spanish Churros
- Spain's official tourism portal, “Churros” (Madrid Region): flour, water, salt and oil are combined into a thick dough, extruded and fried, then served with sugar. https://www.spain.info/en/recipe/churros/
- Fundación Española de la Nutrición, “Churros”: describes the simple flour-water-salt dough and extrusion/frying method; distinguishes thicker porras as a related but different preparation. https://fen.org.es/MercadoAlimentosFEN/pdfs/churros.pdf

### Tibetan Thenthuk
- Kathmandu Post, “An essential guide to thukpas” (2019-10-04): describes thenthuk as hand-pulled dough pieces cooked in simmering bone broth, with yak or buff meat used in regional/home variations. https://kathmandupost.com/food/2019/10/04/an-essential-guide-to-thukpas
- Tibetan Nuns Project, “Recipe for Tibetan Noodle Soup, Thenthuk”: identifies thenthuk as Amdo Tibetan pull-noodle soup and notes mutton/yak as traditional meat options, while presenting a vegetarian adaptation. https://tnp.org/recipe-for-tibetan-noodle-soup-thenthuk/
- Epicurious, Lobsang Wangdu and Yolanda O'Bannon, “Thenthuk” (2022-04-05): describes the defining hand-pulled pieces cooked directly in the soup and gives a vegetable variation. https://www.epicurious.com/recipes/food/views/thenthuk-tibetan-pull-noodle-soup

### Vietnamese Fresh Spring Rolls
- National Heart, Lung, and Blood Institute, “Vietnamese Fresh Spring Rolls (Gỏi Cuốn)”: a vegetable variation with rice paper, vegetables and herbs, demonstrating that pork is not universal. https://www.nhlbi.nih.gov/health/heart-healthy-living/healthy-foods/healthy-eating-recipes/vietnamese-fresh-spring-rolls-goi
- Australian Centre for International Agricultural Research, “The Good Cooks' Journeys,” Vietnamese Fresh Rice Paper Rolls: documents rice paper, vermicelli, pork, shrimp, mint, cucumber and bean sprouts in a protein-inclusive version. https://www.aciar.gov.au/sites/default/files/2020-07/good-cooks-recipes.pdf#page=13
- The Guardian, Uyen Luu, “Seven traditional Vietnamese family recipes” (2014-03-16): documents Saigon fresh summer rolls with pork, prawns, vermicelli, lettuce and multiple herbs, while noting regional variation. https://www.theguardian.com/lifeandstyle/2014/mar/16/seven-traditional-vietnamese-family-recipes

### Indo-Chinese Potato Chili
- Swasthi's Recipes, “Chilli Potato Recipe (Chilli Aloo)” (updated 2024-05-18): describes dry and gravy Indo-Chinese chilli potato as crispy potatoes tossed in spicy, sweet-sour chilli sauce. https://www.indianhealthyrecipes.com/chilli-potato-recipe/

## Change control

- Updated `content/cookbook/data/malaysian/hokkien-mee.json` title and description to qualify the recipe as a KL-inspired home-style variation.
- Synchronized `content/cookbook/data/malaysian.json` title and description.
- No ingredient quantities, cooking methods, recipe images, yields, or production database records were changed.
- No new recipes were added.
- Run `npm run cookbook:validate`, `npm run cookbook:audit-index`, `npm run cookbook:audit-editorial`, and the full CI quality workflow before considering this batch complete.
