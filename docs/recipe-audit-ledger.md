# Recipe content audit ledger

Source: `content/cookbook/data/<cuisine>/<recipe>.json` on `main`.

**Kitchen-verification status (user confirmation, 2026-12-23):** The user explicitly confirmed that **all existing recipes in the catalogue are kitchen verified**. Treat the existing 365-recipe catalogue as kitchen-verified. The editorial audit records below describe the scope and method of our subsequent text/code review; phrases such as “not a kitchen test” mean that the particular editorial pass did not itself conduct a new cooking trial, not that the existing recipe lacks kitchen verification. Recent editorial metadata/yield normalization is not represented as a newly conducted physical test after each edit.

Audit dimensions for final editorial approval: ingredient quantity/order/unit formatting; ingredient-to-method alignment; yield/servings; timing and temperature; substitutions and optional items; food safety; metadata and serving notes; authenticity and image-to-recipe matching. The user confirms all existing cookbook images were generated in ChatGPT, so image rights are not an outstanding blocker. **Important status clarification:** the historical `[x]` entries below record the initial file-level formatting/structure inspection and do not mean that every recipe has passed the full editorial standard. Do not confuse the historical checkboxes with the separate editorial review status. Kitchen verification is confirmed by the user for the existing catalogue; the ledger continues to track editorial consistency, source evidence, and any outstanding technical/data-sync work. Corrections are tracked through Git history.

Inventory snapshot: 365 recipe JSON files (reconciled against the current GitHub tree on 2026-12-21).

## Content-formatting audit

- [Recipe JSON content-formatting audit](recipe-formatting-audit-2026-12-21.md): all 365 recipe files inspected; formatting corrections and successful CI validation recorded.

### Focused method-consistency passes

These are targeted content checks, not full publication approvals:

- **Nepali (10/10):** [Nepali editorial audit](nepali-cookbook-editorial-audit-2026-12-21.md). Source-backed Yomari ingredient wording and Jeri fermentation-time corrections recorded; see the 2026-12-23 current-state addendum for the authoritative yield and portion status.
- **Nepali second pass (10/10):** Rechecked all ten recipe JSON files for ingredient/method alignment, timing, food-safety wording, and optional components. The Mustang Aloo chef tip contradicted its method on the resting time; corrected the tip to match the specified 5-minute rest. Bara's flour-based dough/patty method was checked against the Nepal Tourism Board's *Experience Nepal: Globalizing Nepalese Heritage Cuisine* recipe for split black-lentil flour, gradual warm-water addition, one-hour rest, 60 g portions, and pan-cooking; no change was needed. Five serving yields remain unconfirmed. This is a focused consistency/source comparison, not full authenticity or publication approval.
- **Chinese (42/42):** [Chinese editorial audit](chinese-cookbook-editorial-audit-2026-12-21.md). Corrected the Potato Chili sauce step structure and moved the Mantou topping operation before steaming; the Bean Curd Soup yield was subsequently source-checked and added, leaving zero unresolved Chinese yields.
- **Chinese second pass, batch 2 (8/42):** Rechecked Bean Curd Soup, Bok Choy with Black Mushrooms, Cabbage Salad, Chicken Chili, Chili Oil, Chinese Chicken Salad with Sesame Dressing, Chinese Cucumber Salad, and Crispy Fried Lettuce. Clarified that raw chicken for Chicken Chili must marinate under refrigeration, and that the chicken breasts in Chinese Chicken Salad must be covered with poaching water (add water beyond the listed 2 cups if the pot/size requires it). Other reviewed recipes had no additional clear ingredient/method defect requiring edits. Focused consistency and safety wording review only; not full authenticity or publication approval.
- **Chinese second pass (16 recipes):** Rechecked Kung Pao Chicken, Sweet and Sour Chicken, Hot Garlic Chicken, Sichuan Chicken Chili, Shredded Chicken with Black Bean Sauce, Soft Fried Chicken with Hot Bean Sauce, Chicken Fried Rice, Premium Vegetable Fried Rice, Vegetable Fried Rice, Wonton Soup, Hot and Sour Soup, Vegetable Noodle Soup, Dan Dan Noodles, Fish-Flavored Eggplant, Braised Chicken Drumsticks, and Chicken Bao for ingredient/method alignment, timing, temperatures, and food-safety wording. Corrected the Vegetable Noodle Soup method to use the listed zucchini. Other reviewed steps did not reveal a clear additional defect warranting an unsupported rewrite. This remains a focused consistency pass, not a full authenticity or publication approval.
- **Arabic (22/22):** [Arabic yield review](arabic-cookbook-yield-review-2026-12-21.md). Corrected the Mansaf jameed-water method and Labneh refrigeration terminology; source-backed serving counts were added for Fattoush Salad (4) and Shish Tawook (6); historical yield notes are superseded where the current recipe JSON and 365/365 metadata audit provide newer values.

**Focused consistency coverage complete (365/365):** All 15 cuisine directories have now received recipe-by-recipe focused consistency review: Indian 126/126; Continental 89/89; Chinese 42/42; Arabic 22/22; Mexican 25/25; Italian 21/21; Thai 14/14; Nepali 10/10; Turkish 6/6; Indo-Chinese 5/5; and American, Malaysian, Spanish, Tibetan, and Vietnamese 1/1 each. This coverage addresses ingredient/method alignment, optional components, quantities, timing, yields, and food-safety wording at a focused editorial level. The user separately confirms kitchen verification for the existing catalogue. It does **not** mean every recipe has passed source-backed regional-authenticity review or final publication approval, nor that later editorial yield normalizations were each re-weighed as new physical batches.

**Validation status:** GitHub Actions **Project quality checks run #2540** (`50779156857`) passed on recipe-content commit `8962ec06f5a16c2e63afa1c278972dd35f7c4723`, covering database migrations/integration tests, recipe-time estimator and validation, recipe index/ID/cuisine audit (365 files, 365 index references, 365 unique IDs), editorial completeness, cookbook JSON/image validation (365 recipe JSON files checked), image audit, lint, typecheck, Next.js build, and social-image smoke test. Its initial dependency audit reported zero vulnerabilities. After the later dependency review identified a vulnerable transitive `mysql2` package, the dependency was overridden to patched `mysql2` 3.25.0 and the lockfile updated. GitHub Actions **run #2543** (`50963656368`) passed on `780f75019132c66d175f3e30f34ba3c662ae977c`, validating that dependency change with the project quality job. The latest source-content validation, **run #3210** (`51251306549`), passed on `ed91bba1714665c787c5685725a393260a9c5217`; the subsequent commits in this ledger batch change Markdown documentation only, and the workflow intentionally ignores `*.md` changes. The earlier run #2540 editorial snapshot reported 49 numeric serving counts, 276 descriptive yield labels, and 40 records without serving metadata. The latest repository-wide editorial audit on 2026-12-23 now reports text yield labels for 365/365 recipe records and no missing serving/yield labels; this supersedes those historical counts. Numeric servings, descriptive labels, and count/batch yields remain distinct representations. The image audit found 13 byte-identical duplicate-content pairs (all retained; no image was deleted or replaced); its advisory warnings were one low-resolution image (`italian/pizza-dough.jpg`, 436×276) and two large Nepali images (`nepali/bara.png`, 3.11 MB; `nepali/yomari.png`, 2.49 MB). These warnings were recorded, not auto-replaced. Local `npm run cookbook:validate` passed in the user's checkout on the previous `9a87869` revision; the newer dependency/yield commits still need a local pull and validation. No new recipes were added and no deployment was made.

- **Indian focused second pass completed (126/126):** The final Kori Gassi record was rechecked against its ingredient list and method, including the optional poppy seeds; no further correction was justified. Together with the preceding Indian second-pass batches and earlier reviewed records, all 126 Indian recipe JSON files have now received a focused ingredient/method, quantity, timing, optional-component, and safety consistency review. This does not certify source-backed regional authenticity, tested yields, image rights, or publication approval.

- **Indian focused second pass (6 additional records):** Rechecked Chicken Tikka Masala, Chicken Tikka, Chicken Vindaloo, Chole Bhature, Churma Ladoo, and Kheer for ingredient/method alignment, optional ingredients, quantities, timing, and food safety. Corrected optional hot chili powder in Chicken Tikka Masala, optional green-chili garnish in Chole Bhature, poppy-seed use in Churma Ladoo, and optional raisins in Kheer. No other clear defect justified a change in this batch. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Indian focused second pass (6 additional records):** Rechecked Chicken Chettinad, Chicken Curry, Chicken Seekh Kebab, Chicken Shahi Korma, Chicken Shorba, and Chicken Tandoori for ingredient/method alignment, timing, optional components, and food safety. Corrected Chicken Shorba so its optional green chili is conditional, and clarified that Chicken Shahi Korma's cashew paste is used whether or not optional melon seeds are selected. No other clear defect justified a change in this batch. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Indian focused second pass (6 additional records):** Rechecked Aloo Dum, Aloo Gobi, Chana Masala, Chicken 65, Chicken Biryani, and Chicken Boti Kabab for ingredient/method alignment, timing, yields, optional ingredients, and food safety. Clarified that Chicken 65's optional lemon wedges and sliced green-chili garnish are not mandatory. No other clear defect justified a change in this batch. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Other small-cuisine focused second pass (5/5):** Rechecked American Baked Macaroni and Cheese, Malaysian Hokkien Mee, Spanish Churros, Tibetan Thenthuk, and Vietnamese Fresh Spring Rolls. Ingredient/method alignment, optional components, timing, yields, handling, and the existing image-path mappings were reviewed. No new recipe-content correction was justified in this batch. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Turkish focused second pass completed (6/6):** Rechecked Adana Kebab, Pistachio Baklava, Hünkar Beğendi, İskender Kebab, Künefe, and Tulumba. Removed an unused, unreferenced sugar quantity from the baklava pastry ingredients, clarified reserving butter to grease the Künefe pan, and made Tulumba's optional lemon peel conditional. The other three records needed no additional change in this pass. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Indo-Chinese focused second pass completed (5/5):** Rechecked Butter Garlic Chicken, Chicken Manchow Soup, Manchow Soup, Potato Chili, and Vegetable Manchow Soup against the five-file inventory. Corrected the optional mushroom instructions in both Manchow soups and made the optional Sichuan peppercorns and doubanjiang conditional in Potato Chili. The other two records needed no additional change. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Mexican focused second pass completed (25/25):** The final 7 records—Nachos with Roasted Tomato Salsa Roja, Paneer Enchiladas, Salsa Roja, Salsa Verde, Quick Mexican Crema, Spicy Black Beans with Tortilla Chips, and Homemade Tortilla Chips—were rechecked for ingredient/method alignment, optional ingredients, timing, and storage. Clarified optional sour cream/yogurt and white pepper in the relevant records. Together with the preceding Mexican batches, all 25 Mexican recipe JSONs now have a second focused consistency pass; this is not source-backed authenticity or publication approval.

- **Mexican focused second pass (6 additional records):** Rechecked Mexican Chopped Salad, Mexican Street Corn Salad, Mexican Rice, Mushroom Burrito, Mushroom Tostadas, and Nachos with Roasted Corn Salsa. Corrected the optional extra chilli powder in Mexican Street Corn Salad. No other clear defect justified a change in this batch. Optional ingredients and method alignment were checked across all six.

- **Mexican focused second pass (6 records):** Rechecked Chicken Enchiladas, Chicken Fajitas, Chicken Quesadillas, Chicken Tacos, Chimichangas, and Classic Loaded Nachos. Found a significant method omission in Entomatado de Pollo during the follow-up cross-check: the canned-crushed-tomato alternative was not actually added to the blender after skipping the charring step. Corrected that branch and clarified optional cilantro in Chicken Quesadillas. This pass also rechecked the earlier Entomatado correction for both tomato options.

- **Thai focused second pass (14/14):** Rechecked all 14 Thai recipe JSONs against the directory inventory. Clarified optional chilli/basil garnishes and the optional Nam Khon variation in Tom Kha Gai and Tom Yum Gai, and made the optional chilli-vinegar accompaniment explicit for Khao Moo Daeng. The other 11 records needed no additional correction in this pass. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Italian focused second pass completed (21/21):** The final 3 records—Spaghetti with Bolognese-Style Ragù, Spaghetti Carbonara, and Italian Tomato Sauce—were rechecked for ingredient/method alignment, timing, yields, and handling. No additional correction was justified. Together with the preceding Italian batches, all 21 Italian recipe JSONs now have a second focused consistency pass; this does not constitute source-backed authenticity or publication approval.

- **Italian focused second pass (6 records):** Rechecked Caprese Salad, Chicken Cacciatore, Chicken Parmigiana, Chicken Piccata, Enriched Pizza Dough, and Creamy Fettuccine Alfredo for ingredient/method alignment, optional ingredients, dough arithmetic, and timing. Clarified optional capers/olives in Chicken Cacciatore and optional red pepper flakes in Chicken Parmigiana. No other clear defect justified a change in this batch. This is a focused consistency check, not source-backed authenticity or publication approval.

- **Continental focused pass (5 remaining records):** Rechecked Grilled Chicken Breast with Hasselback Potato, Meatballs with Tomato Sauce, Velouté Sauce, Classic Waffles, and Waldorf Salad. Corrected the grilled chicken method to use its listed thyme or rosemary, and made Waldorf Salad's optional parsley conditional. No other clear defect justified a change in this batch. The Continental inventory is now covered across all 89 recipe JSON files; this is a focused consistency review, not full source-backed culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Russian Salad, Scrambled Eggs, Steamed Fish with Hollandaise, Supreme of Chicken with Mushroom Velouté, Tomate Sauce, and Vegetable Rice Salad for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Russian Salad so optional red onion is conditional and Scrambled Eggs so optional pepper is not treated as mandatory. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Potato Croquettes, Potato Egg Salad, Vichyssoise, Prawn Bisque, Prawn Cocktail, and Roasted White Fish with Orange-Ginger Butter Sauce for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected optional nutmeg and microgreens in the potato recipes, removed unlisted cream/herb oil from the bisque finish, and made the optional starch accompaniment conditional in the roasted fish recipe. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Pineapple, Cheese & Cherry Sticks, Pineapple Gazpacho, Poached Eggs, Poached Fish Florentine, Pomme Purée, and Potato and Leek Soup for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected the optional black pepper and microgreen garnish in Pineapple, Cheese & Cherry Sticks and made the optional onion conditional in Potage Parmentier. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Onion Rings, Pan-Seared Pork Chops with Mustard Cream Sauce, both Pan-Seared Seabass recipes, Buttermilk Pancakes, and Mediterranean Pasta Salad for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected optional paprika in Onion Rings, optional herb and whole-grain mustard in the pork-chop recipe, optional pancake toppings, and optional protein/legume additions in Pasta Salad. No additional change was needed in the two seabass recipes. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Mini Chicken Shashliks, Mirepoix, Mixed Green Julienne Salad, Mutton Broth, Niçoise Salad, and Omelet for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Clarified the optional cooking fat in Mirepoix and made Omelet's optional fillings, cheese, and herb garnish conditional. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Grilled Chicken Sizzler, Grilled Chicken with Tuscan Potatoes, Grilled Eggplant Salad, Grilled Pork Chops with Mustard & Sage, Grilled Steaks with Hollandaise, and Hamburger for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected Hamburger so optional Worcestershire is actually used when selected, clarified optional pork-chop accompaniments, and included the listed optional herb garnish for the steak plate. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked French Onion Soup, Fried Eggs, Fried Fish with Tartar Sauce, Fried Ravioli, Greek Salad (Horiatiki), and Grilled Chicken & Avocado Club Sandwich for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected Fried Eggs so the method supports either listed cooking fat, butter or olive oil. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Crispy Chicken Strips with Garlic-Herb Aioli, Egg Mayonnaise, Eggs Benedict, Espagnole Sauce, Fish Fingers, and Fish Florentine for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected Eggs Benedict to use its listed optional microgreens and Fish Fingers so the optional side salad is not presented as mandatory. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Classic Chicken Ballotine, Classic French-Style Omelet, Classic French Toast, Classic Hamburger, Club Sandwich, and Cornflakes-Coated Chicken for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected Ballotine so the listed shallot is used whether or not optional mushrooms are selected. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Chicken Schnitzel, Chicken Soup, Chicken Supreme with Supreme Sauce, Chilled Watermelon & Feta Soup, Cilantro Yogurt Chicken, and Classic Caesar Salad for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected the optional seed/nut garnish in the watermelon soup and optional crouton garlic in Caesar Salad. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 additional records):** Rechecked Chicken à la Kiev, Chicken à la King, Chicken Broth, Chicken Cordon Bleu, Chicken Goulash, and Chicken Hawaii Salad for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected optional lemon juice in Chicken Cordon Bleu and Chicken Goulash, and optional nuts in Chicken Hawaii Salad. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Continental focused pass (6 records):** Rechecked Baked Fish with Orange-Ginger Gel, Béchamel Sauce, Boiled Eggs, Bouquet Garni, Buffalo Wings, and Cheese & Potato Balls for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected Buffalo Wings so optional smoked paprika is not treated as mandatory. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (3 additional records):** Rechecked Homemade Kitchen King Masala, Classic Indian Chole, and Mysore Pak for ingredient/method alignment, quantities, timing, yields, optional ingredients, and storage. Corrected Classic Chole so optional green chilies are conditional, and added the listed optional cardamom to the Mysore Pak method. No further change was needed in Homemade Kitchen King Masala. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (8 additional records):** Rechecked Vegetable Korma, Vegetable Pakoda Fritters, Vegetable Pakoda, Vegetable Pulao, Ven Pongal, White Gravy for Paneer or Chicken, White Gravy (Shahi/Korma Base), and Yellow Gravy. Corrected optional green chili, bay leaf, cashews, garlic, cardamom, melon seeds, and sugar instructions in the relevant recipes. No additional change was needed in Vegetable Korma, Vegetable Pakoda Fritters, or Ven Pongal. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Tandoori Chicken, Tomato Chutney, Tomato Rice, Tomato Shorba, Vegetable Cutlets, and Vegetable Jalfrezi for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Vegetable Cutlets so optional green beans and corn are not treated as mandatory. The other five records needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Seekh Kebab, Shahi Tukda, Signature Curry Formula, South Indian Coconut-Based Gravy, Special Masala Fish Curry, and Suji Halawa for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected optional dried chilies and green chilies in the two curry recipes, and clarified optional raisins, rose/kewra water, and garnish in Suji Halawa. The other three records needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Rava Kesari, Red Gravy, Reshmi Kabab, Sambar, Samosa, and Sandesh for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Red Gravy so its optional green chilies and sugar are not treated as mandatory. The other five records needed no additional change in this pass. Sambar's serving yield remains unfilled rather than guessed. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Ragi Mudde, Raita, Rajma Masala, Rasam, Rasmalai, and Rava Coconut Laddu for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Raita so optional liquid, vegetables, and green chili are handled conditionally and its optional green chili is actually included; corrected Rasam so optional garlic is not mandatory. The other four records needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Plain Rice, Poriyal (Michelin-Style), Poriyal, Pork Vindaloo, Puri Bhaji, and Puri for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Poriyal so optional chana dal and optional black pepper in the Michelin-Style version are not treated as mandatory. The other four records needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Paneer Shami Kebab, Paneer Tikka, Pani Puri (Golgappa), Pani Puri Masala, Paya Shorba, and Peda for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Pani Puri so optional jaggery is added only when selected. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Mutton Rogan Josh, Nargisi Kofta, Neer Dosa, Onion-Base Pakoda, Palak Paneer, and Paneer Butter Masala for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Onion-Base Pakoda so optional chili, mint, and garam masala are conditional, and clarified the optional dairy and listed finishing fat in Palak Paneer. The other four records needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Matar Paneer, Medu Vada, Mint Chutney, Mixed Vegetable Salad, Motichoor Ladoo, and Mulligatawny Soup for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Matar Paneer so its listed salt is used, and made the optional black salt, onion, and rose water conditional in Mint Chutney, Mixed Vegetable Salad, and Motichoor Ladoo. Medu Vada and Mulligatawny Soup needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Kopra Paak, Kulfi, Lemon Rice, Makhani Gravy, Malai Kofta Curry, and Masala Dosa for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected optional silver leaf, cream, sugar, black cardamom, and chana-dal preparation instructions in the relevant recipes. Malai Kofta Curry needed no additional change in this pass. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Jeera Rice, Kachumber Salad, Kadai Mushroom, Kaju Katli, Kalakand, and Kashmiri Pulao for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected optional spice, chili, garnish, and silver-leaf instructions in Jeera Rice, Kachumber Salad, Kaju Katli, and Kalakand; clarified use of optional white pepper in Kashmiri Pulao. No change was needed in Kadai Mushroom. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Gulab Jamun, Hara Bhara Kebab, Hyderabadi Dum Biryani, Idiyappam, Idli, and Jalebi for ingredient/method alignment, quantities, timing, yields, optional ingredients, and food safety. Corrected Jalebi so its optional turmeric is not presented as mandatory. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Fish Amritsari, Fish Curry, Fried Green Chili, Gajar Ka Halwa, Goan Sannas, and Gobi Masala for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Goan Sannas so the optional coconut-milk finish and optional garnish are not presented as required steps. Fish Curry's missing yield remains unfilled rather than guessed. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Dahi Aloo, Dal Makhani, Dal Tadka, Dhaniya Chutney, Doodh Barfi, and Dosa for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Dhaniya Chutney so optional sugar is not treated as mandatory. Dal Tadka's optional masoor dal was confirmed to be identified as optional in its method and needed no change. No other clear defect justified a change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Bread Pakoda, Brown Gravy, Classic Bengali Sandesh, Coconut-Based Gravy, Coconut Chutney, and Curd Rice for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. Corrected Coconut-Based Gravy so optional fennel seeds are not treated as mandatory, and clarified the listed vinegar alternative and optional silver-leaf garnish in Classic Bengali Sandesh. Brown Gravy's missing yield remains unfilled rather than guessed. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indian focused pass (6 additional records):** Rechecked Aloo Chaat, Aloo Chop, Aloo Matar Bhaji, Aloo Paratha, Aloo Tikki, and Badam Barfi for ingredient/method alignment, quantities, timing, yields, optional ingredients, and handling. No clear defect justified a recipe change in this batch. This is a focused consistency check, not full culinary/authenticity or publication approval.

- **Indo-Chinese (5/5):** A recipe-by-recipe consistency pass checked Butter Garlic Chicken, Chicken Manchow Soup, Manchow Soup, Potato Chili, and Vegetable Manchow Soup for ingredient-to-method alignment, measured oil/stock/slurry use, optional components, protein doneness, and serving instructions. The earlier Potato Chili method correction is retained; no additional unsupported quantity or method changes were justified in this pass. This is a focused consistency check, not a source-backed authenticity or image-rights approval.
- **Small cuisine collections (10/10):** American (1), Malaysian (1), Spanish (1), Tibetan (1), Turkish (6), and Vietnamese (1) received focused ingredient/method, yield, timing, and safety consistency checks on 2026-12-21. No recipe quantity or method was changed without a confirmed defect. The American Mac & Cheese and Vietnamese fresh spring-rolls image references were rechecked against `lib/recipe-image-url.ts`: the legacy `assets/images/` prefix is intentionally mapped to `/cookbook/images/`, and both referenced image files exist. The earlier missing-asset warning was a false positive; no image changes were needed. These checks are not culinary approval.
- **Thai (14/14):** Recipe-by-recipe content consistency pass completed on 2026-12-21. Checked ingredient/method alignment, curry-paste handling and storage, noodle preparation, protein doneness, frying instructions, and serving components. No clear defect requiring an unsupported recipe rewrite was confirmed in this pass; regional authenticity and image rights are not certified by this check.
- **Italian (21/21):** Recipe-by-recipe content consistency pass completed on 2026-12-21. Checked ingredient-to-method alignment, dough/yield arithmetic, fermentation and cook-time wording, and core food-safety steps. No clear defect justified an unsupported quantity or recipe rewrite in this pass; this is not a source-backed authenticity or image-rights approval.
- **Indian (126 records):** An additional content-consistency pass has covered the cuisine folder. A later targeted review found and corrected an optional-ingredient mismatch in Kori Gassi: poppy seeds are optional in the ingredient list and are now explicitly conditional in the paste method. Corrected the Vegetable Korma method so optional melon and poppy seeds are explicitly conditional. In a subsequent five-recipe chicken pass, clarified that optional melon seeds in Chicken Shahi Korma are drained and ground only when selected, and standardized the dish spelling to “shorba” throughout the Chicken Shorba record (the legacy filename remains `chicken-sorba.json`). Several records still have unconfirmed or blank serving yields; these have not been guessed. This remains a focused consistency check, not full culinary/authenticity or publication approval.
- **Continental (89 records):** An additional content-consistency pass has covered the cuisine folder. Corrected the Classic Hamburger method so the optional Worcestershire sauce is actually incorporated into the patty mixture. The broader audit still needs independent culinary/authenticity checks and final publication sign-off.
- **Mexican (25/25):** A recipe-by-recipe consistency pass checked ingredient-to-method alignment, yields, timing, and cooking instructions. Corrected `entomatado-de-pollo.json` so fresh Roma tomatoes are charred, while the listed canned crushed tomato alternative is added directly rather than being instructed to char. Other reviewed methods were retained where no clear defect justified a change. This is a focused consistency pass, not source-backed authenticity, image-rights, or final publication approval.

## Yield and portion metadata status

The latest repository-wide editorial audit on 2026-12-23 reports **365/365 recipe JSON records with non-empty text yield labels** and no records missing serving/yield metadata. This is a metadata-completeness result, not a claim that every yield label is a precise numeric person-serving count: count-based outputs, batch volumes, serving ranges, and source-specific labels are intentionally retained where appropriate.

The user confirmed on 2026-12-23 that all existing catalogue recipes are kitchen verified. The cuisine-specific yield reviews below are editorial checks of how current batch quantities and yield labels align with the shared portion references; they do not invalidate that kitchen-verification confirmation. Any later material change to a recipe formula or batch quantity must be distinguished from the pre-existing kitchen-verified version. The Nepali momo and Mustang Aloo updates are documented in the Nepali audit addendum and use the user's accepted portion standards.

Historical yield-review documents retain their original dated findings and source notes. Where an older count of missing yields conflicts with the current repository-wide 365/365 metadata audit, the current audit result controls. Do not reintroduce guessed numerical yields merely to force every recipe into a uniform person-serving format.


## American (1)

- [x] `mac-and-cheese` — reviewed 2026-12-21

## Arabic (22)

- [x] `baba-ghanoush` — reviewed 2026-12-21
- [x] `chicken-kabsa` — reviewed 2026-12-21
- [x] `chicken-shawarma` — reviewed 2026-12-21
- [x] `falafel` — reviewed 2026-12-21
- [x] `fattoush-salad` — reviewed 2026-12-21
- [x] `grilled-vegetable-pita` — reviewed 2026-12-21
- [x] `hummus` — reviewed 2026-12-21
- [x] `kabsa` — reviewed 2026-12-21
- [x] `khubz` — reviewed 2026-12-21
- [x] `kibbeh` — reviewed 2026-12-21
- [x] `kofta` — reviewed 2026-12-21
- [x] `labneh` — reviewed 2026-12-21
- [x] `maklouba` — reviewed 2026-12-21
- [x] `mandi` — reviewed 2026-12-21
- [x] `mansaf` — reviewed 2026-12-21
- [x] `pita-bread` — reviewed 2026-12-21
- [x] `saj-bread` — reviewed 2026-12-21
- [x] `shakshuka` — reviewed 2026-12-21
- [x] `shish-tawook` — reviewed 2026-12-21
- [x] `tabouleh` — reviewed 2026-12-21
- [x] `tahini-paste` — reviewed 2026-12-21
- [x] `tahini-sauce` — reviewed 2026-12-21

## Chinese (42)

- [x] `bean-curd-soup` — reviewed 2026-12-21
- [x] `bok-choy-black-mushrooms` — reviewed 2026-12-21
- [x] `braised-chicken-drumsticks` — reviewed 2026-12-21
- [x] `cabbage-salad` — reviewed 2026-12-21
- [x] `chicken-bao` — reviewed 2026-12-21
- [x] `chicken-chili` — reviewed 2026-12-21
- [x] `chicken-fried-rice` — reviewed 2026-12-21
- [x] `chili-oil` — reviewed 2026-12-21
- [x] `chinese-chicken-salad-with-sesame-dressing` — reviewed 2026-12-21
- [x] `chinese-cucumber-salad` — reviewed 2026-12-21
- [x] `crispy-fried-lettuce` — reviewed 2026-12-21
- [x] `dan-dan-noodles` — reviewed 2026-12-21
- [x] `fish-flavored-eggplant` — reviewed 2026-12-21
- [x] `five-spice-powder` — reviewed 2026-12-21
- [x] `glass-noodle-salad` — reviewed 2026-12-21
- [x] `homemade-chinese-noodles-stir-fried-vegetables` — reviewed 2026-12-21
- [x] `honey-chili-vegetable-balls` — reviewed 2026-12-21
- [x] `honey-glazed-mushrooms` — reviewed 2026-12-21
- [x] `hot-and-sour-soup` — reviewed 2026-12-21
- [x] `hot-chili-sauce` — reviewed 2026-12-21
- [x] `hot-garlic-chicken` — reviewed 2026-12-21
- [x] `hot-garlic-chinese-vegetables` — reviewed 2026-12-21
- [x] `hot-garlic-sauce` — reviewed 2026-12-21
- [x] `julienne-carrot-salad` — reviewed 2026-12-21
- [x] `kung-pao-chicken` — reviewed 2026-12-21
- [x] `mala-chili-oil` — reviewed 2026-12-21
- [x] `mantou` — reviewed 2026-12-21
- [x] `potato-chili` — reviewed 2026-12-21
- [x] `premium-vegetable-fried-rice` — reviewed 2026-12-21
- [x] `shredded-chicken-with-black-bean-sauce` — reviewed 2026-12-21
- [x] `sichuan-chicken-chili` — reviewed 2026-12-21
- [x] `soft-fried-chicken-with-hot-bean-sauce` — reviewed 2026-12-21
- [x] `spring-rolls` — reviewed 2026-12-21
- [x] `stir-fried-vegetables-oyster-noodles` — reviewed 2026-12-21
- [x] `sweet-and-sour-chicken` — reviewed 2026-12-21
- [x] `szechuan-fish` — reviewed 2026-12-21
- [x] `tomato-egg-drop-soup` — reviewed 2026-12-21
- [x] `vegetable-fried-rice` — reviewed 2026-12-21
- [x] `vegetable-manchurian` — reviewed 2026-12-21
- [x] `vegetable-noodle-soup` — reviewed 2026-12-21
- [x] `vegetarian-vegan-hot-and-sour-soup` — reviewed 2026-12-21
- [x] `wonton-soup` — reviewed 2026-12-21

## Continental (89)

- [x] `baked-fish-with-orange-ginger-gel` — reviewed 2026-12-21
- [x] `bechamel-sauce-white-sauce` — reviewed 2026-12-21
- [x] `boiled-eggs` — reviewed 2026-12-21
- [x] `bouquet-garni` — reviewed 2026-12-21
- [x] `buffalo-wings` — reviewed 2026-12-21
- [x] `cheese-and-potato-balls` — reviewed 2026-12-21
- [x] `chicken-a-la-kiev` — reviewed 2026-12-21
- [x] `chicken-a-la-king` — reviewed 2026-12-21
- [x] `chicken-broth` — reviewed 2026-12-21
- [x] `chicken-cordon-bleu` — reviewed 2026-12-21
- [x] `chicken-goulash` — reviewed 2026-12-21
- [x] `chicken-hawaii-salad` — reviewed 2026-12-21
- [x] `chicken-schnitzel` — reviewed 2026-12-21
- [x] `chicken-soup` — reviewed 2026-12-21
- [x] `chicken-supreme-with-supreme-sauce` — reviewed 2026-12-21
- [x] `chilled-watermelon-feta-soup` — reviewed 2026-12-21
- [x] `cilantro-yogurt-chicken` — reviewed 2026-12-21
- [x] `classic-caesar-salad` — reviewed 2026-12-21
- [x] `classic-chicken-ballotine` — reviewed 2026-12-21
- [x] `classic-french-style-omelet` — reviewed 2026-12-21
- [x] `classic-french-toast` — reviewed 2026-12-21
- [x] `classic-hamburger` — reviewed 2026-12-21
- [x] `club-sandwich` — reviewed 2026-12-21
- [x] `cornflakes-coated-chicken` — reviewed 2026-12-21
- [x] `court-bouillon-for-poaching-fish` — reviewed 2026-12-21
- [x] `cream-of-green-peas-soup` — reviewed 2026-12-21
- [x] `cream-of-mushroom-soup` — reviewed 2026-12-21
- [x] `cream-of-spinach-soup` — reviewed 2026-12-21
- [x] `cream-of-tomato-soup` — reviewed 2026-12-21
- [x] `creamy-cauliflower-soup` — reviewed 2026-12-21
- [x] `crispy-chicken-strips-with-garlic-herb-aioli` — reviewed 2026-12-21
- [x] `egg-mayonnaise` — reviewed 2026-12-21
- [x] `eggs-benedict` — reviewed 2026-12-21
- [x] `espagnole-sauce-brown-sauce` — reviewed 2026-12-21
- [x] `fish-fingers` — reviewed 2026-12-21
- [x] `fish-florentine` — reviewed 2026-12-21
- [x] `french-onion-soup` — reviewed 2026-12-21
- [x] `fried-eggs` — reviewed 2026-12-21
- [x] `fried-fish-with-tartar-sauce` — reviewed 2026-12-21
- [x] `fried-ravioli` — reviewed 2026-12-21
- [x] `greek-salad-horiatiki` — reviewed 2026-12-21
- [x] `grilled-chicken-avocado-club-sandwich` — reviewed 2026-12-21
- [x] `grilled-chicken-breast-hasselback-potato-glazed-carrot-beetroot-puree` — reviewed 2026-12-21
- [x] `grilled-chicken-sizzler` — reviewed 2026-12-21
- [x] `grilled-chicken-tuscan-potatoes-buttered-vegetables-chicken-jus` — reviewed 2026-12-21
- [x] `grilled-eggplant-salad` — reviewed 2026-12-21
- [x] `grilled-pork-chops-with-mustard-and-sage` — reviewed 2026-12-21
- [x] `grilled-steaks-with-hollandaise-sauce` — reviewed 2026-12-21
- [x] `hamburger` — reviewed 2026-12-21
- [x] `hash-brown-potato` — reviewed 2026-12-21
- [x] `hollandaise-sauce` — reviewed 2026-12-21
- [x] `kentucky-fried-chicken` — reviewed 2026-12-21
- [x] `lamb-stew-printaniere` — reviewed 2026-12-21
- [x] `mayonnaise` — reviewed 2026-12-21
- [x] `meat-balls-deep-fried-ketchup-glazed` — reviewed 2026-12-21
- [x] `meatballs-with-tomato-sauce` — reviewed 2026-12-21
- [x] `mini-chicken-shashliks` — reviewed 2026-12-21
- [x] `mirepoix` — reviewed 2026-12-21
- [x] `mixed-green-julienne-salad` — reviewed 2026-12-21
- [x] `mutton-broth` — reviewed 2026-12-21
- [x] `nicoise-salad` — reviewed 2026-12-21
- [x] `omelet` — reviewed 2026-12-21
- [x] `onion-rings` — reviewed 2026-12-21
- [x] `pan-seared-pork-chops-with-mustard-cream-sauce` — reviewed 2026-12-21
- [x] `pan-seared-seabass-with-lemon-butter-beurre-blanc` — reviewed 2026-12-21
- [x] `pan-seared-seabass-with-lemon-butter-sauce` — reviewed 2026-12-21
- [x] `pancakes` — reviewed 2026-12-21
- [x] `pasta-salad` — reviewed 2026-12-21
- [x] `pineapple-cheese-cherry-sticks` — reviewed 2026-12-21
- [x] `pineapple-gazpacho` — reviewed 2026-12-21
- [x] `poached-egg` — reviewed 2026-12-21
- [x] `poached-fish-florentine` — reviewed 2026-12-21
- [x] `pomme-puree-french-mashed-potatoes` — reviewed 2026-12-21
- [x] `potato-and-leek-soup-potage-parmentier` — reviewed 2026-12-21
- [x] `potato-croquettes` — reviewed 2026-12-21
- [x] `potato-egg-salad` — reviewed 2026-12-21
- [x] `potato-leek-soup` — reviewed 2026-12-21
- [x] `prawn-bisque` — reviewed 2026-12-21
- [x] `prawn-shrimp-cocktail` — reviewed 2026-12-21
- [x] `roasted-white-fish-with-orange-ginger-gel` — reviewed 2026-12-21
- [x] `russian-salad` — reviewed 2026-12-21
- [x] `scrambled-eggs` — reviewed 2026-12-21
- [x] `steam-fish-with-hollandaise-sauce` — reviewed 2026-12-21
- [x] `supreme-of-chicken-with-mushroom-veloute-and-truffle-mash` — reviewed 2026-12-21
- [x] `tomato-sauce` — reviewed 2026-12-21
- [x] `vegetable-rice-salad` — reviewed 2026-12-21
- [x] `veloute-sauce` — reviewed 2026-12-21
- [x] `waffle` — reviewed 2026-12-21
- [x] `waldorf-salad` — reviewed 2026-12-21

## Indian (126)

- [x] `advanced-kitchen-king-masala` — reviewed 2026-12-21
- [x] `aloo-chaat` — reviewed 2026-12-21
- [x] `aloo-chop` — reviewed 2026-12-18
- [x] `aloo-dum` — reviewed 2026-12-18
- [x] `aloo-gobi` — reviewed 2026-12-21
- [x] `aloo-matar-bhaji` — reviewed 2026-12-18
- [x] `aloo-paratha` — reviewed 2026-12-21
- [x] `aloo-tikki` — reviewed 2026-12-21
- [x] `badam-barfi` — reviewed 2026-12-21
- [x] `baingan-bharta` — reviewed 2026-12-18
- [x] `balushahi` — reviewed 2026-12-21
- [x] `bengali-chenna-rasgulla` — reviewed 2026-12-21
- [x] `besan-barfi` — reviewed 2026-12-21
- [x] `bhature` — reviewed 2026-12-21
- [x] `boondi-raita` — reviewed 2026-12-21
- [x] `bread-pakoda` — reviewed 2026-12-21
- [x] `brown-gravy` — reviewed 2026-12-21
- [x] `chana-masala` — reviewed 2026-12-21
- [x] `chicken-65` — reviewed 2026-12-18
- [x] `chicken-biryani` — reviewed 2026-12-21
- [x] `chicken-boti-kabab` — reviewed 2026-12-18
- [x] `chicken-chettinad` — reviewed 2026-12-18
- [x] `chicken-curry` — reviewed 2026-12-21
- [x] `chicken-seekh-kabab` — reviewed 2026-12-18
- [x] `chicken-shahi-korma` — reviewed 2026-12-21
- [x] `chicken-shorba` — reviewed 2026-12-21
- [x] `chicken-tandoori` — reviewed 2026-12-21
- [x] `chicken-tikka-masala` — reviewed 2026-12-21
- [x] `chicken-tikka` — reviewed 2026-12-21
- [x] `chicken-vindaloo` — reviewed 2026-12-21
- [x] `chole-bhature` — reviewed 2026-12-21
- [x] `churma-ladoo` — reviewed 2026-12-21
- [x] `classic-bengali-sandesh` — reviewed 2026-12-21
- [x] `classic-chole` — reviewed 2026-12-18
- [x] `coconut-based-gravy` — reviewed 2026-12-21
- [x] `coconut-chutney` — reviewed 2026-12-18
- [x] `curd-rice` — reviewed 2026-12-18
- [x] `dahi-aloo` — reviewed 2026-12-18
- [x] `dal-makhani` — reviewed 2026-12-21
- [x] `dal-tadka` — reviewed 2026-12-21
- [x] `dhaniya-chutney` — reviewed 2026-12-21
- [x] `doodh-barfi` — reviewed 2026-12-18
- [x] `dosa` — reviewed 2026-12-21
- [x] `fish-amritsari` — reviewed 2026-12-21
- [x] `fish-curry` — reviewed 2026-12-18
- [x] `fried-green-chili` — reviewed 2026-12-18
- [x] `gajar-ka-halwa` — reviewed 2026-12-18
- [x] `goan-sannas` — reviewed 2026-12-21
- [x] `gobi-masala` — reviewed 2026-12-18
- [x] `gulab-jamun` — reviewed 2026-12-21
- [x] `hara-bhara-kebab` — reviewed 2026-12-18
- [x] `hyderabadi-dum-biryani` — reviewed 2026-12-18
- [x] `idiyappam` — reviewed 2026-12-18
- [x] `idli` — reviewed 2026-12-18
- [x] `jalebi` — reviewed 2026-12-18
- [x] `jeera-rice` — reviewed 2026-12-18
- [x] `kachumber-salad` — reviewed 2026-12-18
- [x] `kadai-mushroom` — reviewed 2026-12-18
- [x] `kaju-katli` — reviewed 2026-12-18
- [x] `kalakand` — reviewed 2026-12-18
- [x] `kashmiri-pulao` — reviewed 2026-12-18
- [x] `kheer` — reviewed 2026-12-18
- [x] `kopra-paak` — reviewed
- [x] `kori-gassi` — reviewed 2026-12-18
- [x] `kulfi` — reviewed 2026-12-18
- [x] `lemon-rice` — reviewed 2026-12-18
- [x] `makhani-gravy` — reviewed
- [x] `malai-kofta-curry` — reviewed
- [x] `masala-dosa` — reviewed
- [x] `matar-paneer` — reviewed 2026-12-21
- [x] `medu-vada` — reviewed
- [x] `mint-chutney` — reviewed
- [x] `mixed-vegetable-salad` — reviewed 2026-12-21
- [x] `motichoor-ladoo` — reviewed
- [x] `mulligatawny-soup` — reviewed 2026-12-21
- [x] `mutton-rogan-josh` — reviewed 2026-12-21
- [x] `mysore-pak` — reviewed
- [x] `nargisi-kofta` — reviewed
- [x] `neer-dosa` — reviewed
- [x] `pakoda-onion-base` — reviewed 2026-12-21
- [x] `palak-paneer` — reviewed 2026-12-21
- [x] `paneer-butter-masala` — reviewed 2026-12-21
- [x] `paneer-shami-kebab` — reviewed
- [x] `paneer-tikka` — reviewed 2026-12-21
- [x] `pani-puri-golgappa` — reviewed
- [x] `pani-puri-masala` — reviewed
- [x] `paya-shorba` — reviewed
- [x] `peda` — reviewed
- [x] `plain-rice` — reviewed
- [x] `poriyal-michelin-style` — reviewed 2026-12-21
- [x] `poriyal` — reviewed
- [x] `pork-vindaloo` — reviewed
- [x] `puri-bhaji` — reviewed 2026-12-21
- [x] `puri` — reviewed 2026-12-21
- [x] `ragi-mudde` — reviewed 2026-12-21
- [x] `raita` — reviewed 2026-12-21
- [x] `rajma-masala` — reviewed
- [x] `rasam` — reviewed
- [x] `rasmalai` — reviewed
- [x] `rava-coconut-laddu` — reviewed 2026-12-21
- [x] `rava-kesari` — reviewed
- [x] `red-gravy` — reviewed 2026-12-21
- [x] `reshmi-kabab` — reviewed 2026-12-21
- [x] `sambar` — reviewed
- [x] `samosa` — reviewed 2026-12-21
- [x] `sandesh` — reviewed 2026-12-21
- [x] `seekh-kebab` — reviewed 2026-12-21
- [x] `shahi-tukda` — reviewed
- [x] `signature-curry-formula` — reviewed
- [x] `south-indian-coconut-based-gravy` — reviewed
- [x] `special-fish-curry` — reviewed
- [x] `suji-halawa` — reviewed
- [x] `tandoori-chicken` — reviewed
- [x] `tomato-chutney` — reviewed
- [x] `tomato-rice` — reviewed
- [x] `tomato-shorba` — reviewed
- [x] `vegetable-cutlets` — reviewed 2026-12-21
- [x] `vegetable-jalfrezi` — reviewed 2026-12-21
- [x] `vegetable-korma` — reviewed 2026-12-21
- [x] `vegetable-pakoda-fritters` — reviewed 2026-12-21
- [x] `vegetable-pakoda` — reviewed 2026-12-21
- [x] `vegetable-pulao` — reviewed 2026-12-21
- [x] `ven-pongal` — reviewed 2026-12-21
- [x] `white-gravy-for-paneer-or-chicken` — reviewed 2026-12-21
- [x] `white-gravy` — reviewed 2026-12-21
- [x] `yellow-gravy` — reviewed 2026-12-21

## Indo-chinese (5)

- [x] `butter-garlic-chicken` — reviewed 2026-12-21
- [x] `chicken-manchow-soup` — reviewed 2026-12-21
- [x] `manchow-soup` — reviewed 2026-12-21
- [x] `potato-chili` — reviewed 2026-12-21
- [x] `vegetable-manchow-soup` — reviewed 2026-12-21

## Italian (21)

- [x] `caprese-salad` — reviewed 2026-12-21
- [x] `chicken-cacciatore` — reviewed 2026-12-21
- [x] `chicken-parmigiana` — reviewed 2026-12-21
- [x] `chicken-piccata` — reviewed 2026-12-21
- [x] `enriched-pizza-dough` — reviewed 2026-12-21
- [x] `fettuccine-alfredo-sauce` — reviewed 2026-12-21
- [x] `fettuccine-with-basil-pesto` — reviewed 2026-12-21
- [x] `fresh-pasta-dough` — reviewed 2026-12-21
- [x] `hawaiian-pizza` — reviewed 2026-12-21
- [x] `italian-seasoning` — reviewed 2026-12-21
- [x] `mushroom-ravioli-with-cream-sauce` — reviewed 2026-12-21
- [x] `neapolitan-pizza` — reviewed 2026-12-21
- [x] `pizza-alla-funghi` — reviewed 2026-12-21
- [x] `pizza-dough` — reviewed 2026-12-21
- [x] `pizza-margherita` — reviewed 2026-12-21
- [x] `pizza-sauce` — reviewed 2026-12-21
- [x] `poulet-a-la-pizza` — reviewed 2026-12-21
- [x] `spaghetti-aglio-e-olio` — reviewed 2026-12-21
- [x] `spaghetti-bolognese` — reviewed 2026-12-21
- [x] `spaghetti-carbonara` — reviewed 2026-12-21
- [x] `tomato-sauce` — reviewed 2026-12-21

## Malaysian (1)

- [x] `hokkien-mee` — reviewed 2026-12-21

## Mexican (25)

- [x] `chicken-enchiladas` — reviewed 2026-12-21
- [x] `chicken-fajitas` — reviewed 2026-12-21
- [x] `chicken-quesadillas` — reviewed 2026-12-21
- [x] `chicken-tacos` — reviewed 2026-12-21
- [x] `chimichanga` — reviewed 2026-12-21
- [x] `classic-loaded-nachos` — reviewed 2026-12-21
- [x] `corn-tortillas` — reviewed 2026-12-21
- [x] `entomatado-de-pollo` — reviewed 2026-12-21
- [x] `flour-tortillas` — reviewed 2026-12-21
- [x] `fully-loaded-nachos` — reviewed 2026-12-21
- [x] `guacamole` — reviewed 2026-12-21
- [x] `mexican-chicken-salad` — reviewed 2026-12-21
- [x] `mexican-chopped-salad` — reviewed 2026-12-21
- [x] `mexican-corn-salad` — reviewed 2026-12-21
- [x] `mexican-rice` — reviewed 2026-12-21
- [x] `mushroom-burrito` — reviewed 2026-12-21
- [x] `mushroom-tostadas` — reviewed 2026-12-21
- [x] `nachos-with-corn-salsa` — reviewed 2026-12-21
- [x] `nachos-with-roasted-tomato-salsa` — reviewed 2026-12-21
- [x] `paneer-enchiladas` — reviewed 2026-12-21
- [x] `salsa-roja` — reviewed 2026-12-21
- [x] `salsa-verde` — reviewed 2026-12-21
- [x] `sour-cream` — reviewed 2026-12-21
- [x] `spicy-beans-with-tortilla-chips` — reviewed 2026-12-21
- [x] `tortilla-chips` — reviewed 2026-12-21

## Nepali (10)

- [x] `bara` — reviewed 2026-12-21; serving yield remains unconfirmed
- [x] `buff-steamed-momo` — reviewed 2026-12-18
- [x] `chicken-kurkure` — reviewed 2026-12-18
- [x] `jeri` — reviewed 2026-12-18
- [x] `jhol-momo` — reviewed 2026-12-18
- [x] `lal-mohan` — reviewed 2026-12-18
- [x] `malpuwa` — reviewed 2026-12-18
- [x] `mustang-aloo` — reviewed 2026-12-18
- [x] `ultimate-restaurant-style-chicken-kurkure` — reviewed 2026-12-18
- [x] `yomari` — reviewed 2026-12-21; serving yield remains unconfirmed

## Spanish (1)

- [x] `churros` — reviewed 2026-12-21

## Thai (14)

- [x] `chicken-satay-with-peanut-sauce` — reviewed 2026-12-21
- [x] `gaeng-garee` — reviewed 2026-12-21
- [x] `gai-pad-khing` — reviewed 2026-12-21
- [x] `gai-thod` — reviewed 2026-12-21
- [x] `khao-moo-daeng` — reviewed 2026-12-21
- [x] `khao-soi-kai` — reviewed 2026-12-21
- [x] `nam-prik-gaeng-kiew-wan` — reviewed 2026-12-21
- [x] `pad-thai` — reviewed 2026-12-21
- [x] `por-pia-tod` — reviewed 2026-12-21
- [x] `red-curry-paste` — reviewed 2026-12-21
- [x] `sweet-eggplant-and-oyster-mushroom-stir-fry` — reviewed 2026-12-21
- [x] `tofu-larb` — reviewed 2026-12-21
- [x] `tom-kha-gai` — reviewed 2026-12-21
- [x] `tom-yam-kai` — reviewed 2026-12-21

## Tibetan (1)

- [x] `thenthuk` — reviewed 2026-12-21

## Turkish (6)

- [x] `adana-kebab` — reviewed 2026-12-21
- [x] `baklava` — reviewed 2026-12-21
- [x] `hunkar-begendi` — reviewed 2026-12-21
- [x] `iskender-kebab` — reviewed 2026-12-21
- [x] `kunefe` — reviewed 2026-12-21
- [x] `tulumba` — reviewed 2026-12-21

## Vietnamese (1)

- [x] `fresh-spring-rolls` — reviewed 2026-12-21


- **Chinese second pass, batch 3 (8/42):** Rechecked Five-Spice Powder, Glass Noodle Salad, Homemade Chinese Noodles with Stir-Fried Vegetables, Honey Chili Vegetable Balls, Honey Glazed Mushrooms, Hot Chili Sauce, Hot Garlic with Chinese Vegetables, and Hot Garlic Sauce. Corrected Hot Garlic Sauce to explicitly add its listed salt with the other liquid seasonings; the method previously omitted it. No other clear ingredient/method mismatch requiring a correction was identified in this batch. Focused consistency and safety wording review only; not full authenticity or publication approval.

- **Chinese second pass, batch 4 (8/42):** Rechecked Julienne Carrot Salad, Mala Chili Oil, Spring Rolls, Stir-Fried Vegetables with Oyster Sauce & Noodles, Pan-Fried Fish with Sichuan Chili Sauce, Tomato Egg Drop Soup, Vegetable Manchurian, and Vegetarian/Vegan Hot and Sour Soup. Clarified Vegetable Manchurian's slurry quantity and instructed adding it gradually; the original ingredient wording gave an ambiguous 1–2 tsp slurry despite specifying 1 tsp cornstarch plus water. Clarified that the kombu-shiitake stock should be measured and topped up to the listed 6 cups after straining, so the broth quantity is reproducible. No other clear ingredient/method defect requiring correction was identified. Focused consistency review only; not full authenticity or publication approval.

- **Chinese second pass, final batch (2/42):** Rechecked Mantou and Sichuan Sour-Spicy Potato Strips. Confirmed the optional Mantou wash and sesame topping are applied during shaping before the second proof, and the Potato Strips' soaking/blanching, measured sauce, and finishing seasonings are represented in the method. No additional correction was justified. This completes the focused second-pass ingredient/method consistency review of all 42 Chinese recipe records; it is not a claim of complete source-backed authenticity or publication approval.


## Image provenance review (2026-12-22)

The user confirms that all existing cookbook images were generated in ChatGPT. For this project audit, treat the existing image library as user-authorized generated content; the earlier repository-only provenance concern is closed by the user's confirmation. No image files were modified. Continue to check technical integrity, image-to-recipe matching, dimensions, and manifest consistency; do not replace or regenerate images without the user's permission.


## Source-backed yield update (2026-12-22)

Added `servings: 4` to Chinese `bean-curd-soup.json`. The recipe's 6 cups of stock and 300–400 g tofu were compared with published Basic Bean Curd Soup recipes using 6 cups of stock and explicitly stating 4 servings. This is a close source-backed serving estimate, not a tested batch yield. Sources: https://www.dvo.com/recipe_pages/china/Basic_Bean_Curd_Soup.php and https://www.bigoven.com/recipe/basic-bean-curd-soup/32450 . The Chinese yield review now records zero unresolved yields.


## Image manifest reconciliation (2026-12-22)

The committed cookbook image manifest was corrected from 381 stale entries to 386 unique cuisine-folder assets. Two obsolete entries were removed and seven existing assets were added (including Nepali Bara/Yomari, Tibetan Thenthuk, Malaysian Hokkien Mee, and three Turkish images). Verification against the Git tree found zero missing and zero unlisted cuisine-folder assets. Shared root-level logo and placeholder images remain excluded. The user confirms all existing images were generated in ChatGPT; image rights are not an outstanding audit blocker.


- **Nepali Jeri yield follow-up (2026-12-22):** Added a cautious `6–8 servings` estimate based on a published jalebi recipe using 500 g refined flour and stating 6–8 servings. The current Jeri adds cornflour/rice flour and differs in syrup ratio; the value is a close-scale serving estimate, not a tested yield or piece count. At that point, three Nepali yields remained unconfirmed (the two Chicken Kurkure variants and Mustang Aloo).


- **Indian yield follow-up (2026-12-22):** Added `servings: 4` for Chicken 65 (600 g boneless chicken, compared with 500 g sources stating 4 servings) and `servings: "4–6 servings"` for Chicken Vindaloo (1 kg bone-in chicken, compared with two 1 kg Goan vindaloo sources stating 4 and 4–6 servings). These are close-scale source estimates, not tested batch yields. At that point, twelve Indian yields remained unconfirmed.


- **Indian yield follow-up (2026-12-22, additional batch):** Added `servings: "4–6 servings"` for Chicken Shahi Korma (1 kg bone-in chicken), `servings: 4` for Fish Curry (500 g white fish), and `servings: "3–4 servings"` for Lemon Rice (1 cup raw rice), each compared with close published recipe quantities and stated yields. These are source-backed scale estimates, not tested batch yields. At that point, nine Indian records remained unresolved.


- **Arabic yield follow-up (2026-12-22):** Added `servings: "About 22 kibbeh"` based on a close BBC Good Food fried-kibbeh batch using comparable shell and filling meat/bulgur quantities, and `servings: "8 servings (chicken version)"` for Maklouba based on a published 1.5 kg chicken maqluba recipe. Both are close-scale estimates rather than tested yields; the Maklouba label is restricted to the chicken version. At that point, three Arabic yields remained unresolved.


- **Arabic Mandi yield follow-up (2026-12-22):** Added `servings: "6–8 servings (chicken version)"` based on a close LinsFood chicken mandi batch using a 1.5–2 kg chicken and stating 6–8 servings; the current rice quantity is somewhat larger and the lamb option is not independently verified. At that point, two Arabic yields remained unresolved.
- **Nepali Chicken Kurkure safety wording (2026-12-22):** Clarified that the initial one-hour marinade is refrigerated, not just the optional overnight marinade, removing ambiguity in raw-poultry handling. No yield was inferred; three Nepali yields remain unresolved.


- **Indian yield follow-up (2026-12-22, additional batch):** Added `servings: "3–4 servings"` for the second Tandoori Chicken variant (1.2–1.5 kg whole chicken, compared with 1.2 kg published tandoori recipes stating 3–4 servings) and `servings: "About 18–20 dosas"` for Neer Dosa (2 cups raw rice, compared with a published 2-cup rice recipe yielding 18–20 dosas). These are close-scale estimates; the dosa count is approximate. At that point, seven Indian yields remained unresolved.


- **Indian Masala Dosa yield follow-up (2026-12-22):** Added `servings: "About 20 masala dosas"` based on a close published recipe using 2 cups rice, ½ cup urad dal and a similar potato filling, which states 20 dosas. Piece count remains approximate because dosa size and thickness vary. At that point, six Indian yields remained unresolved.


- **Nepali Chicken Kurkure yield follow-up (2026-12-22):** Added `servings: "3–4 servings"` for the 500 g chicken appetizer based on a published Kurkure Chicken recipe with the same chicken weight and a stated 3–4 serving yield. The coating and sauce differ, so the label is a close-scale estimate, not a tested yield or authenticity reference. Two Nepali yields remain unresolved.


- **Nepali Mustang Aloo authenticity wording (2026-12-22):** Reclassified the current broad-spice/mustard-oil version as `Mustang-Style Aloo (Spiced Potatoes)` rather than claiming it is the authentic traditional formula. The current version remains intact; the description and chef tip distinguish it from documented Thakali preparations emphasizing ghee, jimbu, rock salt and timmur. This is a source-backed wording correction, not a full regional-authenticity certification. Two Nepali yields remain unresolved.


## Current yield status (2026-12-22, superseding earlier count)

- **Unresolved yields: 1 total** — Nepali 1, Arabic 0, Indian 0.
- The five previously unresolved records were reworked against suitable source recipes. Tabouleh, Brown Gravy, Makhani Gravy and the former Signature Curry Formula now have source-supported yields. Mustang Aloo was rewritten to the simpler Thakali ghee-and-jimbu preparation, but the restaurant chef source does not publish a batch yield; its yield remains blank rather than inferred.
- The source-backed recipe adaptations and their limits are recorded below and in the cuisine-specific review notes. A source-backed yield does not certify that the CMS batch has been independently kitchen-tested.


- **Arabic Shakshuka yield follow-up (2026-12-22):** Added `servings: 4` based on close recipes using six eggs and stating four servings. The current version is more egg-forward and has less tomato, so the value is a conservative estimate rather than a tested batch. Historical snapshot: Tabouleh was unresolved at this stage; it was subsequently rewritten as a parsley-dominant Lebanese recipe with a source-stated yield of 6 servings (see the source-adaptation section below).
- **Indian Plain Rice and South Indian Coconut-Based Gravy yields (2026-12-22):** Added 4 servings to each. Plain rice matches two published one-cup basmati recipes stating four servings; the coconut gravy closely matches a South Indian one-cup coconut curry stating four. Both are source-backed scale estimates, not tested batch yields. Historical snapshot: Brown Gravy, Makhani Gravy and Signature Curry Formula were unresolved at this stage; all three were subsequently replaced with source-aligned recipes and source-supported batch yields (see the source-adaptation section below).
- **Nepali Chicken Kurkure (Breadcrumb-Coated) yield (2026-12-22):** Added `servings: "2–3 servings"` based on a published 250 g breaded chicken-finger recipe stating 2–3 servings. Coating and seasoning differ; one Nepali yield remains unresolved (Mustang Aloo).



- **Recipe consistency follow-up (2026-12-22):** Clarified Makhani Gravy's finishing-fat allocation (80 ml cream plus 20 ml reserved; 25 g of the additional butter in the base plus 5 g reserved) so the finishing step no longer calls for cream that was already fully used. Repositioned Tabouleh as a bulgur-forward variation, corrected its make-ahead/dressing sequence, and kept its yield unresolved due to the materially different herb-to-bulgur ratio. Removed residual authenticity wording from the Mustang-Style Aloo method and serving suggestions. No images were changed.


## Admin-only access and retired member endpoints (2026-12-22)

A final access-control review confirms that the `/admin` area is gated by the signed `admin_session` cookie and server-side `requireAdmin` check; the session uses HMAC-SHA-256, a 32-byte minimum secret, a seven-day expiry and HTTP-only/SameSite cookie attributes. The admin login is rate-limited to five attempts per ten minutes using a database-backed bucket keyed by an HMAC of the trusted `x-real-ip` value. Public member sign-in, sign-up, account and password-recovery pages return not-found, and the catch-all member-auth API returns 404. The public subscription UI and endpoint are absent; the legacy Subscriber database model is retained so existing records are not destructively removed. Removed the unused `subscribe` rate-limit scope so the rate-limit helper now exposes only the admin-login path. Security checks are included in the repository's existing CI scripts. This is a code/configuration review; final production behavior still requires post-deployment smoke testing.


## Five previously unresolved-yield recipe source adaptations (2026-12-22)

- **Mustang Aloo:** Replaced the broad mustard-oil/spice-blend interpretation with the simpler Thakali preparation described by Jimbu Thakali by Capital Grill: firm Mustang potatoes are boiled, sliced, pan-grilled with salt, then finished with ghee and jimbu; timmur chop and chilli sauce are served separately. The source gives the ingredient identity and method but no weights or yield. The CMS batch uses 800 g potatoes, 2 tbsp ghee and 1 tsp dried jimbu as clearly identified editorial home-kitchen measures, not source-published quantities. The yield remains blank. Sources: https://jimbuthakali.com/blog/mustang-aloo and https://jimbuthakali.com/blog/authentic-thakali-cuisine .

- **Lebanese Tabouleh:** Replaced the bulgur-forward variation with Julie Taboulie's parsley-dominant Lebanese taboulie formula: 3 bunches parsley, 1/3 cup mint, 1/2 cup fine bulgur, 4 tomatoes, 6 scallions, 3/4–1 cup lemon juice, 1/2 cup olive oil and 1 1/2 tsp salt, served with romaine. Added the source's stated yield of 6 servings. The method now cold-soaks and squeezes the bulgur and dresses the salad shortly before service. Source: https://www.julietaboulie.com/taboulie .

- **Brown Gravy:** Replaced the prior whole-spice onion-tomato gravy with Hari Ghotra's North Indian/Sindhi-style brown onion masala: 4 onions, 6 garlic cloves, 800 g plum tomatoes, ginger, turmeric, coriander stalks, green chillies, chilli powder and garam masala. The source states the batch makes at least 8 portions. The method now cooks the onions deeply and adds garam masala at the end, consistent with the author's clarification. Source: https://www.harighotra.co.uk/brown-masala-sauce-recipe .

- **Makhani Gravy:** Replaced the oversized, internally complicated formula with Narmadha's basic restaurant-style tomato-cashew makhani gravy: 4 tomatoes, 10–12 cashews, oil, 1 1/2 tbsp butter, whole spices, ginger-garlic paste, chilli, turmeric, garam masala, sugar and kasuri methi, with optional cream. The source reports a yield of about 1 1/2 cups; that yield is now recorded. Source: https://www.namscorner.com/basic-makhani-gravy-recipe-restaurant-style-makhani-gravy/ .

- **Former Signature Curry Formula:** Replaced the non-specific choose-your-own-protein template with Restaurant-Style Mushroom Masala with Matar, using the published ingredient structure and method: mushrooms, peas, onion-tomato masala, Kitchen King, curd, cashew paste and kasuri methi. The source states 6 servings; the CMS recipe now records 6 servings. Source: https://myfoodstory.com/mushroom-masala/ .

These are source-aligned editorial adaptations, not claims that the exact CMS batches have been independently tested. No recipe images were replaced or regenerated.


## Final yield status after source adaptations (2026-12-22)

- **Unresolved yields: 1 total** — Mustang Aloo (Nepali). Its adapted Thakali ghee-and-jimbu method has no published batch yield; the CMS measures are editorial home-kitchen quantities, so the servings field remains blank.
- **Resolved source-supported yields: 4** — Lebanese Tabouleh (6 servings), Brown Gravy (at least 8 portions), Makhani Gravy (about 1½ cups gravy), and Restaurant-Style Mushroom Masala with Matar (6 servings).
- These are source-stated or close source-aligned batch yields, not independent kitchen-test results. The recipe adaptations and their limits are documented above. No images were replaced or regenerated.


## Production database content synchronization assessment (2026-12-22)

A read-only production database inspection found 428 recipe rows. The GitHub cookbook contains 365 unique source IDs. Exact `githubId` matching finds 214 source/database pairs; 151 GitHub source IDs have no exact database row. The database has 220 linked rows in total, of which 6 linked IDs are absent from the current source index.

There are 208 legacy database rows with no `githubId`. A read-only comparison of their slugs against recipe filenames found 124 unique filename candidates, 2 ambiguous candidates, and 82 rows with no candidate. Separately, 42 linked rows have a slug candidate whose source ID differs from the row's current `githubId`. These counts are diagnostic only: no IDs were remapped and no legacy rows were changed.

A field-by-field dry run of the five revised recipes found content differences in all five records (database row IDs 23, 61, 100, 303 and 358). Differences include recipe titles, descriptions, ingredient and method sections, serving suggestions, chef tips and yield metadata. Images, image paths, prep/cook timing, difficulty, slugs, featured flags and favorite flags were intentionally excluded from synchronization. The planner is read-only, uses exact source IDs for recipe matching, reports slug candidates only for manual review, and has no automatic apply mode.

No production database writes were performed. A future content update must preserve editor-owned fields, resolve the 42 identity conflicts and legacy candidates separately, and be tested against an isolated database branch before any production application.


## Production database identity and repeated-title review (2026-12-22)

A read-only comparison of the current 365 GitHub source records against the 428 production `Recipe` rows found that source IDs alone are not a safe identity key: 77 rows have a `githubId` whose source title disagrees with the database title. The title-based cross-check found 346 database rows with a unique exact normalized-title candidate, 82 without one, 316 source records with one database title match, and 15 source titles matching multiple database rows. There are 20 repeated-title pairs in the database. These are candidate relationships, not permission to merge or rewrite records.

A deeper read-only content comparison of all 20 repeated-title pairs found:

- All 20 pairs currently point to the same `image` and `imagePath` values. This is a database reference comparison only; it does not re-count repository image files. The existing one-time image inventory remains **386 unique recipe-image paths**.
- Seven pairs have identical ordered ingredient-item text and identical ordered instruction-step text: Buff Steamed Mo:Mo (143/356), Fish-Flavored Eggplant (31/167), Hot Chili Sauce (33/173), Jhol Mo:Mo (146/357), White Gravy (135/311), İskender Kebab (157/372), and Künefe (158/373). Their other recipe metadata is not fully identical, so even these should not be auto-merged.
- Thirteen pairs differ in ingredient and/or instruction text. Examples include Béchamel Sauce (186/379), Chicken à la Kiev (191/380), Chicken à la King (192/381), French Onion Soup (221/383), Niçoise Salad (245/390), and Velouté Sauce (271/400). These are not safe duplicate-delete candidates.
- Creation/update timestamps show several second rows created later (notably IDs 379–400 on 2026-12-18), but chronology alone does not establish which row is canonical. Both records must be retained until their provenance, editorial changes, admin flags, and usage are checked.

**Decision:** no production writes, ID reassignment, merge, or deletion. Do not use title-only, slug-only, or `githubId`-only matching to synchronize content. Reconcile identity using cuisine + source filename + normalized slug + title + ingredient/method fingerprints, then review any differences and references before a separately approved migration. The five earlier sample content-sync candidates must also be revalidated against this identity evidence before any write is proposed.

The latest GitHub `main` quality workflow for commit `c086cd47be3d380153e51a5d20f1ef717ec5a8aa` (run #2570) completed successfully. This does not validate or mutate production database data.


## Same-image duplicate audit — 2026-12-22

The user's operational rule is applied literally: **any two production recipe rows that reference the same non-empty `image` value are duplicate records for audit purposes**, regardless of title. This expanded read-only query examined every production Recipe row, not only same-title pairs.

- **73 shared-image groups** across **148 recipe rows** (75 rows beyond one representative per group).
- **2 groups contain three rows**; the remaining 71 groups contain two rows each.
- The existing one-time repository image inventory remains **386 unique recipe-image paths**; this audit does not recount or modify image files.
- Some groups contain unrelated titles (for example Gai Thod / Khao Soi Kai; Boondi Raita / Kachumber Salad; Chicken 65 / Goan Sannas). Under the user's rule these are duplicate flags; the title mismatch additionally indicates a likely wrong-image assignment. Do not resolve by deleting a row or changing image files automatically.
- **No production data was changed.** Preserve all rows and generated images until an explicitly approved production migration.

### Complete shared-image groups

1. `/cookbook/images/chinese/potato-chili.jpg` — **3 rows:** 177: Potato Chili (Tǔdòu làjiāo chǎo) | 378: Potato Chili (Tǔdòu làjiāo chǎo) | 433: Sichuan Sour-Spicy Potato Strips
2. `/cookbook/images/thai/khao-soi-kai.jpg` — **3 rows:** 150: Gai Thod – Thai Fried Chicken | 364: Khao Soi Kai (Northern Thai Coconut Curry Noodle Soup with Chicken) | 429: Khao Soi Kai (Northern Thai Coconut Curry Noodle Soup)
3. `/cookbook/images/chinese/fish-flavored-eggplant.jpg` — **2 rows:** 31: Fish-Flavored Eggplant (Yúxiāng Qiézi) | 167: Fish-Flavored Eggplant (Yúxiāng Qiézi)
4. `/cookbook/images/chinese/hot-and-sour-soup.jpg` — **2 rows:** 172: Hot and Sour Soup (Suān Là Tāng) | 377: Hot and Sour Soup (Suān Là Tāng)
5. `/cookbook/images/chinese/hot-chili-sauce.jpg` — **2 rows:** 33: Hot Chili Sauce (Làjiāo Jiàng) | 173: Hot Chili Sauce (Làjiāo Jiàng)
6. `/cookbook/images/continental/b%C3%A9chamel-sauce.jpg` — **2 rows:** 186: Béchamel Sauce (White Sauce) | 379: Béchamel Sauce (White Sauce)
7. `/cookbook/images/continental/chicken-%C3%A0-la-king.jpg` — **2 rows:** 192: Chicken à la King | 381: Chicken à la King
8. `/cookbook/images/continental/chicken-a-la-kiev.jpg` — **2 rows:** 191: Chicken à la Kiev | 380: Chicken à la Kiev
9. `/cookbook/images/continental/chicken-supreme.jpg` — **2 rows:** 199: Chicken Supreme with Supreme Sauce, Sautéed Potatoes & Seasonal Vegetables | 382: Chicken Supreme with Supreme Sauce, Sautéed Potatoes & Seasonal Vegetables
10. `/cookbook/images/continental/french-onion-soup.jpg` — **2 rows:** 221: French Onion Soup (Soupe à l’Oignon Gratinée) | 383: French Onion Soup (Soupe à l’Oignon Gratinée)
11. `/cookbook/images/continental/grilled-chicken-breast-with-hasselback-potato-glazed-carrot-%26-savoury-beetroot-pur%C3%A9e.jpg` — **2 rows:** 226: Grilled Chicken Breast with Hasselback Potato, Glazed Carrot & Savoury Beetroot Purée | 384: Grilled Chicken Breast with Hasselback Potato, Glazed Carrot & Savoury Beetroot Purée
12. `/cookbook/images/continental/hash-brown-potato.jpg` — **2 rows:** 233: Hash Brown Potato | 385: Hash Brown Potatoes
13. `/cookbook/images/continental/kentucky-fried-chicken.jpg` — **2 rows:** 235: Kentucky Fried Chicken | 386: Southern-Style Buttermilk Fried Chicken
14. `/cookbook/images/continental/lamb-stew-printani%C3%A8re.jpg` — **2 rows:** 236: Lamb Stew Printanière | 387: Lamb Stew Printanière
15. `/cookbook/images/continental/meat-balls%20(deep-fried-%20ketchup-glazed).jpg` — **2 rows:** 238: Meat Balls (Deep-Fried, Ketchup-Glazed) | 388: Meatballs (Deep-Fried, Ketchup-Glazed)
16. `/cookbook/images/continental/mexican-corn-salad%20(esquites-style).jpg` — **2 rows:** 240: Mexican Corn Salad | 418: Mexican Street Corn Salad (Esquites)
17. `/cookbook/images/continental/mini-chicken-sashlics.jpg` — **2 rows:** 241: Mini Chicken Sashlics | 389: Mini Chicken Shashliks
18. `/cookbook/images/continental/ni%C3%A7oise-salad.jpg` — **2 rows:** 245: Niçoise Salad (Salade Niçoise) | 390: Niçoise Salad (Salade Niçoise)
19. `/cookbook/images/continental/pasta-salad.jpg` — **2 rows:** 375: Pasta Salad | 391: Mediterranean Pasta Salad
20. `/cookbook/images/continental/poached-egg.jpg` — **2 rows:** 254: Poached Egg | 392: Poached Eggs
21. `/cookbook/images/continental/pomme-puree-french-mashed-potatoes.jpg` — **2 rows:** 256: Pomme Purée (French Mashed Potatoes) – Joël Robuchon Style | 393: Pomme Purée (French Mashed Potatoes)
22. `/cookbook/images/continental/potato-%26-leek-soup.jpg` — **2 rows:** 260: Potato & Leek Soup | 394: Vichyssoise (Chilled Potato & Leek Soup)
23. `/cookbook/images/continental/roasted-white-fish-with-orange-ginger-gel.jpg` — **2 rows:** 263: Roasted White Fish with Orange–Ginger Gel | 395: Roasted White Fish with Orange-Ginger Butter Sauce
24. `/cookbook/images/continental/russian-salad.jpg` — **2 rows:** 264: Russian Salad | 396: Russian Salad (Olivier Salad)
25. `/cookbook/images/continental/spaghetti-bolognese.jpg` — **2 rows:** 266: Spaghetti Bolognese | 412: Spaghetti with Bolognese-Style Ragù
26. `/cookbook/images/continental/steam-fish-with-hollandaise-sauce.jpg` — **2 rows:** 267: Steam Fish with Hollandaise Sauce | 397: Steamed Fish with Hollandaise Sauce
27. `/cookbook/images/continental/supreme-of-chicken-with-mushroom-velout%C3%A9-%26-Truffle-mash.jpg` — **2 rows:** 268: Supreme of Chicken with Mushroom Velouté & Truffle Mash | 398: Supreme of Chicken with Mushroom Velouté & Truffle Mash
28. `/cookbook/images/continental/tomate-sauce.jpg` — **2 rows:** 269: Tomate Sauce | 399: Tomate Sauce (French Tomato Mother Sauce)
29. `/cookbook/images/continental/velout%C3%A9-sauce.jpg` — **2 rows:** 271: Velouté Sauce | 400: Velouté Sauce
30. `/cookbook/images/continental/waffle.jpg` — **2 rows:** 272: Waffle | 401: Classic Waffles
31. `/cookbook/images/indian/advanced-kitchen-king-masala.jpg` — **2 rows:** 274: Advanced Kitchen King Masala | 402: Homemade Kitchen King Masala
32. `/cookbook/images/indian/boondi-raita.jpg` — **2 rows:** 59: Boondi Raita | 92: Kachumber Salad
33. `/cookbook/images/indian/goan-sannas.jpg` — **2 rows:** 63: Chicken 65 (Crispy, Juicy, Authentic) | 282: Goan Sannas
34. `/cookbook/images/indian/idiyappam.jpg` — **2 rows:** 83: Fish Amritsari | 283: Idiyappam (String Hoppers)
35. `/cookbook/images/indian/kashmiri-pulao.jpg` — **2 rows:** 58: Bhature | 286: Kashmiri Pulao
36. `/cookbook/images/indian/malai-kofta-curry.jpg` — **2 rows:** 87: Gobi Masala | 288: Malai Kofta Curry
37. `/cookbook/images/indian/mutton-rogan-josh.jpg` — **2 rows:** 64: Chicken Biryani | 291: Mutton Rogan Josh
38. `/cookbook/images/indian/ragi-mudde.jpg` — **2 rows:** 71: Chicken Tandoori | 299: Ragi Mudde (Finger Millet Balls)
39. `/cookbook/images/indian/rasam.jpg` — **2 rows:** 109: Pani Puri (Golgappa) | 300: Rasam
40. `/cookbook/images/indian/tandoori-chicken.jpg` — **2 rows:** 69: Chicken Shahi Korma | 306: Tandoori Chicken
41. `/cookbook/images/indian/tomato-shorba.jpg` — **2 rows:** 108: Paneer Shami Kebab | 308: Tomato Shorba
42. `/cookbook/images/indian/white-gravy-cc.jpg` — **2 rows:** 310: White Gravy-cashew, cream, onion | 403: White Gravy for Paneer or Chicken
43. `/cookbook/images/indian/white-gravy.jpg` — **2 rows:** 135: White Gravy (Shahi/Korma Base) | 311: White Gravy (Shahi/Korma Base)
44. `/cookbook/images/italian/caprese-salad.jpg` — **2 rows:** 317: Caprese Salad | 404: Caprese Salad (Insalata Caprese)
45. `/cookbook/images/italian/fettuccine-afredo-sauce.jpg` — **2 rows:** 321: Fettuccine Alfredo Sauce | 405: Creamy Fettuccine Alfredo
46. `/cookbook/images/italian/fresh-pasta-dough.jpg` — **2 rows:** 323: Fresh Pasta Dough | 406: Fresh Egg Pasta Dough
47. `/cookbook/images/italian/italian-seasoning.jpg` — **2 rows:** 325: Italian Seasoning | 407: Italian Herb Seasoning
48. `/cookbook/images/italian/mac-and-cheese.jpg` — **2 rows:** 326: Mac and Cheese | 376: Baked Macaroni and Cheese
49. `/cookbook/images/italian/pizza-dough.jpg` — **2 rows:** 330: Pizza Dough | 409: Classic Pizza Dough
50. `/cookbook/images/italian/pizza-napoletana.jpg` — **2 rows:** 328: Neapolitan Pizza | 408: Neapolitan Pizza (Pizza Napoletana)
51. `/cookbook/images/italian/pizza-sauce.jpg` — **2 rows:** 332: Pizza Sauce | 410: Cooked Italian Pizza Sauce
52. `/cookbook/images/italian/poulet-%C3%A0-la-pizza.jpg` — **2 rows:** 333: Poulet à la Pizza (Chicken Pizza) | 411: Chicken Pizza (Pizza con Pollo)
53. `/cookbook/images/italian/tomato-sauce.jpg` — **2 rows:** 336: Tomato Sauce | 413: Italian Tomato Sauce (Sugo al Pomodoro)
54. `/cookbook/images/mexican/chimichanga.jpg` — **2 rows:** 138: Chimichanga | 415: Chimichangas
55. `/cookbook/images/mexican/entomatado-de-pollo.jpg` — **2 rows:** 343: Entomatado de Pollo (Pollo en Salsa de Tomate) | 416: Entomatado de Pollo (Mexican Chicken in Tomato Sauce)
56. `/cookbook/images/mexican/loaded-nachos.jpg` — **2 rows:** 345: Fully Loaded Nachos | 417: Vegetarian Loaded Nachos
57. `/cookbook/images/mexican/nachos-with-Fresh-tomato-salsa.jpg` — **2 rows:** 352: Nachos with Fresh Tomato Salsa | 420: Nachos with Roasted Tomato Salsa Roja
58. `/cookbook/images/mexican/nachos-with-corn-salsa.jpg` — **2 rows:** 351: Nachos with Corn Salsa | 419: Nachos with Roasted Corn Salsa
59. `/cookbook/images/mexican/paneer-enchiladas.jpg` — **2 rows:** 353: Paneer Enchiladas | 421: Paneer Enchiladas (Mexican-Indian Fusion)
60. `/cookbook/images/mexican/salsa-roja.jpg` — **2 rows:** 140: Salsa Roja (Red Salsa) | 422: Salsa Roja (Roasted Red Salsa)
61. `/cookbook/images/mexican/salsa-verde.jpg` — **2 rows:** 141: Salsa Verde (Green Sauce) | 423: Salsa Verde (Roasted Tomatillo Green Salsa)
62. `/cookbook/images/mexican/sour-cream.jpg` — **2 rows:** 142: Mexican-Sour Cream (Crema Mexicana) | 424: Quick Mexican Crema (Sour-Cream Style)
63. `/cookbook/images/mexican/spicy-beans-with-tortilla-chips.jpg` — **2 rows:** 354: Spicy Beans with Tortilla Chips | 425: Spicy Black Beans with Tortilla Chips
64. `/cookbook/images/nepali/buff-steamed-momo.jpg` — **2 rows:** 143: Buff Steamed Mo:Mo | 356: Buff Steamed Mo:Mo
65. `/cookbook/images/nepali/jhol-momo.jpg` — **2 rows:** 146: Jhol Mo:Mo (Soup Mo:Mo) | 357: Jhol Mo:Mo (Soup Mo:Mo)
66. `/cookbook/images/nepali/ultimate-restaurant-style-chicken-kurkure.jpg` — **2 rows:** 359: Ultimate-Chicken Kurkure | 426: Chicken Kurkure (Breadcrumb-Coated)
67. `/cookbook/images/thai/fresh-thai-spring-rolls.jpg` — **2 rows:** 362: Fresh Thai Spring Rolls | 432: Vietnamese Fresh Spring Rolls (Gỏi Cuốn)
68. `/cookbook/images/thai/gaeng-garee.jpg` — **2 rows:** 363: Yellow Curry Paste (Gaeng Garee) | 428: Thai Yellow Curry Paste (Nam Prik Gaeng Garee)
69. `/cookbook/images/thai/thai-chicken-satay-with-peanut-sauce.jpg` — **2 rows:** 361: Chicken Satay with Peanut Sauce | 427: Thai Chicken Satay with Peanut Sauce
70. `/cookbook/images/thai/tom-yam-kai.jpg` — **2 rows:** 370: Tom Yam Kai—Spicy & Sour Chicken Soup | 430: Tom Yum Gai (Thai Spicy and Sour Chicken Soup)
71. `/cookbook/images/turkish/hunkar-begendi.jpg` — **2 rows:** 371: Hünkar Beğendi | 431: Hünkar Beğendi
72. `/cookbook/images/turkish/iskender-kebab.webp` — **2 rows:** 157: İskender Kebab | 372: İskender Kebab
73. `/cookbook/images/turkish/kunefe.webp` — **2 rows:** 158: Künefe | 373: Künefe

### Next reconciliation rule

Treat every group above as a duplicate group. Compare ingredients, method, cuisine, source identity, editorial state, and application references to determine canonical content and whether an image is incorrectly assigned. Correcting image assignment or merging/deleting records is a separate change and is not authorized by this report alone.


### Ingredient and method comparison across all 73 image groups

A second read-only query compared each row's ordered ingredient text and ordered instruction-step text inside every shared-image group:

- **7 of 73 groups** have identical ordered ingredient text and identical ordered instruction text across all records.
- **64 groups** contain more than one ingredient-text version.
- **66 groups** contain more than one instruction-text version.
- Thus, most same-image groups are not identical recipe-content copies. They remain duplicate records under the user's same-image rule, but many also have a clear content/image-assignment conflict that needs correction rather than a blind merge.
- Examples of severe image/content mismatches include Gai Thod / Khao Soi Kai (IDs 150/364/429), Boondi Raita / Kachumber Salad (59/92), Chicken 65 / Goan Sannas (63/282), Fish Amritsari / Idiyappam (83/283), and Chicken Biryani / Mutton Rogan Josh (64/291).
- The seven groups with identical ingredient and instruction text are the same seven already identified in the repeated-title review: Fish-Flavored Eggplant (31/167), Hot Chili Sauce (33/173), White Gravy (135/311), Buff Steamed Mo:Mo (143/356), Jhol Mo:Mo (146/357), İskender Kebab (157/372), and Künefe (158/373).

Comparison is text-exact after whitespace/case normalization, not semantic recipe equivalence. No database rows were changed.

## Latest verified repository state (2026-12-23)

This section supersedes earlier yield totals and local-validation notes above. The checkout was fast-forwarded to `ce5c2269016cdeca4d3c981fec923183dec1336c` and the following checks were run against that revision:

- `npm run cookbook:validate`: passed; 365 recipe records and 16 non-recipe/index JSON files reviewed.
- `npm run cookbook:audit-index`: passed; 365 recipe files and 365 index references across 15 cuisines, with 365 unique IDs on each side and no file/ID/cuisine/reference mismatches.
- `npm run cookbook:audit-editorial`: passed; complete core metadata 365/365; non-empty text yield labels 365/365; no recipe missing serving/yield metadata; zero exact repeated ingredient entries and zero exact repeated instruction steps; non-Nepali serving suggestions 355/355 and chef tips 355/355.
- Numeric servings are 0/365 because the current records express yields as text labels (for example, servings or piece counts). This is not a missing-yield result; the audit reports 0 records without supplied serving/yield metadata.
- GitHub Actions Project quality checks run #3174 (run ID `51240261002`) passed on this exact commit.

The earlier unresolved-yield totals and references to the prior local checkout are historical snapshots and must not be used as the current status. This automated result confirms structural/editorial completeness checks, not tested yields or source-backed authenticity for every recipe. Focused consistency review and final publication approval remain distinct review standards.


## Image reference reconciliation (2026-12-23)

See [Cookbook image-reference reconciliation](cookbook-image-reference-reconciliation-2026-12-23.md) for the physical-image inventory, the 13 byte-identical unreferenced duplicate candidates, and the 20 cuisine images whose status remains unresolved. No image assets or recipe image mappings were changed during this reconciliation.


## Chinese cuisine editorial consistency audit (2026-12-23)

Reviewed all 42 individual recipe JSON files under `content/cookbook/data/chinese/` for ingredient/method alignment, quantity and optionality references, instruction sequence, yield labels, wording consistency, and obvious food-handling omissions. Six focused corrections were committed: five raw-chicken marinade instructions now explicitly require refrigeration, and Hot and Sour Soup now correctly uses whichever stock (chicken or vegetable) was selected in the ingredient list. See [Chinese cookbook editorial consistency audit](chinese-cookbook-editorial-audit-2026-12-23.md) for the full reviewed-file inventory, correction details, evidence, and limitations.

This is a targeted content consistency pass, not a tested-recipe or comprehensive authenticity certification. Image mappings and assets were not changed. Repository-wide automated validation must be rerun from the updated checkout.


## Italian cuisine editorial consistency audit (2026-12-23)

Read and parsed all 21 individual Italian recipe JSON files. The review covered ingredient/method alignment, optionality, quantity/yield coherence, dough and pasta process sequence, timing, and obvious handling gaps. No source-backed correction was justified in this pass; Hawaiian Pizza (ID 906) is flagged for a kitchen proofing test because its 12–18 hour cold fermentation plus 2–3 hour warm proof is temperature-sensitive. See [Italian cookbook editorial consistency audit](italian-cookbook-editorial-audit-2026-12-23.md) for the complete file inventory and limits. No recipe or image data changed.


## Arabic cuisine editorial consistency audit (2026-12-23)

Read all 22 individual Arabic recipe JSON files. Three corrections were committed: clarified Pita Bread portion weights, split Grilled Vegetable Pita into descriptive method sections, and renamed the generic Tahini Paste method heading. The review also identified two recipe-pair identity questions (Khubz/Pita Bread and Chicken Kabsa/Kabsa) and test-required yield/seasoning notes for Labneh and Tabbouleh. No records were deleted or merged. See [Arabic cookbook editorial consistency audit](arabic-cookbook-editorial-audit-2026-12-23.md) for details and the complete file inventory.


## Continental cuisine editorial consistency audit (2026-12-23)

Read all 89 individual Continental recipe JSON files. Three egg recipes were corrected to distinguish soft/jammy centres made with pasteurized eggs from fully cooked eggs: Boiled Eggs (ID 309), Omelet (ID 305), and Scrambled Eggs (ID 304). The review also flagged a file-slug/title mismatch for Roasted White Fish with Orange-Ginger Butter Sauce (ID 319) and a possible variant overlap between Hamburger and Classic Hamburger. Hot Potage Parmentier and chilled Vichyssoise remain distinct preparations. See [Continental cookbook editorial consistency audit](continental-cookbook-editorial-audit-2026-12-23.md) for the full 89-file inventory and details.


## Small-cuisine editorial consistency audit (2026-12-23)

Reviewed all 16 recipe records across American (1), Malaysian (1), Spanish (1), Tibetan (1), Vietnamese (1), Indo-Chinese (5), and Turkish (6) directories. One food-safety wording correction was committed to Vietnamese Fresh Spring Rolls (ID 1403): raw bean-sprout handling now includes an explicit warning and safer options for people at higher risk. See [Small-cuisine editorial consistency audit](small-cuisines-editorial-audit-2026-12-23.md) for the complete file inventory and FDA evidence.


## Mexican cuisine editorial consistency audit (2026-12-23)

Reviewed all 25 individual Mexican recipe JSON files. Four vegetarian recipes received ingredient clarifications so vegetarian labels are not undermined by lard-containing refried beans or cheeses made with animal rennet: Vegetarian Loaded Nachos (ID 611), Mushroom Burrito (ID 622), Mushroom Tostadas (ID 624), and Paneer Enchiladas (ID 621). See [Mexican cookbook editorial consistency audit](mexican-cookbook-editorial-audit-2026-12-23.md) for the complete file inventory and corrections.


## Thai cuisine editorial consistency audit (2026-12-23)

Reviewed all 14 individual Thai recipe JSON files. Two bean-sprout handling corrections were committed: Pad Thai now distinguishes thoroughly cooked sprouts from crisp/lightly cooked sprouts for higher-risk diners, and Por Pia Tod cooks its sprouts through as part of the filling. See [Thai cookbook editorial consistency audit](thai-cookbook-editorial-audit-2026-12-23.md) for the file inventory and FDA evidence.


## Indian cuisine editorial consistency audit (2026-12-23)

Read all 126 individual Indian recipe JSON files. In addition to removing a duplicated fish-coating instruction in Fish Amritsari (ID 494), four further corrections were committed: raw fish marination now requires refrigeration; Paya Shorba's serving-step spelling was corrected; Poriyal (Michelin-Style) no longer describes an oil-coated pan as dry; and Tandoori Chicken now explicitly coats the chicken in its second marinade. The audit also records distinct recipe variants and a generic filename requiring a future slug/index decision. See [Indian cookbook editorial consistency audit](indian-cookbook-editorial-audit-2026-12-23.md) for the full inventory, evidence, and limits.


### Additional Indian corrections verified (2026-12-23)

A further four corrections were committed after the initial 126-file review: Fish Amritsari (ID 494) now keeps the raw-fish marinade and coated-fish rest refrigerated; Paya Shorba (ID 428) has a corrected dish-name typo; Poriyal (Michelin-Style) (ID 466) no longer describes oil-based sautéing as a dry-pan step; and Tandoori Chicken (ID 492) now explicitly applies the prepared second marinade to the chicken. The Indian audit document records these follow-up corrections and the outstanding generic filename for Restaurant-Style Mushroom Masala with Matar (ID 524).


## Post-correction validation (2026-12-23)

GitHub Actions **Project quality checks run #3198** completed successfully on recipe-content commit `c91eab8ea5ba4137189c2ebe1ac4119b477703a9`. All workflow steps succeeded, including dependency audit, security tests, importer tests, recipe timing tests, image audit, lint, typecheck, cookbook JSON/image validation, index audit, editorial audit, validator failure tests, image-manifest generation, Next.js build, and social-image smoke test. Subsequent commits in this audit sequence changed documentation only.

The individual recipe review covers all 365 files. Publication approval remains separate from coverage: source-backed authenticity and kitchen-tested yields are not certified for every recipe. The 13 byte-identical duplicate-image groups and 20 unresolved unreferenced cuisine images remain preserved pending visual/content decisions; no image was deleted, replaced, or reassigned.


## Cookbook image inventory reconciliation (2026-12-23)

The tracked cookbook image manifest was stale at 386 entries. It has been synchronized with the tracked Git tree and now contains 398 cuisine-folder assets. GitHub Actions image audit found 0 unreadable/invalid files, 13 exact duplicate-content groups, and 3 advisory warnings (one low-resolution Italian pizza-dough image and two large Nepali images). The 33 unreferenced cuisine-folder assets are documented for mapping review. No physical image was deleted, replaced, or regenerated. See [Cookbook image asset and reference audit](cookbook-image-audit-2026-12-23.md).

## Repository-wide validation (2026-12-23)

GitHub Actions **Project quality checks run #3198** passed on recipe-content commit `c91eab8ea5ba4137189c2ebe1ac4119b477703a9`. This run includes the latest Indian corrections then present and passed dependency audit (0 vulnerabilities), security/import/time/image tests, lint, typecheck, cookbook JSON/image validation (365 recipe records and 16 non-recipe/index JSON files), index audit (365 recipe files and 365 references across 15 cuisines; all 365 IDs unique and matching), editorial audit (365/365 core metadata; 365/365 text yield labels; 0 missing serving labels; 0 exact duplicate steps/ingredients), Prisma migrations, Next.js build, and social-image smoke test. Later commits in this audit batch changed only documentation and the image manifest; the manifest was regenerated successfully in the passing workflow before the manifest synchronization commit.


## Image-manifest synchronization validation (2026-12-23)

The image manifest synchronization commit `5d1dff58a721956190c20d6a5b24c1c5eb2a768f` was validated by GitHub Actions **Project quality checks run #3199** (run ID `51245006177`), which completed successfully. All workflow steps passed, including dependency audit, security and importer tests, recipe-time tests, image audit (398 assets, 0 unreadable/invalid), lint, typecheck, cookbook JSON/image validation, index audit, editorial audit, manifest regeneration, Next.js build, and social-image smoke test. The current main branch documentation commits after this validation do not change application or recipe data.


### Manifest synchronization validation (2026-12-23)

GitHub Actions **Project quality checks run #3199** passed on manifest commit `5d1dff58a721956190c20d6a5b24c1c5eb2a768f`. This re-ran dependency audit, tests, lint, typecheck, cookbook JSON/image validation, all 365 index and editorial checks, manifest generation, and the Next.js production build plus social-image smoke test after the image manifest was synchronized. No workflow failure remains for the current cookbook/manifest changes.

### Visual image-reference follow-up (2026-12-23)

All 20 non-duplicate unreferenced cuisine images were visually inspected. Seven depict subjects already represented by active recipe records whose current image mappings are also appropriate; they remain unused alternates. The other 13 depict legacy/future-catalogue subjects with no active recipe record. No new recipes were added and no image was reassigned or deleted. The 13 byte-identical duplicate groups also remain unchanged. See [Cookbook image asset and reference audit](cookbook-image-audit-2026-12-23.md) for the visual findings.


## Production deployment and live content verification (2026-12-23)

The latest production deployment at the time of this check was `READY`; `https://rcms26.vercel.app` and `/recipes` returned HTTP 200. The Vietnamese Fresh Spring Rolls canonical path mismatch described in the historical deployment check was byte-identical in image content. Subsequent 2026-12-23 source-sync inspection confirmed 365 production rows with 365 unique source IDs and identified six genuinely missing image paths plus Mustang Aloo's omitted numeric serving count. Nine narrowly scoped production field corrections were later applied and verified (six broken image paths, Mustang Aloo servings, the Lebanese Tabbouleh title spelling, and the Vietnamese Spring Rolls canonical image path); the importer remains disabled and no broad import was run. See [Production deployment and source-data verification](production-deployment-audit-2026-12-23.md) and [Production recipe source-sync audit](production-recipe-sync-audit-2026-12-23.md).


## Current production database source-sync audit (2026-12-23)

A fresh comparison of all 15 GitHub cuisine indexes with production Neon found 365 recipe rows, 365 distinct linked GitHub IDs, 0 unlinked rows, and 0 duplicate linked IDs. This supersedes the older 2026-12-21 production snapshot (428 rows / 220 linked / 208 unlinked); the retained pre-import snapshot branch still preserves those historical values. One production title differs by spelling (Lebanese Tabouleh vs Lebanese Tabbouleh). Before correction, 12 image differences were URL-encoding only, 13 pointed to byte-identical alternate files, and 6 pointed to files no longer present in the tracked Git tree. On 2026-12-23, six broken image/imagePath pairs were repaired using guarded updates and verified. Mustang Aloo (DB row 773, GitHub ID 708) was updated to `servings = 4`, the Lebanese Tabbouleh title spelling was aligned with GitHub, and Vietnamese Fresh Spring Rolls' image path was aligned to the Vietnamese cuisine folder (the underlying image bytes were already identical). All nine affected rows were re-read and verified. A post-write count confirms 365 rows, 69 numeric serving counts, 296 text yield labels, and 0 rows missing both yield fields. No recipe importer or bulk sync was run; no physical image asset was changed. Full details: [Production recipe source-sync audit](production-recipe-sync-audit-2026-12-23.md).


## Remaining cuisine editorial review (2026-12-23)

A direct source review covered the remaining 15 records in Indo-Chinese (5), Malaysian (1), Spanish (1), Tibetan (1), Turkish (6), and Vietnamese (1). Raw-protein temperature/rest guidance, raw-sprout handling, ingredient-to-method alignment, and hot-oil handling were checked. No change to recipe content was justified without kitchen testing or stronger evidence. See [Remaining cuisine editorial consistency audit](remaining-cuisines-editorial-audit-2026-12-23.md).


## American recipe review and full-catalogue coverage (2026-12-23)

The sole American record, Baked Macaroni and Cheese (ID 1401), was individually reviewed for ingredient quantities, yield, sauce sequence, pasta doneness, topping assembly, and vegetarian labeling. No source-backed correction was justified without kitchen testing. Together with the cuisine audit batches recorded above and the 10-record Nepali review, the editorial review inventory now accounts for all 365 individual recipe JSON files across the 15 cuisine folders. Practical kitchen validation and unresolved editorial identity decisions remain separate from file-review coverage.


## Portion and yield standardization (2026-12-23)

Adopted the [recipe portion and yield guidelines](recipe-portion-and-yield-guidelines.md) as the editorial reference for existing recipes. The standard explicitly distinguishes raw ingredient weights, cooked serving weights, countable batch yields, and per-person portions; it also prohibits unsupported yield inference.

Applied to the existing Nepali momo records:
- **Buff Steamed Mo:Mo:** standardized to approximately 30 g assembled per regular momo, with 10 pieces per serving; the documented batch is approximately 40 pieces / 4 servings. The 40-piece count is a mass-balance estimate based on the listed filling and dough quantities and should be confirmed by weighing/portioning in a kitchen.
- **Jhol Mo:Mo:** updated the broth recipe to specify 40 prepared regular-size momos, 10 per serving for 4 servings. The dumplings are prepared separately, as the recipe states.
- **Mustang Aloo:** confirmed 4 side-dish servings from 800 g raw potatoes at 200 g per person. This is a side-dish portion calculation, not a main-course yield.

The two momo source records were rechecked against the importer's current explicit-serving parser; their current `"4 servings"` strings parse as numeric servings. Mustang Aloo remains `"4 servings"` in GitHub source and its production row now has numeric `servings = 4`. The narrowly scoped production update is recorded in the production source-sync audit. No recipes were added and no physical images were changed.

## Portion/yield review expansion (2026-12-23)

Applied the portion guidance to additional existing-catalogue yield checks. These reviews preserve explicit source yields where plausible and record lighter meal portions, starter sizes, batch volumes, and count-based outputs without converting them into unsupported person-servings.

- [Chinese cookbook yield review](chinese-cookbook-yield-review-2026-12-23.md): all 42 Chinese records.
- [Continental cookbook yield review](continental-cookbook-yield-review-2026-12-23.md): all 89 Continental records.
- [Italian cookbook yield review](italian-cookbook-yield-review-2026-12-23.md): all 21 Italian records.
- [Mexican cookbook yield review](mexican-cookbook-yield-review-2026-12-23.md): all 25 Mexican records.
- [Thai cookbook yield review](thai-cookbook-yield-review-2026-12-23.md): all 14 Thai records.
- [Turkish cookbook yield review](turkish-cookbook-yield-review-2026-12-23.md): all 6 Turkish records.
- [Remaining cuisines yield review](remaining-cuisines-yield-review-2026-12-23.md): Indo-Chinese (5), Malaysian (1), Spanish (1), Tibetan (1), Vietnamese (1).
- [American cookbook editorial audit](american-cookbook-editorial-audit-2026-12-23.md): the single American record, including its 4–6 serving check.
- The Nepali review's portion-standard addendum supersedes older momo and Mustang Aloo yield statements; see [Nepali cookbook editorial audit](nepali-cookbook-editorial-audit-2026-12-21.md).
- Earlier targeted yield-source reviews remain recorded for Arabic and Indian recipes: [Arabic yield review](arabic-cookbook-yield-review-2026-12-21.md) and [Indian yield review](indian-cookbook-yield-review-2026-12-21.md). Those two reviews focus on records originally flagged for missing yields, not every recipe in those cuisines.

These editorial checks do not replace the user's confirmation that all existing catalogue recipes are kitchen verified; later editorial quantity/yield adjustments are not claimed as separately re-tested. The complete 365-file editorial review remains the catalogue-wide file-content coverage record; the yield-review documents state their narrower scopes explicitly. The nine narrowly guarded production database field corrections are documented separately. No recipe additions or physical image replacements were performed.

The Buff Steamed Mo:Mo dough quantity was further aligned to the regular-piece target: 2 cups (about 250 g) flour with approximately 125–140 ml water for an estimated 40 wrappers at 8–10 g dough each. This is a calculated target only; actual hydration and piece count require a weighed kitchen test. See the Nepali audit addendum for the rationale.

The final Buff momo mass-balance review supersedes the earlier 30-piece estimate: the current recipe targets about 40 pieces / 4 servings. Approximately 800 g of filling portions at 20–22 g each and about 380 g of wrapper dough portions at 8–10 g each align with the project's approximately 30 g assembled-momo standard. This remains an estimate until confirmed by weighing a kitchen batch.

## Final Continental and Indian manual content pass (2026-12-23)

A fresh direct read of the current main source completed a second comprehensive manual pass over all **89 Continental** and **126 Indian** recipe JSON files. The pass checked complete recipe content rather than relying only on automated schema/index audits: ingredient amount/order/unit presentation, ingredient-to-method alignment, optional ingredient handling, portion/yield plausibility, timing, cooking temperatures, food safety, and consistency between titles, descriptions, and methods. This extends the earlier focused reviews; it does not constitute a new cooking trial or regional-authenticity certification.

Corrections made during this pass:
- Continental Grilled Chicken Breast with Hasselback Potato: corrected the malformed chicken-marinade sentence without changing quantities.
- Continental Mayonnaise: revised the batch yield estimate from about 150 ml to about 180 ml to account for the yolk and acid added to 150 ml oil. This is an editorial yield estimate, not a separately measured batch.
- Indian Fish Curry: 600 g raw fish for 4 servings (150 g/person).
- Indian Hyderabadi Dum Biryani: standardized to 4 servings with 1 kg bone-in chicken (250 g/person).
- Indian Reshmi Kabab: standardized to 4 servings with 700 g boneless chicken (175 g/person).
- Indian Pork Vindaloo: standardized to 5–6 servings with 1 kg boneless pork (about 167–200 g/person).
- Indian Seekh Kebab: standardized to 6 servings with 1 kg minced meat (about 167 g/person).
- Indian Tandoori Chicken: standardized to a 1.2 kg whole chicken and 4 servings (300 g raw bone-in chicken/person).

These yield changes apply the project's portion reference to the stated dish role; they do not claim that the revised quantities were re-weighed or re-tested after editing. All other records reviewed in this pass were left unchanged where a correction would have been subjective or unsupported. No recipe was added, deleted, merged, or assigned a new ID. No image path or image asset was changed. GitHub Actions Project quality checks run #3220 (`51257528384`) passed on final recipe/index source commit `3a0482a4b819960dd9e0b1ac40a877f3bdeaa944`, including dependency audit, security tests, importer/timing tests, image audit, cookbook JSON/image validation, index/ID/cuisine audit, editorial completeness, lint, typecheck, Next.js build, and social-image smoke test. The final GitHub `main` commit after Markdown-only audit updates is `0752710f1c42b7f95866856b78ed34ee6025290a`. Vercel production deployment of the updated source is blocked by the Hobby-plan daily deployment API limit (HTTP 402, more than 100 deployments/day, retry after 24 hours); the production alias remains on deployment `dpl_BthNqJAix3Gpk66xyFet2W585C2c` at source commit `c5fbee54b7276976d99a323f86b2b1b46c4bd87d`. No billing or plan settings were changed.

The Continental and Indian cuisine index files were also synchronized for the changed yield labels (Mayonnaise and the five Indian recipes with revised serving ranges). Each changed recipe JSON and its corresponding index entry was re-read; all eight edited recipe JSON files parsed successfully and all six changed index yield values matched their source records. The full GitHub Actions quality workflow is running against the final source/index commit.


## Source-backed regional identity review (2026-12-28)

The focused consistency audit of all 365 recipes remains complete. A follow-up source-backed review covered the small-cuisine catalogue entries and the Indo-Chinese Potato Chili record. See [small-cuisines source review](small-cuisines-source-review-2026-12-28.md) for sources, outcomes, and exact scope. The Malaysian Hokkien Mee recipe and index title/description were qualified as a **KL-inspired home-style variation** because documented Kuala Lumpur versions emphasize rendered pork fat/crackling and sweet dark cooking caramel, which the current lighter formula does not include. No ingredient, method, yield, image, or database fields were changed. Spanish Churros, Chicken Thenthuk, Vietnamese Fresh Spring Rolls, and Indo-Chinese Potato Chili were retained with variation/context notes; no unsupported rewrite was justified.

The earlier Nepali yield notes in this ledger and the dated Nepali audit contain historical statements that are superseded by the 2026-12-23 portion-standard addendum: Mustang Aloo currently has 4 side-dish servings from 800 g raw potatoes at 200 g per person. Use the current recipe JSON, cuisine index, and latest portion-standard addendum as authoritative. All 365 recipe records continue to have non-empty human-readable yield labels; this does not mean every record has a numeric serving count.


## Nepali regional identity source review (2026-12-28)

A source-backed review covered Buff Steamed Mo:Mo, Jhol Mo:Mo, Mustang Aloo, and Newari Bara (Wo), supplementing the completed 10/10 Nepali focused consistency pass. The momo description was qualified from “classic Nepali dumplings” to “popular Nepali-style steamed dumplings” to avoid implying an exclusive Nepal origin; Nepal Tourism Board's heritage cuisine book describes momo as a must-eat Nepali dish while noting a Tibetan origin narrative. The Jhol Mo:Mo sesame-tomato broth, Mustang Aloo's potato/ghee/jimbu sequence, and Newari Bara's black-gram pancake method were consistent with the cited sources and retained. No ingredient, method, yield, image, or production database field was changed; no new recipes were added. See [Nepali regional identity source review](nepali-regional-identity-source-review-2026-12-28.md).


## Nepali sweets source review (2026-12-28)

A source-backed review covered Yomari, Jeri, Malpuwa, and Lal Mohan. Yomari's current rice-flour dough, chaku/sesame/coconut/khuwa filling and 15–20 minute steaming align with the Nepal Tourism Board heritage recipe; its approximate 21-piece yield is proportionally consistent with a Nepali published recipe yielding 35 pieces from 1 kg rice flour. Jeri's description was qualified as a Nepali sweet in the wider South Asian jalebi family, and unsupported flower-pattern wording was replaced with connected circular coils, consistent with local descriptions of fermented-batter jeri. Malpuwa and Lal Mohan remain clearly labelled home-style variants; no canonical identity claim or formula rewrite was added. No images or production data changed. See [Nepali sweets source review](nepali-sweets-source-review-2026-12-28.md).


## Nepali contemporary restaurant-snack review (2026-12-28)

The two Chicken Kurkure records (cornflake- and breadcrumb-crusted) were assessed separately from heritage Nepali recipes. A Nepal-based cooking channel and Kathmandu restaurant menus confirm Chicken Kurkure as a contemporary local restaurant/snack offering; a comparable published crispy-chicken method supports the general technique. Both existing descriptions already frame them as restaurant-style appetizers, not uniquely traditional Nepali dishes, and distinguish the coating variants. No source-backed recipe change was justified. See [Nepali Chicken Kurkure source review](nepali-chicken-kurkure-source-review-2026-12-28.md).


## Indian regional identity source review — batch 1 (2026-12-28)

A source-backed review covered Chicken Chettinad, Ven Pongal, Bengali Aloo Chop, Mulligatawny Soup, and Puri. Their regional descriptions and defining preparation patterns were consistent with the cited sources; Mulligatawny is retained as an explicitly Anglo-Indian variant with multiple documented ingredient styles. No recipe JSON, index, ingredient, method, yield, image, or production data changes were justified. See [Indian regional identity source review — batch 1](indian-regional-identity-source-review-batch-1-2026-12-28.md).


## Indian regional identity source review — batch 2 (2026-12-28)

A source-backed review covered Idli, Neer Dosa, Goan Sannas, Masala Dosa, and Chole Bhature. Idli, Neer Dosa, and Masala Dosa were retained; their rice/urad fermentation or thin unfermented rice-batter techniques and accompaniments align with regional references. Goan Sannas were clarified to specify Goan parboiled red rice (ukda) and source-supported Goan curry pairings. Chole Bhature's method was corrected so garam masala and amchur are not wrongly labelled optional. No images or production database records changed; no new recipes were added. See [Indian regional identity source review — batch 2](indian-regional-identity-source-review-batch-2-2026-12-28.md).


## Indian regional identity source review — batch 3 (2026-12-28)

A source-backed review covered Ragi Mudde, Kori Gassi, Pork Vindaloo, Kashmiri Rogan Josh (Pandit Style), and Fish Amritsari. Ragi Mudde's misleading “Steam” heading was corrected to “Cook” and its serving suggestions now emphasize Karnataka's saaru/bassaru and sambar. Kori Gassi's description now says “freshly ground coconut-and-spice paste,” reflecting the current method, which roasts the spices but not the coconut. Pork Vindaloo was qualified as a Goan-style home variation and Goan toddy/palm vinegar is now preferred over generic vinegar substitutes; the current onion/tomato version is retained as a regional variation. Rogan Josh and Fish Amritsari required no changes. Two Indian index descriptions were synchronized. No images or production data changed. See [Indian regional identity source review — batch 3](indian-regional-identity-source-review-batch-3-2026-12-28.md).


## Indian regional identity source review — batch 4 (2026-12-28)

A source-backed review covered Chicken 65, Chicken Vindaloo, Rasam, Idiyappam, and Sambar. Chicken 65's title was qualified from “Authentic” to “Restaurant-Style,” while its Chennai/Buhari Hotel association and curry-leaf-finished fried chicken format were retained. Chicken Vindaloo's description now clearly identifies it as a Goan-inspired chicken adaptation of the pork vindaloo tradition and labels the current onion/tomato formula home-style. Rasam, Idiyappam and Sambar were consistent with regional references and retained. Indian index entries were synchronized. No images or production data changed; no new recipes were added. See [Indian regional identity source review — batch 4](indian-regional-identity-source-review-batch-4-2026-12-28.md).


## Indian regional identity source review — batch 5 (sweets) (2026-12-28)

A source-backed review covered Sandesh, Bengali Chenna Rasgulla (Angoor), Mysore Pak, Rava Kesari, and Motichoor Ladoo. Sandesh, Mysore Pak, Rava Kesari and Motichoor Ladoo matched their regional/technique references. Rasgulla's Bengal/Odisha heritage and disputed historical origin were made explicit: title and description now identify the current formula as Bengali-style rather than implying exclusive origin. The Indian index was synchronized. No images or production data changed; no new recipes were added. See [Indian regional identity source review — batch 5](indian-regional-identity-source-review-batch-5-2026-12-28.md).


## Indian regional identity source review — batch 6 (2026-12-28)

A source-backed review covered Jodhpuri Mirchi Vada, Baingan Bharta, Dal Makhani, Hyderabadi Dum Biryani (Chicken), and Nargisi Kofta. Jodhpuri Mirchi Vada's pepper description now identifies large mild green chillies as the regional ingredient and Bhavnagri/banana peppers as substitutes. Nargisi Kofta's description now identifies its Awadhi/Mughlai context and Persian lineage. Baingan Bharta, Dal Makhani and the kacchi-style Hyderabadi dum layering method were consistent with sources and retained. The Indian index was synchronized. No images or production data changed; no new recipes were added. See [Indian regional identity source review — batch 6](indian-regional-identity-source-review-batch-6-2026-12-28.md).


## Indian regional identity source review — batch 7 (2026-12-28)

A source-backed review covered Classic Chole, Rajma Masala, Dal Tadka, Palak Paneer, and Chicken Tikka Masala. All five existing formulas align with documented home/restaurant variations: chole with chickpeas and tangy masala, North Indian onion-tomato rajma, layered dal tadka, spinach-paneer gravy, and curry-house chicken tikka masala. The review notes regional variation in rajma and the debated origins of Chicken Tikka Masala without imposing a false single canonical formula. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 7](indian-regional-identity-source-review-batch-7-2026-12-28.md).


## Indian regional identity source review — batch 8 (2026-12-28)

A source-backed review covered Paneer Butter Masala, Chicken Shahi Korma, Vegetable Korma, Vegetable Jalfrezi, and Aloo Dum. Paneer Butter Masala and Shahi Korma match their restaurant/Mughlai profiles; Vegetable Korma and Jalfrezi are retained as broadly titled variants without unsupported single-origin claims. Aloo Dum's generic home-style recipe had an unsupported “Bengali-style meal” serving label; this was removed and broad pairings retained. No other recipe or index changes were justified. No images or production data changed. See [Indian regional identity source review — batch 8](indian-regional-identity-source-review-batch-8-2026-12-28.md).


## Indian regional identity source review — batch 9 (2026-12-28)

A source-backed review covered Raita, Boondi Raita, Coconut Chutney, Poriyal, and Aloo Matar Bhaji. Raita, boondi raita and aloo matar were consistent with common home-style preparations. Coconut Chutney's oil-choice tip was broadened to acknowledge regional/household variation rather than assigning oils by state. Poriyal's oil ingredient/tip now allow coconut, sesame/gingelly or neutral vegetable oil rather than implying one exclusive authentic choice. No cuisine index changes were required; no images or production data changed. See [Indian regional identity source review — batch 9](indian-regional-identity-source-review-batch-9-2026-12-28.md).


## Indian regional identity source review — batch 10 (desserts and tiffin) (2026-12-28)

A source-backed review covered Gulab Jamun, Gajar Ka Halwa, Kheer, Shahi Tukda, and Medu Vada. Their defining ingredients and techniques align with food-production references and regional recipes: khoya dough gently fried and syrup-soaked; carrot/milk/ghee/khoya halwa; slow-simmered rice kheer; syrup-dipped fried bread with rabri; and urad-dal doughnut fritters served with sambar/chutney. Shahi Tukda's Mughal/Awadhi association and multiple origin accounts are noted without overclaiming. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 10](indian-regional-identity-source-review-batch-10-2026-12-28.md).


## Indian regional identity source review — batch 11 (mithai) (2026-12-28)

A source-backed review covered Peda, Badam Barfi, Doodh Barfi, Kaju Katli, and Kalakand. Peda is clearly a modern milk-powder/condensed-milk shortcut rather than traditional khoya-based Mathura peda; Kalakand is a paneer/condensed-milk home-style variant. Both are described accurately as written. Badam Barfi, Doodh Barfi and Kaju Katli align with their documented milk/almond/cashew confection techniques. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 11](indian-regional-identity-source-review-batch-11-2026-12-28.md).


## Indian regional identity source review — batch 12 (chutneys and salads) (2026-12-28)

A source-backed review covered Mint Chutney, Dhaniya Chutney, Tomato Chutney, Kachumber Salad, and Mixed Vegetable Salad. The herb chutneys match common mint/coriander preparations; tomato chutney is retained as one of several South Indian cooked variations; kachumber and mixed salad match raw chopped vegetable side-dish patterns. Their descriptions and methods were retained. No images or production data changed. See [Indian regional identity source review — batch 12](indian-regional-identity-source-review-batch-12-2026-12-28.md).


## Indian regional identity source review — batch 13 (mithai) (2026-12-28)

A source-backed review covered Jalebi, Kulfi, Besan Barfi, Kopra Paak, and Rasmalai. Jalebi, besan barfi, kopra paak and rasmalai align with their documented batter/frying/syrup, roasted gram flour, coconut-khoya and chhena/rabri techniques. Kulfi's description was qualified to distinguish traditional slow-reduced milk kulfi from the recipe's condensed-milk/optional-cream home shortcut; the index was synchronized. No other recipe changes or image/production data changes were made. See [Indian regional identity source review — batch 13](indian-regional-identity-source-review-batch-13-2026-12-28.md).


## Indian regional identity source review — batch 14 (street snacks) (2026-12-28)

A source-backed review covered Aloo Tikki, Aloo Chaat, Samosa, Onion Pakoda and Vegetable Pakoda. Their potato patty/chaat, spiced potato-pea pastry, onion besan fritter and mixed-vegetable besan fritter formats align with North Indian street-food references. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 14](indian-regional-identity-source-review-batch-14-2026-12-28.md).


## Indian regional identity source review — batch 15 (chaat and curries) (2026-12-28)

A source-backed review covered Pani Puri, Pani Puri Masala, Chana Masala, Dahi Aloo, and Gobi Masala. The pani puri recipe clearly separates crisp shells, potato/chickpea filling and regional pani variations; the masala blend fits common cumin/coriander/black-salt/amchur-based spice blends. Chana masala is retained as a general North Indian chickpea curry, distinct from specific Punjabi chole. Dahi Aloo and Gobi Masala match documented home/restaurant variations. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 15](indian-regional-identity-source-review-batch-15-2026-12-28.md).


## Validation correction — Kulfi JSON (2026-12-28)

The first CI run for the Kulfi description/index update failed at cookbook time validation and index audit because the description replacement omitted a trailing JSON comma before the category field. The error was isolated to content/cookbook/data/indian/kulfi.json and did not affect other recipe records. The missing comma was restored in commit e98a52847654cf6ff9b4ebddaa53c16b88133f1c; the next full workflow must pass before the batch is considered validated.


## Indian regional identity source review — batch 16 (mains) (2026-12-28)

A source-backed review covered Matar Paneer, Aloo Gobi, Malai Kofta Curry, Chicken Curry, and Chicken Biryani. Paneer/peas tomato gravy, potato-cauliflower sabzi, fried paneer-potato koftas in creamy gravy, and yogurt-marinated chicken in onion-tomato masala all match documented home/restaurant forms. The general Chicken Biryani is correctly kept distinct from the explicitly Hyderabadi kacchi-dum recipe; its layered partially cooked rice and chicken dum method is source-supported. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 16](indian-regional-identity-source-review-batch-16-2026-12-28.md).


## Indian regional identity source review — batch 17 (gravy bases) (2026-12-28)

A source-backed review covered Brown Gravy, Red Gravy, Makhani Gravy, White Gravy (Shahi/Korma Base), and Yellow Gravy. Brown Gravy matches Hari Ghotra's North Indian/Sindhi-associated brown onion masala; red gravy is retained as a roasted-tomato house variation; makhani and white gravies align with their tomato-butter-cashew and pale onion-nut/cream base families. Yellow Gravy's description was narrowed from “classic Indian curry base” to a North Indian-style yogurt-besan base with a kadhi-like profile, and the index was synchronized. No images or production data changed. See [Indian regional identity source review — batch 17](indian-regional-identity-source-review-batch-17-2026-12-28.md).


## Indian regional identity source review — batch 18 (2026-12-28)

A source-backed review covered Homemade Kitchen King Masala, Restaurant-Style Mushroom Masala with Matar, Balushahi, Coconut-Based Gravy (Thengai Kuzhambu Style), and Kadai Mushroom. The signature mushroom-and-pea formula was relabelled as a contemporary restaurant-style Indian curry rather than a region-specific tradition. Coconut gravy's oil tip now acknowledges regional/household use of coconut, gingelly and neutral oils. Kadai Mushroom was strengthened with its defining freshly roasted/coarsely ground coriander-and-dried-chilli kadai masala, separate mushroom sauté and staged finish; the index description was synchronized. Kitchen King Masala remains an explicitly labelled homemade variant; Balushahi aligns with North Indian/Badusha techniques. No images or production data changed. See [Indian regional identity source review — batch 18](indian-regional-identity-source-review-batch-18-2026-12-28.md).


## Indian regional identity source review — batch 19 (rice and gravies) (2026-12-28)

A source-backed review covered Vegetable Pulao, Jeera Rice, Plain Rice, South Indian Coconut-Based Gravy, and White Gravy for Paneer or Chicken. Vegetable Pulao's description was corrected to reflect its actual separate-parboil/final-steam method rather than calling it one-pot. Jeera Rice and Plain Rice absorption ratios and resting methods align with basmati references. South Indian Coconut-Based Gravy was qualified as a coastal South Indian style and its oil tip now acknowledges regional variation. White Gravy's pale onion/cashew/milk/cream method aligns with hotel-management gravy references. The Indian index was synchronized. No images or production data changed. See [Indian regional identity source review — batch 19](indian-regional-identity-source-review-batch-19-2026-12-28.md).


## Indian regional identity source review — batch 20 (vegetarian snacks) (2026-12-28)

A source-backed review covered Vegetable Pakoda (Cabbage, Cauliflower & Carrot), Bread Pakoda, Vegetable Cutlets, Hara Bhara Kebab, and Paneer Tikka. Their besan/rice-flour vegetable fritter, potato-stuffed bread fritter, breadcrumb-coated vegetable patties, spinach/pea/potato kebab and yogurt-marinated grilled paneer formats match North Indian street-food and restaurant references. No recipe or index changes were justified; no images or production data changed. See [Indian regional identity source review — batch 20](indian-regional-identity-source-review-batch-20-2026-12-28.md).


## Indian regional identity source review — batch 21 (kebabs) (2026-12-28)

A source-backed review covered Chicken Tikka, Seekh Kebab, Chicken Seekh Kabab, Reshmi Kabab, and Chicken Boti Kabab. Their yogurt-spiced chicken tikka, minced-meat seekh, chicken seekh with binders, creamy Mughlai reshmi marinade and yogurt/cream-marinated boti techniques align with documented kebab forms. Chicken Boti Kabab's instruction now implements the two-stage lemon/chilli/salt then yogurt/cream/spice marinade already described in its chef tip. No index changes or image/production data changes were made. See [Indian regional identity source review — batch 21](indian-regional-identity-source-review-batch-21-2026-12-28.md).


## Indian regional identity source review — batch 22 (2026-12-28)

A source-backed review covered Paneer Shami Kebab, Tomato Shorba, Chicken Shorba, Paya Shorba, and Classic Bengali Sandesh. Paneer Shami is explicitly a vegetarian adaptation of the Awadhi meat-and-chana-dal shami family; its missing lemon-juice instruction was corrected. Tomato and chicken shorba match documented light Indian broth variations; one “sorba” typo was corrected to “shorba.” Paya's slow-cooked gelatinous trotter broth and Bengali sandesh's gently cooked chhana/sugar method are source-supported. No cuisine index changes or image/production data changes were made. See [Indian regional identity source review — batch 22](indian-regional-identity-source-review-batch-22-2026-12-28.md).


## Indian regional identity source review — batch 23 (2026-12-28)

A source-backed review covered Suji Halwa, Churma Ladoo, Rava Coconut Laddu, Poriyal, and Chicken Tandoori (Simple Yogurt Marinade). Suji Halawa's title was standardized to Suji Halwa; Churma Ladoo and Rava Coconut Laddu align with documented Rajasthani and South Indian sweet techniques. Poriyal's unsupported “Michelin-Style” title was replaced with “Restaurant-Style Presentation” and its index synchronized; image path/asset remains unchanged. Chicken Tandoori's marinade/finishing spice quantities were clarified. No image or production data changes were made. See [Indian regional identity source review — batch 23](indian-regional-identity-source-review-batch-23-2026-12-28.md).


## Indian regional identity source review — batch 24 (2026-12-28)

A source-backed review covered Tandoori Chicken (Two-Stage Marinade), Fish Curry, Special Masala Fish Curry, Dosa and Bhature. Tandoori Chicken's ¾ tsp second-marinade/¼ tsp finishing chaat-masala quantities are now explicit. Fish Curry remains a broadly described home-style coconut-milk/tomato variant rather than a single regional canonical recipe. Special Masala Fish Curry is now identified as Bengali-inspired based on its mustard oil, panch-phoron-like five-seed tempering, poppy paste and fried-fish method; the Indian index was synchronized. Dosa and Bhature align with documented South Indian fermentation and Punjabi leavened-bread methods. No images or production data changed. See [Indian regional identity source review — batch 24](indian-regional-identity-source-review-batch-24-2026-12-28.md).


## Indian regional identity source review — batch 25 (2026-12-28)

A source-backed review covered Aloo Paratha, Puri Bhaji, Curd Rice, Tomato Rice and Lemon Rice. Curd Rice now specifies Ponni/short-medium grain as preferred, with basmati as a substitute. Tomato Rice's description now distinguishes its richer restaurant-style basmati pulao method from traditional South Indian thakkali sadam, and the index was synchronized. Lemon Rice water is specified by rice variety (about 1½ cups for aged basmati, up to 2 cups for Sona Masoori). Aloo Paratha and Puri Bhaji align with North Indian breakfast forms. No images or production data changed. See [Indian regional identity source review — batch 25](indian-regional-identity-source-review-batch-25-2026-12-28.md).


## Indian regional identity source review — batch 26 (2026-12-28)

The final Indian catalogue source review covered Kashmiri Pulao. Basmati, saffron, ghee, whole spices, nuts, raisins and fresh/dried fruit align with Kashmiri pulao references. The garnish section was renamed from “Traditional Garnish” to “Garnish” and pineapple was labelled an optional restaurant-style variation, while pomegranate and apple remain fresh garnish options. No quantities, cooking method, image or production data changed. This completes the source-backed identity pass across all 126 Indian catalogue recipes, in addition to the 10 Nepali recipes. See [Indian regional identity source review — batch 26](indian-regional-identity-source-review-batch-26-2026-12-28.md).


## Final source-review validation and deployment status (2026-12-28)

- Indian source-backed regional identity review is complete for 126/126 Indian records (26 documented batches); Nepali review is complete for 10/10 records (three documented reviews). This supplements the previously completed 365/365 focused consistency audit across all 15 cuisine directories; it does not imply that every recipe in all cuisines has a separate source-backed authenticity review.
- GitHub Actions workflow run 52222625638 passed on code commit 1dda01da37549340601e8bf82527fb537d9ddbc3. It completed dependency/security checks, Prisma migration/integration tests, importer/timing tests, image audit, JSON/index/editorial validation, lint, typecheck, Next.js build and social-image smoke test. Latest main SHA at ledger update: ea87858c9e585de5edffc4b6a64e3205b2148b2f (documentation-only commit after the validated code commit).
- A production deployment was attempted for project recipes (Vercel project prj_wfuZUBWZKlp1bwIVLckX4v0HsQFj), team recipe-cms, main branch. Vercel returned HTTP 402 api-deployments-free-per-day, stating the Hobby limit of more than 100 deployments/day had been exceeded and to retry after 24 hours. No billing, plan, team, project, or deployment settings were changed. A CLI fallback was unavailable in the execution environment because no linked local checkout or Vercel CLI was present.
- The latest known READY production deployment remains dpl_7uwRKYcZCKHX9dEcnrDX2xkTvqKE, commit c778a10f1f29be56ad5ed2ca656dd9c1e4bf61f6, at https://recipes-ge9fm1lvq-recipe-cms.vercel.app (custom domain https://rcms26.vercel.app). It predates the final recipe corrections; do not treat the latest source-review batch as live in production until a new deployment succeeds.


## Arabic regional identity source review — batch 1 (2026-12-28)

A source-backed review covered Baba Ghanoush, Chicken Kabsa, Chicken Shawarma, Falafel and Fattoush Salad. Baba Ghanoush and chickpea Falafel match documented Lebanese/Palestinian variants, with regional differences recorded rather than flattened into a single canonical recipe. Chicken Kabsa follows a Saudi/Gulf stock-and-rice method with loomi and tomato; its editorial serving estimate was changed from 8 to 6 to align 2 cups dry rice with the catalogue's per-person rice portion guideline. Chicken Shawarma's description now labels the oven/skillet technique as a home-style adaptation of traditional vertical-spit shawarma. Fattoush's pomegranate molasses is now qualified as a version-specific sweet-tart addition, with explicit dressing/finishing quantities. Cuisine index descriptions/yield were synchronized. No images or production data changed. See [Arabic regional identity source review — batch 1](arabic-regional-identity-source-review-batch-1-2026-12-28.md).


## Arabic regional identity source review — batch 2 (2026-12-28)

A source-backed review covered Hummus, Tahini Paste, Tahini Sauce, Labneh, Khubz and Saj Bread. Hummus and tahini methods match Lebanese/Palestinian culinary sources; garlic-infused strained lemon is an evidenced hummus technique. Labneh's Greek-yogurt shortcut is now distinguished from the traditional from-milk method, and its ~500 g yield is labelled estimated. Flatbread research confirms Khubz (Lebanese/Syrian pocket bread) belongs to the same double-layer pocket-bread family as Pita Bread (ID 108); both catalogue records are preserved without merge pending a deliberate editorial decision. Saj remains distinct as thin pliable bread cooked on a convex griddle. No image or production data changed. See [Arabic regional identity source review — batch 2](arabic-regional-identity-source-review-batch-2-2026-12-28.md).


## Arabic regional identity source review — batch 3 (2026-12-28)

A source-backed review covered Maklouba, Mansaf, Mandi, Kofta and Kibbeh. Mansaf's ambiguous “2 cups jameed” was corrected to one ~225 g dried jameed disc reconstituted in 2 cups water; the cooked lamb is now simmered in the sauce, and Greek yogurt is clearly labelled as a shortcut substitute for jameed. Mandi's description distinguishes the stovetop home adaptation from the traditional Yemeni taboon method, and charcoal safety wording now consistently requires outdoors-only use. Kofta's 500 g minced-meat yield was changed from 4 to 3 servings to align raw meat portion guidance. Maklouba and Kibbeh remain source-consistent. Index entries were synchronized where needed; no images or production data changed. See [Arabic regional identity source review — batch 3](arabic-regional-identity-source-review-batch-3-2026-12-28.md).


## Arabic regional identity source review — batch 4 (2026-12-28)

A source-backed review covered Kabsa, Shakshuka, Shish Tawook, Lebanese Tabbouleh, Grilled Vegetable Pita and Pita Bread. Shakshuka is now described as North African/Tunisian-inspired rather than generically Arabic, reflecting scholarship on its Maghrebi roots and later adoption across the Levant. Grilled Vegetable Pita is qualified as a modern Middle Eastern-inspired combination, not a canonical regional dish. Kabsa and Chicken Kabsa remain separate related methods; Khubz and Pita Bread are documented as overlapping Levantine pocket-bread names and both records are preserved pending a deliberate editorial decision. Tabbouleh's ¾–1 cup lemon range remains flagged for batch tasting; no untested change was made. No images or production data changed. See [Arabic regional identity source review — batch 4](arabic-regional-identity-source-review-batch-4-2026-12-28.md).


## Chinese regional identity source review — batch 1 (Sichuan) (2026-12-28)

A source-backed review covered Dan Dan Noodles, Kung Pao Chicken, Fish-Flavored Eggplant, Sichuan Chicken Chili and Pan-Fried Fish with Sichuan Chili Sauce. Dan Dan Noodles and Kung Pao Chicken align with documented Chengdu/Sichuan forms. Fish-Flavored Eggplant correctly uses yúxiāng seasoning without fish; its vegetarian option now explicitly uses vegetable stock or water. Sichuan Chicken Chili is qualified as a home-style Chongqing-inspired single-fry adaptation, and the fish fillet dish as a Sichuan-inspired home-style preparation rather than a canonical named dish. Kung Pao chicken increased to 600 g for 4 servings, Sichuan chicken to 300 g for 2 servings, and fish to 600 g for 4 servings to meet catalogue portion guidance. Index entries synchronized where descriptions changed. No images or production data changed. See [Chinese regional identity source review — batch 1](chinese-regional-identity-source-review-batch-1-2026-12-28.md).


## Chinese regional identity source review — batch 2 (Cantonese sides, braises and buns) (2026-12-28)

A source-backed review covered Bok Choy with Black Mushrooms, Braised Chicken Drumsticks, Chicken Bao, Shredded Chicken with Black Bean Sauce and Chinese Stir-Fried Lettuce with Garlic. Chicken Bao is now identified as a Northern Chinese raw-filling baozi, distinct from Cantonese cooked chicken/char siu fillings. Shredded Chicken with Black Bean Sauce is qualified as a home-style Cantonese-inspired preparation; its instruction now consistently permits either chicken stock or water. Bok choy/shiitake, soy-braised drumsticks and quick wok-fried lettuce align with documented Chinese home/restaurant techniques. No images or production data changed. See [Chinese regional identity source review — batch 2](chinese-regional-identity-source-review-batch-2-2026-12-28.md).


## Chinese regional identity source review — batch 3 (fried rice and soups) (2026-12-28)

A source-backed review covered Chicken Fried Rice, Vegetable Fried Rice, Premium Vegetable Fried Rice, Tomato Egg Drop Soup and Wonton Soup. Chicken Fried Rice's chicken increased from 250 g to 450 g and its yield changed from 3–4 to 3 servings to align with the catalogue's raw boneless-meat portion standard. Tomato Egg Drop Soup's optional cornstarch slurry is now added to the simmering broth before egg ribbons are streamed in. Vegetable Fried Rice and Premium Vegetable Fried Rice remain clearly home/restaurant-style variations; Wonton Soup is a simplified pork-shrimp wonton soup rather than a full Hong Kong wonton noodle soup. No images or production data changed. See [Chinese regional identity source review — batch 3](chinese-regional-identity-source-review-batch-3-2026-12-28.md).


## Chinese regional identity source review — batch 4 (Chinese-American and Indo-Chinese) (2026-12-28)

A source-backed review covered Sweet and Sour Chicken, Hot Garlic Chicken, Chicken Chili, Hot Garlic with Chinese Vegetables and Honey Chili Vegetable Balls. Sweet and Sour Chicken is now explicitly identified as Chinese-American takeout style; pineapple juice is an optional fruity addition rather than an authenticity marker. Hot Garlic Chicken and Honey Chili Vegetable Balls are qualified as Indo-Chinese restaurant dishes, and Chicken Chili retains its existing Indo-Chinese identity. Chicken quantities increased to 600 g for 4 servings in Sweet and Sour Chicken, Hot Garlic Chicken and Chicken Chili to align raw boneless-meat portion guidance. Hot Garlic with Chinese Vegetables remains a modern restaurant-style stir-fry. No images or production data changed. See [Chinese regional identity source review — batch 4](chinese-regional-identity-source-review-batch-4-2026-12-28.md).


## Chinese regional identity source review — batch 5 (tofu soup and cold salads) (2026-12-28)

A source-backed review covered Bean Curd Soup, Cabbage Salad, Chinese Cucumber Salad, Glass Noodle Salad and Julienne Carrot Salad. Bean Curd Soup is retained as a flexible home-style tofu soup; smashed cucumber salad aligns with pāi huáng guā. Cabbage Salad's optional fish sauce is now identified as a Southeast Asian-inspired variation. Glass Noodle Salad is identified as a Chinese cold mung-bean noodle salad (liángbàn fěnsī)-inspired preparation, with Thai basil qualified as a Southeast Asian option. Julienne Carrot Salad is described as a modern Chinese-inspired cold salad. No images or production data changed. See [Chinese regional identity source review — batch 5](chinese-regional-identity-source-review-batch-5-2026-12-28.md).


## Chinese regional identity source review — batch 6 (condiments and spice blends) (2026-12-28)

A source-backed review covered Chili Oil, Mala Chili Oil, Hot Chili Sauce, Hot Garlic Sauce and Five-Spice Powder. The two chili oils are now differentiated in their descriptions: a general aromatic chili oil with modest Sichuan peppercorn versus a distinctly málà version with a higher peppercorn dose. Hot Chili Sauce is identified as a thick Sichuan chili paste condiment built on Pixian doubanjiang and douchi; Hot Garlic Sauce is qualified as a flexible restaurant-style sauce; Five-Spice Powder is identified as one household blend variation. Fresh-aromatic infused oils retain their existing refrigerated 4-day limit, consistent with extension food-safety guidance. No images or production data changed. See [Chinese regional identity source review — batch 6](chinese-regional-identity-source-review-batch-6-2026-12-28.md).


## Chinese regional identity source review — batch 7 (noodles, steamed bread and spring rolls) (2026-12-28)

A source-backed review covered Homemade Chinese Noodles with Stir-Fried Vegetables, Stir-Fried Vegetables with Oyster Sauce & Noodles, Vegetable Noodle Soup, Mantou and Spring Rolls. The homemade noodle recipe is correctly hand-rolled/hand-cut rather than hand-pulled; its description no longer claims a home wok guarantees restaurant-level wok hei. Spring Rolls now distinguish thin store-bought skins from the optional rolled-dough home wrapper shortcut. Mantou remains correctly distinct from filled baozi, and the vegetable noodle soup remains a flexible Chinese-style home soup. No images or production data changed. See [Chinese regional identity source review — batch 7](chinese-regional-identity-source-review-batch-7-2026-12-28.md).


## Chinese regional identity source review — batch 8 (restaurant salads, soups and Sichuan potato) (2026-12-28)

A source-backed review covered Chinese Chicken Salad, Honey Glazed Mushrooms, Hot and Sour Soup, Vegetarian/Vegan Hot and Sour Soup and Sichuan Sour-Spicy Potato Strips. Chinese Chicken Salad is now identified as a California-origin Chinese-American restaurant salad popularized by Madame Wu; creamy mayo/yogurt is a modern variation. Honey Glazed Mushrooms is qualified as a modern restaurant-style dish. Both hot-and-sour soups are labelled as Chinese restaurant-style, with the vegan recipe explicitly a plant-based adaptation. Sichuan potato serving suggestions now pair it with rice and Sichuan/Chinese mains, not Hakka noodles/Indo-Chinese dishes. No images or production data changed. See [Chinese regional identity source review — batch 8](chinese-regional-identity-source-review-batch-8-2026-12-28.md).


## Chinese regional identity source review — batch 9 (completion) (2026-12-28)

The final Chinese source-review batch covered Soft Fried Chicken with Hot Bean Sauce and Vegetable Manchurian. The doubanjiang chicken description now identifies it as a Sichuan-inspired home/restaurant preparation and its chicken quantity increased from 500 g to 600 g for 4 servings. Vegetable Manchurian is explicitly identified as an Indo-Chinese creation, not a Chinese regional dish. This completes the source-backed regional identity pass across all 42 Chinese-directory recipes (9 documented batches). No images or production data changed. See [Chinese regional identity source review — batch 9](chinese-regional-identity-source-review-batch-9-2026-12-28.md).


## Italian regional identity source review — batch 1 (2026-12-28)

A source-backed review covered Caprese Salad, Chicken Cacciatore, Chicken Parmigiana, Chicken Piccata and Creamy Fettuccine Alfredo. Caprese is correctly built around tomato, fresh mozzarella/fiordilatte, basil and olive oil, with balsamic already qualified as nontraditional. Chicken Cacciatore's description now identifies its tomato-based regional variation and notes that Roman cacciatora may be made without tomatoes. Chicken Piccata is now explicitly labelled an Italian-American adaptation of Italian piccata/scaloppine. Chicken Parmigiana and cream-enriched Fettuccine Alfredo already correctly identify their Italian-American style. No images or production data changed. See [Italian regional identity source review — batch 1](italian-regional-identity-source-review-batch-1-2026-12-28.md).


## Italian regional identity source review — batch 2 (2026-12-28)

A source-backed review covered Enriched Pizza Dough, Fettuccine with Basil Pesto, Fresh Egg Pasta Dough, Hawaiian Pizza and Italian Herb Seasoning. Enriched Pizza Dough is now explicitly distinguished from Neapolitan TSG dough; Pesto is described as a home-style Genovese-inspired version with lemon as a modern optional addition; fresh egg dough is qualified as an Emilian-inspired home variation with salt/optional oil. Hawaiian Pizza is identified as Canadian-origin (Sam Panopoulos, Chatham, 1962), not an Italian regional classic. Italian Herb Seasoning is labelled an American-style pantry blend inspired by Italian herbs. No images or production data changed. See [Italian regional identity source review — batch 2](italian-regional-identity-source-review-batch-2-2026-12-28.md).


## Italian regional identity source review — batch 3 (ravioli and pizza) (2026-12-28)

A source-backed review covered Mushroom Ravioli with Cream Sauce, Neapolitan Pizza, Pizza alla Funghi, Classic Pizza Dough and Pizza Margherita. Neapolitan Pizza's name/description now explicitly identify it as a home-oven adaptation rather than a strict Pizza Napoletana TSG formula because its hydration, salt ratio, cold fermentation and bake differ from AVPN/TSG rules. Pizza Margherita's optional garlic is qualified as a home-style accent. Mushroom ravioli and mushroom pizza remain flexible home-style variations, while the generic Classic Pizza Dough is not labelled Neapolitan. No images or production data changed. See [Italian regional identity source review — batch 3](italian-regional-identity-source-review-batch-3-2026-12-28.md).


## Italian regional identity source review — batch 4 (sauces and classic pasta) (2026-12-28)

A source-backed review covered Cooked Italian Pizza Sauce, Chicken Pizza, Spaghetti Aglio e Olio, Spaghetti with Bolognese-Style Ragù, Spaghetti Carbonara and Italian Tomato Sauce. Chicken Pizza's topping increased from 200 g to 300 g for two individual pizzas. Spaghetti Carbonara's guanciale/egg/Pecorino ratio was scaled to the Accademia Italiana della Cucina reference for 200 g pasta: 50 g guanciale, one whole egg plus one yolk and 35 g Pecorino. Bolognese's description now distinguishes the home-style inspired sauce and international spaghetti pairing from traditional tagliatelle in Bologna. Cooked pizza sauce remains distinct from raw Neapolitan tomato sauce; aglio e olio and sugo al pomodoro remain source-consistent. No images or production data changed. See [Italian regional identity source review — batch 4](italian-regional-identity-source-review-batch-4-2026-12-28.md).


## Thai regional identity source review — batch 1 (2026-12-28)

A source-backed review covered Thai Chicken Satay, Gaeng Garee Curry Paste, Gai Pad Khing, Gai Thod and Khao Moo Daeng. Satay is now described as a Southeast Asian skewer tradition adopted into Thai cuisine; ground roasted peanuts are the primary satay sauce ingredient, with peanut butter as a convenience substitute. Gaeng garee is qualified as a Thai Muslim/South Asian-influenced yellow curry paste, distinct from southern gaeng lueang. Gai Pad Khing chicken increased to 600 g for 4 servings. Gai Thod's Isan-style nam jim jaew accompaniment and distinction from Hat Yai fried chicken are clarified; yield is now 4 servings. Khao Moo Daeng is identified as Thai-Chinese and its gravy now includes tao jiew and toasted sesame seeds. No images or production data changed. See [Thai regional identity source review — batch 1](thai-regional-identity-source-review-batch-1-2026-12-28.md).


## Thai regional identity source review — batch 2 (2026-12-28)

A source-backed review covered Khao Soi Kai, Green Curry Paste, Pad Thai, Por Pia Tod and Red Curry Paste. Khao Soi's Northern Thai identity and boiled/fried egg-noodle presentation are retained; bone-in chicken increased to 1 kg for 4 servings and broth to 800 ml. Pad Thai now includes optional dried shrimp and sweet preserved radish, uses Chinese chives or spring onion, and keeps lime as a table condiment rather than adding it to the sauce; optional chicken increased to 300 g for 2 servings. Green/red curry pastes and Por Pia Tod align with Thai sources and were retained. No images or production data changed. See [Thai regional identity source review — batch 2](thai-regional-identity-source-review-batch-2-2026-12-28.md).


## Thai regional identity source review — batch 3 (completion) (2026-12-28)

The final Thai source-review batch covered Sweet Eggplant and Oyster Mushroom Stir-Fry, Tofu Larb, Tom Kha Gai and Tom Yum Gai. Tofu Larb's method now consistently uses light soy or vegan fish sauce. Tom Kha Gai and Tom Yum Gai are clarified as four starter portions. Tom Yum Nam Khon now uses evaporated milk, not coconut milk, which would move the soup toward tom kha. The eggplant/mushroom stir-fry remains a flexible home-style Thai vegetable dish. This completes the source-backed regional identity review of all 14 Thai-directory recipes (3 batches). No images or production data changed. See [Thai regional identity source review — batch 3](thai-regional-identity-source-review-batch-3-2026-12-28.md).


## Turkish regional identity source review — batch 1 (2026-12-28)

A source-backed review covered Adana Kebab, Pistachio Baklava, Hünkar Beğendi, İskender Kebab, Künefe and Tulumba. Adana Kebab is now titled as an Adana-style home variation because its extra pepper paste/paprika/cumin differ from the protected GI formula. Baklava now distinguishes store-bought filo from traditional yufka and makes rosewater optional. İskender Kebab is identified as a pan-seared home adaptation of Bursa's vertical-spit original. Künefe now identifies fresh Antakya künefe cheese as traditional and mozzarella as a substitute; rosewater is optional. Tulumba's semolina/starch dough is labelled a home variation. Hünkar Beğendi remains consistent with Turkish sources. No images or production data changed. See [Turkish regional identity source review — batch 1](turkish-regional-identity-source-review-batch-1-2026-12-28.md).


## Mexican regional identity source review — batch 1 (2026-12-28)

A source-backed review covered Entomatado de Pollo, Salsa Roja, Salsa Verde, Corn Tortillas and Flour Tortillas. Entomatado de Pollo is now identified as a roasted-tomato/poblano home variation within a broader Mexican dish family. Flour Tortillas are identified as Northern Mexican-style, with baking powder optional. Salsa Roja and Salsa Verde reflect documented Mexican regional/home variations; corn tortillas correctly use nixtamalized masa harina. No images or production data changed. See [Mexican regional identity source review — batch 1](mexican-regional-identity-source-review-batch-1-2026-12-28.md).


## Mexican regional identity source review — batch 2 (2026-12-28)

A source-backed review covered Chicken Enchiladas, Chicken Fajitas, Chicken Quesadillas, Chicken Tacos and Chimichangas. Chicken Fajitas are correctly labelled Tex-Mex with Mexican ranch-worker roots. Chicken Quesadillas are now qualified as a Northern Mexican/Tex-Mex flour-tortilla restaurant style rather than a universal Mexican form; chicken increased to 600 g for 4 servings. Chicken Tacos increased to 600 g for 4 servings. Chimichangas are now identified as a Southwestern/Tex-Mex deep-fried burrito with disputed Arizona/Southwest origin, and cooked meat filling increased to 500 g for 4 large parcels. Enchiladas remain a source-consistent rolled corn-tortilla/chile-sauce preparation. No images or production data changed. See [Mexican regional identity source review — batch 2](mexican-regional-identity-source-review-batch-2-2026-12-28.md).


## Mexican regional identity source review — batch 3 (nachos and totopos) (2026-12-28)

A source-backed review covered Classic Loaded Nachos, Vegetarian Loaded Nachos, Nachos with Roasted Corn Salsa, Nachos with Roasted Tomato Salsa Roja and Homemade Tortilla Chips. The four loaded nachos descriptions now distinguish the Piedras Negras, Coahuila origin of the original cheese-and-jalapeño snack from later U.S./Tex-Mex loaded restaurant/party variations. Homemade Tortilla Chips are correctly identified as Mexican totopos. No images or production data changed. See [Mexican regional identity source review — batch 3](mexican-regional-identity-source-review-batch-3-2026-12-28.md).


## Mexican regional identity source review — batch 4 (guacamole, salads and arroz rojo) (2026-12-28)

A source-backed review covered Guacamole, Mexican Chicken Salad, Mexican Chopped Salad, Mexican Street Corn Salad/Esquites and Mexican Rice. Guacamole's optional tomato and cumin are retained because Mexican regional versions vary. Mexican Chicken Salad and Mexican Chopped Salad are now described as modern Mexican-American/Southwestern restaurant-style salads; chicken increased to 600 g for 4 servings. Mexican Street Corn Salad is qualified as a charred-corn home variation of esquites. Arroz Rojo follows the documented rinse/toast/tomato-base method. No images or production data changed. See [Mexican regional identity source review — batch 4](mexican-regional-identity-source-review-batch-4-2026-12-28.md).


## Mexican regional identity source review — batch 5 (completion) (2026-12-28)

The final Mexican source-review batch covered Mushroom Burrito, Mushroom Tostadas, Paneer Enchiladas, Quick Mexican Crema and Spicy Black Beans with Tortilla Chips. Mushroom Burrito is now identified as a Northern Mexican flour-tortilla base with a modern vegetarian filling. Mushroom Tostadas' optional soy sauce is labelled a fusion-style addition. Paneer Enchiladas remains clearly identified as Mexican-Indian fusion; sour-cream crema and spicy beans already disclose their home-style/substitute status. This completes the source-backed regional identity review of all 25 Mexican-directory recipes (5 batches). No images or production data changed. See [Mexican regional identity source review — batch 5](mexican-regional-identity-source-review-batch-5-2026-12-28.md).


## Continental regional identity source review — batch 1 (French foundations and Buffalo wings) (2026-12-28)

A source-backed review covered Baked Fish with Orange-Ginger Gel, Béchamel Sauce, Boiled Eggs, Bouquet Garni and Buffalo Wings. Béchamel and bouquet garni align with French culinary references; boiled eggs are a general method and the orange-ginger fish is a contemporary plated dish. Buffalo Wings' description now identifies its Buffalo, New York origin and distinguishes the home-style sauce from the exact Anchor Bar formula. No images or production data changed. See [Continental regional identity source review — batch 1](continental-regional-identity-source-review-batch-1-2026-12-28.md).


## Continental regional identity source review — batch 2 (chicken classics and American restaurant dishes) (2026-12-28)

A source-backed review covered Cheese and Potato Balls, Chicken à la Kiev, Chicken à la King, Chicken Broth and Chicken Cordon Bleu. Chicken Kyiv/Kiev's description now acknowledges its contested origins and French/Eastern European cutlet lineage. Chicken à la King is identified as an American restaurant classic with disputed late-19th-century origins. Chicken Cordon Bleu is identified as an American chicken dish inspired by European cutlet traditions; the Swiss pork/veal version is distinct. Cheese and Potato Balls and Chicken Broth remain accurately generic/classical preparations. No images or production data changed. See [Continental regional identity source review — batch 2](continental-regional-identity-source-review-batch-2-2026-12-28.md).


## Continental regional identity source review — batch 3 (Hungarian, Central European and restaurant-style chicken) (2026-12-28)

A source-backed review covered Chicken Goulash, Chicken Hawaii Salad, Chicken Schnitzel, Chicken Soup and Chicken Supreme. Chicken Goulash was renamed Hungarian Chicken Paprikash (Paprikás Csirke), since the chicken/paprika/sour-cream formula is paprikash rather than beef goulash. Chicken Hawaii Salad is now qualified as a retro Continental-style chicken-pineapple salad, not a traditional Hawaiian dish. Chicken Schnitzel is distinguished from protected veal Wiener Schnitzel. Chicken Supreme is described as a modern Continental interpretation of a classical velouté-based sauce. Chicken Soup remains a sound clear-stock preparation. No images or production data changed. See [Continental regional identity source review — batch 3](continental-regional-identity-source-review-batch-3-2026-12-28.md).


## Continental regional identity source review — batch 4 (Caesar, ballotine and modern preparations) (2026-12-28)

A source-backed review covered Chilled Watermelon & Feta Soup, Cilantro Yogurt Chicken, Classic Caesar Salad, Classic Chicken Ballotine and Classic French-style Omelet. Caesar Salad is now described as a Tijuana, Mexico, creation associated with Caesar Cardini in 1924, with anchovies/garlic/Dijon/lemon identified as later common additions. Watermelon-Feta Soup is qualified as a modern Mediterranean-inspired chilled starter; Cilantro Yogurt Chicken as a contemporary fusion preparation. Ballotine and French omelet methods align with classical French technique. No images or production data changed. See [Continental regional identity source review — batch 4](continental-regional-identity-source-review-batch-4-2026-12-28.md).


## Continental regional identity source review — batch 5 (American classics and French techniques) (2026-12-28)

A source-backed review covered Classic French Toast, Classic Hamburger, Club Sandwich, Cornflakes-Coated Chicken and Court Bouillon. Pain Perdu is now distinguished from the modern brioche/challah maple-berry brunch variation. Hamburger, Club Sandwich and cornflake-coated chicken are identified as American-origin/home-style preparations, not Continental regional classics. Court-bouillon remains consistent with French poaching technique. No images or production data changed. See [Continental regional identity source review — batch 5](continental-regional-identity-source-review-batch-5-2026-12-28.md).


## Continental regional identity source review — batch 6 (classical cream-soup methods) (2026-12-28)

A source-backed review covered Cream of Green Peas, Cream of Mushroom, Cream of Spinach, Cream of Tomato and Creamy Cauliflower Soup. All five align with recognized cream-soup/purée techniques: sweat aromatics/vegetables, simmer until tender, purée/strain as appropriate, and finish with cream without boiling. Mushroom uses a roux; green peas, spinach and cauliflower use purée/starch body; tomato uses a roux-thickened tomato-stock base. No changes were justified. See [Continental regional identity source review — batch 6](continental-regional-identity-source-review-batch-6-2026-12-28.md).


## Continental regional identity source review — batch 7 (American brunch, British fish fingers and French sauce) (2026-12-28)

A source-backed review covered Crispy Chicken Strips with Garlic-Herb Aioli, Egg Mayonnaise, Eggs Benedict, Espagnole Sauce and Fish Fingers. Chicken strips are now identified as American buttermilk fried chicken, and the egg-yolk sauce as a modern aioli-style mayonnaise. Eggs Benedict is identified as an American/New York brunch dish with disputed origin stories. Fish Fingers is identified as a British-style product reference launched in the UK in 1955, while clarifying that the recipe is a fresh-fish home version. Egg mayonnaise and Espagnole remain source-consistent. No images or production data changed. See [Continental regional identity source review — batch 7](continental-regional-identity-source-review-batch-7-2026-12-28.md).


## Continental regional identity source review — batch 8 (Florentine, French onion soup and fried foods) (2026-12-28)

A source-backed review covered Fish Florentine, French Onion Soup, Fried Eggs, Fried Fish with Tartar Sauce and Fried Ravioli. Fish Florentine now explains that à la Florentine is a French term for spinach/Mornay preparation, not necessarily a Florence origin. Fried Fish is qualified as a Western pub-style battered-fish preparation inspired by British fish-and-chip traditions. Fried Ravioli is renamed St. Louis-Style Toasted Ravioli (Fried Ravioli), identifying its Italian-American St. Louis origin and clarifying that it is deep-fried despite the name. French Onion Soup and Fried Eggs remain source-consistent. No images or production data changed. See [Continental regional identity source review — batch 8](continental-regional-identity-source-review-batch-8-2026-12-28.md).


## Continental regional identity source review — batch 9 (club sandwiches, sizzlers and composed plates) (2026-12-28)

A source-backed review covered Grilled Chicken & Avocado Club Sandwich, the Hasselback chicken plate, Grilled Chicken Sizzler, the Tuscan-potato chicken plate and Grilled Eggplant Salad. The club sandwich is identified as an American hotel/clubhouse format with avocado as a modern café variation. Hasselback potato is identified as a Swedish preparation from Stockholm. Grilled Chicken Sizzler is qualified as an Indian restaurant-style hot-plate dish, and the Tuscan potatoes as an inspired side rather than a traditional regional recipe. Grilled Eggplant Salad remains a flexible Mediterranean-inspired salad. No images or production data changed. See [Continental regional identity source review — batch 9](continental-regional-identity-source-review-batch-9-2026-12-28.md).


## Continental regional identity source review — batch 10 (Greek salad and American breakfast/steakhouse dishes) (2026-12-28)

A source-backed review covered Greek Salad (Horiatiki), Grilled Pork Chops with Mustard & Sage, Grilled Steaks with Hollandaise, Hamburger and Hash Brown Potatoes. Horiatiki's red-wine vinegar is now optional because Greek versions differ on vinegar versus olive oil/tomato juices. Steak with Hollandaise is identified as a modern steakhouse pairing using a classical French sauce. Hamburger is identified as American-style. Hash browns are distinguished from Swiss rösti by the use of raw grated potato. Pork chops remain a generic Western grill preparation. No images or production data changed. See [Continental regional identity source review — batch 10](continental-regional-identity-source-review-batch-10-2026-12-28.md).


## Continental regional identity source review — batch 11 (French sauces, navarin and American party food) (2026-12-28)

A source-backed review covered Hollandaise Sauce, Southern-Style Buttermilk Fried Chicken, Lamb Stew Printanière, Mayonnaise and Deep-Fried Ketchup-Glazed Meatballs. Lamb Stew Printanière is now named Navarin d'Agneau Printanier; 500 g new potatoes were added to align with Julia Child and Escoffier's spring-vegetable formula. Mayonnaise's description now treats the Mahón/French etymology as disputed. Ketchup-glazed meatballs are identified as an American party-food variation. Hollandaise and Southern-style fried chicken remain consistent. No images or production data changed. See [Continental regional identity source review — batch 11](continental-regional-identity-source-review-batch-11-2026-12-28.md).


## Continental regional identity source review — batch 12 (Italian-American meatballs, shashlik and French aromatics) (2026-12-28)

A source-backed review covered Meatballs with Tomato Sauce, Mini Chicken Shashliks, Mirepoix, Mixed Green Julienne Salad and Mutton Broth. Meatballs with Tomato Sauce is now identified as Italian-American and increased to 600 g meat for 4 servings. Mini Chicken Shashliks is renamed Yogurt-Marinated Chicken Skewers (Shashlik-Inspired), clarifying the Caucasus/Central Asian inspiration versus its fusion marinade; chicken increased to 600 g for 4 servings. Mutton Broth is renamed Mutton Stock (Clear Broth) to distinguish clear stock from traditional British barley/vegetable broth. Mirepoix and Mixed Green Julienne Salad remain consistent. No images or production data changed. See [Continental regional identity source review — batch 12](continental-regional-identity-source-review-batch-12-2026-12-28.md).


## Continental regional identity source review — batch 13 (Niçoise, omelet and pub sides) (2026-12-28)

A source-backed review covered Niçoise Salad, Omelet, Onion Rings, Pan-Seared Pork Chops with Mustard Cream Sauce and Pan-Seared Seabass with Lemon Butter Beurre Blanc. Niçoise's existing variation note is retained. Omelet is now identified as a Western diner-style stuffed version, distinct from the plain French omelette. Onion Rings are identified as an American pub/diner side with a modern buttermilk/panko crust. Pork chops and seabass remain modern restaurant preparations using French-inspired mustard cream and beurre blanc respectively. No images or production data changed. See [Continental regional identity source review — batch 13](continental-regional-identity-source-review-batch-13-2026-12-28.md).


## Continental regional identity source review — batch 14 (modern brunch, salads and chilled soups) (2026-12-28)

A source-backed review covered Pan-Seared Seabass with Lemon Butter Sauce, Buttermilk Pancakes, Mediterranean Pasta Salad, Pineapple/Cheese/Cherry Sticks and Pineapple Gazpacho. All five are already accurately scoped: quick lemon-caper pan sauce distinct from beurre blanc, American buttermilk pancakes, modern Mediterranean pasta salad, retro Western canapé and fruit variation inspired by Andalusian gazpacho. No recipe or index changes were justified. See [Continental regional identity source review — batch 14](continental-regional-identity-source-review-batch-14-2026-12-28.md).


## Continental regional identity source review — batch 15 (poached dishes and French potato preparations) (2026-12-28)

A source-backed review covered Poached Eggs, Poached Fish Florentine, Pomme Purée, Potage Parmentier and Potato Croquettes. Poached Fish Florentine now clarifies that à la Florentine is a French spinach preparation term, not necessarily a Florence origin. Pomme Purée and Potage Parmentier follow classical French methods; potato croquettes are correctly treated as a flexible international preparation. Poached Eggs is a general technique with appropriate food-safety guidance. No other changes were justified. See [Continental regional identity source review — batch 15](continental-regional-identity-source-review-batch-15-2026-12-28.md).


## Continental regional identity source review — batch 16 (Vichyssoise and prawn classics) (2026-12-28)

A source-backed review covered Potato Egg Salad, Vichyssoise, Prawn Bisque, Prawn Cocktail and Roasted White Fish with Orange-Ginger Butter Sauce. Vichyssoise is now identified as Louis Diat's 1917 New York/Ritz-Carlton creation inspired by French potato-leek soup. Prawn Bisque is qualified as a modern French-style roux-thickened version. Prawn Cocktail is identified as the British Marie Rose version that evolved from American seafood cocktail. Potato Egg Salad and orange-ginger fish remain accurately generic/contemporary. No images or production data changed. See [Continental regional identity source review — batch 16](continental-regional-identity-source-review-batch-16-2026-12-28.md).


## Continental regional identity source review — batch 17 (Olivier salad, egg cookery and French sauce tomate) (2026-12-28)

A source-backed review covered Russian Salad/Olivier, Scrambled Eggs, Steamed Fish with Hollandaise, Supreme of Chicken with Mushroom Velouté and Tomate Sauce. Russian Salad is now described as the modern Russian/Soviet-style version descended from Lucien Olivier's elaborate 1860s Moscow original. Scrambled Eggs is identified as French-style soft curds. Tomate Sauce is renamed French-Style Tomato Sauce (Sauce Tomate) and clarified as a lighter no-roux home variation rather than Escoffier's strict mother-sauce formula. Steamed fish and chicken supreme remain contemporary restaurant pairings. No images or production data changed. See [Continental regional identity source review — batch 17](continental-regional-identity-source-review-batch-17-2026-12-28.md).


## Continental regional identity source review — batch 18 (completion) (2026-12-28)

The final Continental source-review batch covered Vegetable Rice Salad, Velouté Sauce, Classic Waffles and Waldorf Salad. Waffles are now identified as American-style baking-powder waffles, distinct from Brussels/Liège Belgian varieties. Waldorf Salad now distinguishes the 1893 New York original (apples, celery and mayonnaise) from later walnut/grape additions. Vegetable Rice Salad remains a generic Western/Mediterranean-style preparation; Velouté Sauce follows classical French mother-sauce technique. This completes the source-backed regional identity review of all 89 Continental-directory recipes (18 batches). No images or production data changed. See [Continental regional identity source review — batch 18](continental-regional-identity-source-review-batch-18-2026-12-28.md).


## Indo-Chinese regional identity source review — batch 2 (completion) (2026-12-28)

The final Indo-Chinese source-review batch covered Butter Garlic Chicken, Chicken Manchow Soup, Manchow Soup and Vegetable Manchow Soup; Potato Chili was reviewed in the earlier small-cuisines source-review batch. Butter Garlic Chicken increased to 600 g for 4 servings. Vegetable Manchow Soup now clarifies that optional egg makes it ovo-vegetarian and must be omitted for a fully plant-based version. All four soups/mains are correctly described as Indo-Chinese restaurant-style adaptations, not traditional Chinese regional dishes. This completes the source-backed identity review of all five Indo-Chinese records. No images or production data changed. See [Indo-Chinese regional identity source review — batch 2](indo-chinese-regional-identity-source-review-batch-2-2026-12-28.md).


## Catalogue-wide regional identity source review completion (2026-12-28)

- **365/365 existing recipe records reviewed** across 15 cuisine folders.
- Coverage: Arabic 22; Chinese 42; Continental 89; Indian 126; Italian 21; Mexican 25; Nepali 10; Thai 14; Turkish 6; Indo-Chinese 5; Malaysian 1; Spanish 1; Tibetan 1; Vietnamese 1; American 1.
- Source-backed reviews are recorded in cuisine/batch documents and consolidated in [Recipe Catalogue Regional Identity Review Index](recipe-regional-identity-review-index-2026-12-28.md).
- The pass distinguishes traditional regional dishes from modern restaurant versions, diaspora adaptations, fusion dishes and recipes with disputed origins. It is an editorial/source review, not a claim that all 365 recipes were physically retested.
- No new recipes were added, no generated cookbook images were replaced or deleted, and no production database records were changed.


## Continental regional identity source review — batch 5 (pain perdu, American sandwiches and poaching liquid) (2026-12-28)

A source-backed review covered Classic French Toast (Pain Perdu), Classic Hamburger, Club Sandwich, Cornflakes-Coated Chicken and Court Bouillon. Their current descriptions already distinguish the French stale-bread preparation, American burger and club sandwich histories, modern American cornflake-crusted chicken, and French fish-poaching liquid. The club sandwich's disputed origin and later triple-decker form are accurately qualified. No recipe/index edits were justified; no images or production data changed. See [Continental regional identity source review — batch 5](continental-regional-identity-source-review-batch-5-2026-12-28.md).


## American regional identity source review (2026-12-28)

The final single-recipe cuisine review covered Baked Macaroni and Cheese. Its American baked-casserole identity and current cheddar/roux/panko formula are source-consistent; the description already avoids claiming Jefferson invented the dish. Historical sources trace earlier European pasta-and-cheese antecedents, the 1802 White House macaroni pie and Mary Randolph's 1824 recipe. No recipe change was justified. See [American regional identity source review](american-regional-identity-source-review-2026-12-28.md).


## Continental culinary-method source review — batch 6 (five cream and purée soups) (2026-12-28)

A source-backed technique review covered Cream of Green Peas, Cream of Mushroom, Cream of Spinach, Cream of Tomato and Creamy Cauliflower soups. All five follow sound cream/purée soup methods: controlled vegetable cooking, puréeing, optional straining and dairy finishing without boiling. Spinach blanching and the tomato soup's pale roux are supported by professional culinary references. No recipe/index edits were justified; no images or production data changed. See [Continental culinary-method source review — batch 6](continental-culinary-method-source-review-batch-6-2026-12-28.md).


## Continental regional identity source review — batch 7 (egg dishes, espagnole and British fish fingers) (2026-12-28)

A source-backed review covered Crispy Chicken Strips with Garlic-Herb Aioli, Egg Mayonnaise, Eggs Benedict, Espagnole Sauce and Fish Fingers. Eggs Benedict's competing New York origin stories remain qualified; fish fingers are correctly identified as a British convenience-food form introduced in 1955, with this recipe a fresh-fish home version. Espagnole's description now identifies the current preparation as a simplified home-scale version of the classical French brown mother sauce. The aioli-style mayonnaise terminology and egg safety controls were retained. No images or production data changed. See [Continental regional identity source review — batch 7](continental-regional-identity-source-review-batch-7-2026-12-28.md).


## Continental regional identity source review — batch 8 (Florentine fish, onion soup and fried preparations) (2026-12-28)

A source-backed review covered Fish Florentine, French Onion Soup, Fried Eggs, Fried Fish with Tartar Sauce and St. Louis-Style Toasted Ravioli. Fish Florentine correctly uses the French culinary meaning of à la Florentine (spinach, often Mornay), not a claim of Florentine origin. French onion soup, fried-egg technique and British-inspired pub fish are sound; the ravioli record correctly explains that “toasted” ravioli are breaded and fried and acknowledges St. Louis origin disputes. No recipe/index edits were justified; no images or production data changed. See [Continental regional identity source review — batch 8](continental-regional-identity-source-review-batch-8-2026-12-28.md).


## Continental regional identity source review — batch 9 (Greek salad and restaurant-style chicken plates) (2026-12-28)

A source-backed review covered Greek Salad (Horiatiki), Grilled Chicken & Avocado Club Sandwich, the Hasselback chicken plate, Grilled Chicken Sizzler and the Tuscan-inspired chicken plate. Horiatiki matches traditional Greek salad structure; Hasselback is correctly identified as Swedish; the other plated combinations are modern restaurant/café variations. Grilled Chicken Sizzler's description now explains the Indian adaptation of the California sizzling-platter concept and clarifies that this home version is not a traditional regional Indian preparation. No images or production data changed. See [Continental regional identity source review — batch 9](continental-regional-identity-source-review-batch-9-2026-12-28.md).


## Final catalogue review validation and production deployment checkpoint (2026-12-28)

- Regional identity/source review: **365/365** existing recipe records across 15 cuisine folders; consolidated index: [Recipe Catalogue Regional Identity Review Index](recipe-regional-identity-review-index-2026-12-28.md).
- Focused JSON/formatting/content consistency audit: **365/365** recipe files previously completed; cookbook validator/index/editorial audits are included in CI.
- Latest full GitHub Actions run: [52229880419](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52229880419) — **success** on code commit `81bbfae5998b4da58b9dc07c39a4802daa218d85`. Dependency/security checks, Prisma migrations, importer/timing tests, duplicate/source identity audits, image audit, JSON/index/editorial validation, lint, typecheck, Next.js production build and social-image smoke test all passed. Commits after this code SHA are documentation-only; latest `main` at this checkpoint: `a8821c75020355597da26900faf2cb3aa7f37351`.
- Production alias `https://rcms26.vercel.app` currently resolves to READY deployment `dpl_DdEFmfnwtVbpHUDUUM1z4AG5VhYu`, source commit `6b4b4fbea0d9ba5c80e5eec07d9d20a1d326099a`. The deployment predates the latest recipe corrections.
- A production deployment of latest `main` was attempted after CI success. Vercel returned HTTP 402 `api-deployments-free-per-day` with `retryAfter=86400` (more than 100 deployments in the daily allowance). The CLI fallback is not usable here because no linked local checkout/CLI session is available. No billing, plan, team, project or deployment settings were changed.
- Therefore the latest recipe corrections are validated and committed to GitHub `main`, but **not yet confirmed live in production**. Do not claim the production site includes them until a new deployment reaches READY and post-deployment smoke tests pass.
- No new recipes were added, no generated images were replaced/deleted, and no production database records were changed by this review.


## Post-review full-suite revalidation (2026-12-28)

- The last recipe-code changes after the earlier passing run were limited to the French sauce tomate description/index sync, the French Espagnole sauce scope clarification, and the Indian-style sizzler description/index sync. GitHub Actions run [52230316135](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52230316135) passed on code commit `efe82a84b0437332203c983d38ed5edc2f15b36a`; all later commits through `e87b4892c588e5889d55f1fb45eb2a54f6f96537` are documentation-only.
- The run passed dependency/security checks, Prisma generation and CI migrations, importer/timing tests, duplicate/source identity audits, image audit, cookbook JSON/index/editorial validation, lint, typecheck, Next.js production build and social-image smoke test.
- Rechecked Vercel production deployments after the successful run: the latest READY deployment is still `dpl_DdEFmfnwtVbpHUDUUM1z4AG5VhYu` from commit `6b4b4fbea0d9ba5c80e5eec07d9d20a1d326099a`, aliased to `https://rcms26.vercel.app`. It does not include the later recipe-code changes.
- Latest-main production deployment attempt returned HTTP 402 `api-deployments-free-per-day` with `retryAfter=86400`. A one-time automated retry/check is scheduled for 2026-12-29 11:02 Asia/Kathmandu. It will verify latest-main CI before attempting deployment, will not alter billing or Vercel settings, and will run production smoke tests only if deployment reaches READY.


## Updated local-first bulk deployment agreement (2026-12-28)

The user reconfirmed that deployment must be performed from the local `~/Projects/recipe-cms` checkout after pulling and validating the consolidated `main` branch, followed by a single bulk Vercel production deployment. This supersedes earlier suggestions to retry Vercel deployment API calls after the daily quota reset. Do not trigger Vercel deployments from individual commits. The full CI workflow passed on code commit `efe82a84b0437332203c983d38ed5edc2f15b36a` (run #3459 / [52230316135](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52230316135)); latest `main` at this checkpoint is `e87b4892c588e5889d55f1fb45eb2a54f6f96537`, with documentation-only commits after the tested code. Local validation commands and the single CLI deployment command are recorded in [Local-first bulk production deployment plan](local-first-bulk-production-deployment-plan-2026-12-28.md). No deployment or production database write was performed by this plan.


## Public navigation and local-first deployment safeguard (2026-12-28)

- Removed the Admin CTA from both desktop and mobile public navigation in `app/components/PublicHeader.tsx`.
- Removed the empty-state Admin/Manage Recipes link from `app/favorites/page.tsx`; the page now explains that curated favorites appear there without exposing an admin route.
- Expanded `scripts/test-public-subscription-removal.mjs` to reject admin links in the public header and favorites page. A source scan of the public app pages/components found no other public Admin CTA.
- GitHub Actions Project quality checks run #3465 ([52241585336](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52241585336)) passed on source commit `2fad6680e65e8dd34bbcd4c49206aae8ba5a6060`: dependency audit, admin/member-auth security tests, Prisma generation and CI migrations, importer/timing tests, cookbook image/index/editorial audits, public subscription-removal regression test, lint, typecheck, Next.js build, and generated social-image smoke test.
- To enforce the agreed local-first release path, added root `vercel.json` with `git.deploymentEnabled: false`. Vercel's Ignored Build Step was not retained: Vercel documents that exit code 0 cancels a Git build but still counts toward deployment quotas. The project-level ignored-build command was reset to automatic (`null`); the repository config prevents automatic Git deployments, while Vercel CLI deployments remain a separate supported deployment method. See [Vercel Git configuration](https://vercel.com/docs/project-configuration/git-configuration) and [external CI/CD deployments](https://vercel.com/docs/git/external-pipelines).
- The transition produced one confirmed canceled Git deployment for commit `0827d424666f2f36978bf9f0124a3d9522d4fecb` (`dpl_8xqkMYfnZsyHeFYkzyQ34Vh55Pfp)); this is historical and may count against the daily deployment quota. No Vercel deployment records exist for the subsequent public-favorites correction or the current regression-test commit. The production alias remains attached to the previous READY deployment and still serves the pre-correction header until the one approved local CLI deployment.
- Disabled the previously scheduled `Retry Recipe CMS Deploy` automation because it would attempt a Vercel API deployment contrary to the user's reconfirmed local-first bulk deployment rule.
- No production database import, sync, or direct write was performed. No recipe JSON or image asset was changed in this batch.


## Current production/source drift audit (2026-12-28)

A read-only comparison of all 365 current source-index records with the production Neon database confirmed 365/365 unique source-ID links, zero linked-ID mismatches, and one ambiguous `potato-chili` filename safely disambiguated by source ID 1005 (Indo-Chinese). Current source-index drift remains in 13 titles, 130 descriptions, 4 combined-time labels, and 39 semantically different yield values (112 additional yield differences are representation-only). Twelve alternate production image paths were verified against the Git tree and all have byte-identical image blobs. Ingredient/instruction sections still require the full read-only `npm run cookbook:sync-plan -- --json` comparison before any data synchronization. No production writes or image changes were made. See [Production source-to-database drift audit](production-source-to-database-drift-audit-2026-12-28.md).


## Production source-to-database comparison — complete diff inventory (2026-12-28)

The full read-only `npm run cookbook:sync-plan -- --json` output supplied from the user's checkout was inventoried. It reports 11 records in the difference list: 10 with changes (28 field-level differences) and one unchanged Tibetan Thenthuk record. The changed source IDs are 2001, 3001–3006, and 1401–1403. Identity matching is exact by `githubId`; all missing/unmatched/unlinked/ambiguous/conflicting identity arrays are empty. The safety block confirms `writesPerformed: false` and `automaticApply: false`.

The 10 changed records have since been opened from their exact GitHub `main` source paths and reviewed for internal ingredient/method consistency, optionality, yields, adaptation framing and food-safety notes. Churros (source ID 2001) remains a deliberate recipe-method identity decision: source JSON is traditional flour-and-water churros, while the compared production version is egg-enriched choux-style. Do not automatically overwrite either. Vietnamese Fresh Spring Rolls (1403) contains a source-side raw-sprout safety warning absent from production. Other differences include regional/adaptation clarifications and yield representation changes; they are catalogued in [the detailed production drift audit](production-source-to-database-drift-audit-2026-12-28.md).

This completes the inventory of the supplied sync-plan output, not the authorization to synchronize production. No production data was written, no importer was run, and no images were changed. The remaining release task is to decide which of the 28 field differences are accepted source-of-truth updates, preserve the Churros method decision, and prepare a narrowly scoped reviewed production data change only after explicit approval.


Churros identity follow-up: the supplied sync-plan paste began midway through source ID 2001's record, obscuring its database ID. A separate SELECT-only query against the production `main` branch resolved the exact match as database row 776 (`githubId = 2001`, title `Churros`). This was read-only and made no database changes. See the detailed drift audit for the unresolved method-identity decision.

## Post-audit repository cleanup review (2026-12-28)

After the current 365-record editorial and source-to-production drift reviews were closed, the complete recursive Git tree on `main` was inspected before considering deletions.

- Tree inventory: 1,139 entries (1,046 files and 93 directories), including 365 recipe JSON records.
- No tracked temporary, editor-swap, backup, dump, or obvious generated-log files matched the cleanup scan.
- The previously requested `public/sw.js` is already absent from the current tree. No tracked `sw.js`, ShareHub, or separate `recipe-cookbook` content path was found.
- The member-auth page/API stubs were retained: they intentionally return 404 after the product decision to remove public member authentication. Removing them would not provide a clear maintenance benefit and could weaken the explicit disabled-route behavior.
- Audit batch documents, historical migration/deployment evidence, recipe templates, migrations, generated Prisma client files, and cookbook image assets were retained because they preserve source evidence or are required by the application/workflow.

**Cleanup disposition: no files deleted.** The repository scan did not identify a file that was demonstrably obsolete, unreferenced, and safe to remove. This honors the cleanup request without risking recipe data, generated images, operational history, or intentional 404 routes. Revisit only if a concrete unused-file reference or removal target is established.

## Additional Continental follow-up (2026-12-28)

- **ID 319 / ID 318 orange-ginger fish pair:** confirmed distinct preparations. ID 318 is the agar-set orange-ginger gel with optional beurre blanc; ID 319 is the orange-ginger butter pan sauce. ID 319's title and full method are internally consistent; only its historical filename/image basename still says `gel`. No path, image, title, or recipe data was changed. See [Continental editorial audit](continental-cookbook-editorial-audit-2026-12-23.md).
- **IDs 314–315 hamburger pair:** confirmed distinct topping and sauce variants (herb mayonnaise with optional caramelized onions versus bacon, caramelized onions, and garlic-Dijon mayonnaise). Both specify a 71°C/160°F ground-beef endpoint. No merge or rename was made.

- **Indian ID 524 naming follow-up (2026-12-28):** Rechecked Restaurant-Style Mushroom Masala with Matar. Its title, ingredients, and method agree; the Indian index points to the correct recipe and image, but the historical basename `signature-curry-formula` is generic. No file, image, or index path was changed. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).
- **Indian ID 494 source check (2026-12-28):** Compared Fish Amritsari with the FSSAI Punjab food vocabulary and two documented Punjabi preparations. The current besan/ajwain/ginger-garlic/chilli deep-fried variant is internally sound; thicker single-fry coating differs from lighter/double-fry versions but is not a demonstrated defect. Refrigeration and 63°C fish endpoint remain specified. No recipe or image changes. Evidence is recorded in the [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 509 Aloo Paratha source check (2026-12-28):** Compared the dough/resting, potato filling, stuffing/rolling, tawa cooking and serving technique with documented methods from Rohit Ghai, Tarla Dalal and Ranveer Brar. The current method is coherent; spice blends and raw-versus-cooked onion/filling variants differ across sources and do not prove a defect. The modest 1–2 tbsp filling instruction is conservative but should not be changed without tested filling weights. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 472 Chana Masala source check (2026-12-28):** Compared the chickpea cooking, onion-tomato bhunao, reserved cooking-liquid simmer and finishing technique with Food Network Kitchen, Dassana's Veg Recipes and Chef Sanjyot Keer. Clarified the optional black tea bag as a colour aid and black cardamom as an aromatic option; these are not interchangeable for the same purpose. No other recipe formulation or image changes. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 471 Dal Makhani food-safety correction (2026-12-28):** Added an explicit vigorous 10-minute fresh-water boil before the stovetop simmer for dried kidney beans, a separate pressure-cooker path, a high-elevation caution, and a warning against relying solely on low-temperature slow cooking. This follows Health Canada and Hong Kong Centre for Food Safety guidance on phytohaemagglutinin. Ingredients, yield, identity, and image remain unchanged. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 469 Rajma Masala food-safety correction (2026-12-28):** Added a separate pressure-cooker path and an explicit vigorous 10-minute fresh-water boil before stovetop simmering dried kidney beans; added high-elevation and low-temperature slow-cooker cautions. Follows Health Canada and Hong Kong Centre for Food Safety lectin guidance. No ingredient, yield, identity, or image changes. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 492 Tandoori Chicken source check (2026-12-28):** Reviewed the two-stage acid/salt then yogurt-spice marinade, tandoor/oven/grill alternatives and doneness guidance against Hari Ghotra, MasterChef Pankaj Bhadouria, Sanjeev Kapoor and Singapore Health Promotion Board references. The catalogue's refrigerated marinade, slits, hung curd, mustard oil, Kashmiri chilli, kasuri methi and measured 74°C endpoint are supported; no recipe edit was justified. Image unchanged. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 419 Chicken Tikka source check (2026-12-28):** Compared boneless thigh pieces, yogurt/hung-curd marinade, ginger-garlic, Kashmiri chilli, mustard oil, kasuri methi, skewering and high-heat cooking with Pankaj Bhadouria, Mrs Balbir Singh and Maunika Gowardhan references. Two-stage marinade is a valid variation; refrigerated marination and the measured 74°C/165°F endpoint are sound. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 486 Chicken Tikka Masala source check (2026-12-28):** Confirmed the separate yogurt-marinated, charred chicken tikka plus tomato-onion cream gravy structure against Chef Sanjyot Keer, Andy Cooks, Swasthi's Recipes and Great British Chefs. The fully cooked 74°C chicken is added near the end and simmered briefly; ingredient alternatives are consistently accounted for. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 489 Chicken Biryani source check (2026-12-28):** Identified the method as pakki-style dum biryani (partly cooked chicken and separately parboiled rice layered and finished under seal), distinct from kacchi biryani. Compared the rice preparation, fried onion/herb/saffron layers, sealed dum and final temperature check with Your Food Lab, Swasthi's Recipes, Ministry of Curry and hospitality literature. The 74°C/165°F chicken endpoint and conditional rice-tenderness check are explicit. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 485 Chicken Curry source check (2026-12-28):** Compared bone-in yogurt-marinated curry and onion-tomato masala sequence with Sanjeev Kapoor, Swasthi's Recipes, Khin's Kitchen and BBC Radio Scotland references. Duplicate spice use is intentional across the separate marinade/base sections; chicken is simmered until the thickest pieces reach 74°C rather than relying on a fixed time. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 401 Chicken Chettinad regional identity check (2026-12-28):** Confirmed the roasted coriander/cumin/fennel/chilli/pepper and coconut masala paste, curry leaves and bone-in chicken technique against Alfred Prasad, Chef Varun Inamdar and Chettinad-focused references. Current 5–6 peppercorns and 2 tbsp coconut are notably restrained compared with stronger regional formulations; retained as a mild house variation rather than silently changing the recipe. No image or recipe edit. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 480 Paneer Butter Masala source check (2026-12-28):** Compared the tomato-cashew butter/cream gravy, blended/strained texture, paneer handling and kasuri methi finish with Your Food Lab, Chef Neha Deepak Shah, Dassana's Veg Recipes and Sandhya's Kitchen. The current method is coherent; optional paneer sauté and hot-water softening cover common preparation variations. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 479 Palak Paneer source check (2026-12-28):** Compared brief spinach blanch/ice bath, onion-tomato masala, paneer handling and short final simmer with Pankaj Bhadouria, Ranveer Brar, Dassana's Veg Recipes and Swasthi's Recipes. The method's short blanch and gentle finish are coherent; no recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 495 Chicken 65 source check (2026-12-28):** Compared boneless thigh, yogurt-spice coating, rice flour/cornflour, deep-frying and garlic/chilli/curry-leaf tempering with Ranveer Brar, Sanjyot Keer, Atul Kochhar, SBS Food and Swasthi's Recipes. Egg, flour and marinade variations are normal; the 74°C endpoint and refrigerated marination are sound. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 496 Fish Curry source check (2026-12-28):** Compared the general coconut-milk fish curry with Kerala Tourism, Kannamma Cooks, Nigella Lawson and Onmanorama. The technique is coherent and 63°C is the finfish endpoint; regional Kerala/Malabar variants more often include coconut oil, curry leaves and kodampuli/tamarind. Since the catalogue correctly uses a broad “Indian-style” label rather than claiming a specific region, retained as a general house-style curry. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 490 Chicken Vindaloo regional identity check (2026-12-28):** Confirmed the vinegar/chilli/garlic/ginger/whole-spice profile against Maunika Gowardhan and Goan references. Kept the “Goan-style” adaptation wording: chicken is an adaptation of the historically pork-based dish; onion/tomato appear in documented chicken variants and optional coconut remains a house variation. 74°C chicken endpoint and refrigerated marination are explicit. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 484 Chicken Shahi Korma source check (2026-12-28):** Compared yogurt-marinated bone-in chicken, browned onion, cashew/melon-seed paste, cream, whole spices, saffron and rose water with Sanjeev Kapoor, Swasthi's Recipes, Kaiser Lashkari's restaurant recipe and BonG Eats. Nut choices and onion-paste sequencing vary; current Mughlai-style method is coherent and checks chicken to 74°C. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 427 Chicken Shorba source check (2026-12-28):** Compared the bone-in chicken broth, onion/ginger/garlic, cumin/pepper, coriander and lemon finish with Sanjeev Kapoor, Nish Kitchen and other Murgh Shorba references. The catalogue's sear-then-simmer/shred method is a valid light-broth variation; 74°C chicken endpoint is explicit. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 423 Chicken Boti Kabab source check (2026-12-28):** Compared boneless thigh, yogurt/cream marinade, mustard oil, roasted besan, skewering and grill/oven/tandoor methods with NDTV Food, Spoons of Flavor and Epicurious. The split marinade quantities are accounted for and all cooking paths require 74°C; outdoor-only charcoal smoke restriction is retained as a safety guard. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 421 Chicken Seekh Kabab source check (2026-12-28):** Compared minced chicken, egg/besan binding, squeezed onion, kneading/chilling and skewer cooking with Smita Deo/Get Curried, NDTV Food and poultry technology references. The 74°C minced-poultry endpoint and outdoor-only charcoal-smoke restriction are sound. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 422 Reshmi Kabab source check (2026-12-28):** Compared the two-stage lemon/salt and yogurt/cream/cashew marinades, mild spice profile and tandoor/oven/stovetop cooking with Smita Deo, Salma the Chef, Awesome Cuisine and poultry technology material. The 74°C endpoint and refrigerated marination are sound. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 498 Kashmiri Rogan Josh (Pandit Style) regional identity check (2026-12-28):** Confirmed mustard oil, yogurt, Kashmiri chilli, fennel, dry ginger and hing with FSSAI and regional references; onion, garlic and tomato are intentionally absent in the Pandit tradition. The gradual yogurt incorporation and fluid slow-braised gravy are coherent. No recipe or image change. Preserve this explicit regional distinction from Muslim/restaurant styles. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 493 Pork Vindaloo regional identity check (2026-12-28):** Confirmed the vinegar/garlic/chilli/whole-spice profile and Goan toddy-vinegar preference against Maunika Gowardhan, Goan Association of Victoria and Goan culinary references. Onion/tomato appear in some family adaptations; catalogue accurately labels its version as a fuller home-style base. Long braise is for tenderness; 63°C plus rest is the intact-pork safety minimum. No recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 506 Dosa source check (2026-12-28):** Compared 3:1 rice-to-urad batter, chana dal/poha/fenugreek additions, separate grinding, 4–6 hour soak, temperature-dependent 8–12 hour fermentation and tawa technique with Tarla Dalal, Dassana's Veg Recipes and Hawkins Cookers. Method is coherent; no recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian IDs 501 Idli and 506 Dosa food-safety correction (2026-12-28):** Aligned batter handling with BC Centre for Disease Control / Public Health Ontario guidance: soak rice and black gram in potable water at ≤4°C for any soak longer than 4 hours (room-temperature soak maximum 4 hours); add salt before fermentation; cook idli/dosa to at least 74°C for 15 seconds; refrigerate fermented batter promptly if not cooked within 24 hours, hold at ≤4°C and use within 5–7 days. Recipe ratios, yields, images and image paths unchanged. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 408 Aloo Tikki source check (2026-12-28):** Compared boiled/cooled potato base, cornflour/breadcrumb binder, optional pea filling, shallow tawa frying and chutney/chaat service with Dassana's Veg Recipes, Your Food Lab and Harpal Singh. Optional fillings and binder choices are valid variations; no recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 468 Classic Indian Chole ingredient-equivalence correction (2026-12-28):** Corrected the canned chickpea substitute from 2 cups to 2½–3 cups for 1 cup dried chickpeas, drained and rinsed, following Swasthi's dried-to-cooked conversion. Masala and cooking method remain unchanged; no image/index change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 505 Masala Dosa food-safety correction (2026-12-28):** Aligned rice/urad soaking with BC Centre for Disease Control / Public Health Ontario guidance (≤4°C for soaks longer than 4 hours; room-temperature maximum 4 hours), moved salt addition to before fermentation, added 74°C for 15 seconds cooking endpoint and refrigerated batter storage guidance (≤4°C, use within 5–7 days if not cooked within 24 hours). Filling, ratios, yield and image unchanged. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 511 Sambar source check (2026-12-28):** Compared separately cooked toor dal, tamarind/vegetable simmer, freshly roasted spice blend and mustard/curry-leaf/hing tempering with Tarla Dalal, Pankaj Bhadouria and South Indian home-style references. The simpler no-roasted-dal masala is a valid variation; no recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 455 Medu Vada source check (2026-12-28):** Compared thick aerated urad-dal batter, minimal grinding water, ginger/chilli/curry-leaf seasoning, optional rice flour/onion, wet-hand shaping and medium-temperature deep frying with Ranveer Brar, Tarla Dalal and South Indian food-technology references. No recipe or image change; float test remains explicitly non-conclusive. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 477 Aloo Gobi source check (2026-12-28):** Compared potato/cauliflower timing, optional parboiling, onion-tomato masala, spice bloom and covered low-heat finish with Cook With Manali, Vahchef, Your Food Lab and BDA references. The method is coherent; no recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 475 Baingan Bharta safety correction (2026-12-28):** Added instruction to prick or shallow-slit whole eggplants before flame/oven roasting so steam can escape; multiple established Punjabi bharta methods include this preparation. Roasting and masala technique otherwise retained; no image/index change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 478 Matar Paneer source check (2026-12-28):** Compared onion-tomato gravy, peas cooking, optional paneer sauté, late paneer addition and cream/yogurt finish with Kunal Kapur, Your Food Lab, Swasthi's Recipes and Binjal's Veg Kitchen. Variations in cashew/besan and paneer handling are normal; no recipe or image change. See [Indian editorial audit](indian-cookbook-editorial-audit-2026-12-23.md).


- **Indian ID 409 Aloo Chaat source check (2026-12-28):** Compared parboiled-and-pan-fried potato method, chaat spices, chutney/yogurt toppings and immediate assembly with Dassana's Veg Recipes, Hebbars Kitchen, Sanjeev Kapoor, NDTV and Maneet Chauhan. Boiled-then-fried and raw-fried potatoes are both established variants; no recipe or image change.
- **Indian ID 434 Bengali-Style Chenna Rasgulla (Angoor) source check (2026-12-28):** Compared fresh moist chenna, draining/kneading, crack-free small balls, steady-boil syrup cooking and refrigeration with peer-reviewed rasgulla research and dairy technology references. Portion and cooking ranges are supported; Bengali-style framing appropriately acknowledges Odisha's parallel heritage. No recipe or image change.


- **Indian ID 525 Balushahi source check (2026-12-28):** Compared high-moyan flour dough, yogurt/leavening, minimal mixing, central depression, 140–150°C slow frying and light one-string syrup coating with Pankaj Bhadouria, Sanjeev Kapoor, Dassana, Nisha Madhulika and UOU. Size-dependent fry times and one-/two-string syrup variants differ; catalogue's light glaze is coherent. No recipe or image change.
- **Indian ID 444 Besan Barfi source check (2026-12-28):** Compared low-heat besan roasting, ghee ratio, one-string syrup and tray setting with Nitha Kitchen, Sher Atta and confectionery references. Household ratios vary; listed quantities are plausible and storage wording avoids unsupported shelf-life claims. No recipe or image change.
- **Indian ID 473 Aloo Dum source check (2026-12-28):** Compared home-style onion-tomato potato curry and covered simmer with Swasthi's and Dassana's Dum Aloo variations. The recipe accurately avoids claiming a strict Kashmiri identity; oil stages are correctly accounted for. No recipe or image change.


- **Indian ID 417 Bengali Aloo Chop regional check (2026-12-28):** Compared spiced potato filling, panch phoron, mustard oil, besan coating and deep-frying with Dassana's Veg Recipes and Bengali references. The five-spice blend is an appropriate Bengali identity marker; no recipe or image change.
- **Indian ID 467 Aloo Matar Bhaji source check (2026-12-28):** Compared dry potato-pea preparation, onion-tomato masala and covered low-water cooking with Cooking With Sapana, Swasthi and Jeyashri's Kitchen. Dry and gravy forms both exist; the recipe accurately identifies its dry style. No recipe or image change.
- **Indian ID 414 Stuffed Bread Pakoda source check (2026-12-28):** Compared potato sandwich, spiced besan coating and medium-heat frying with Dassana's Veg Recipes and Nish Kitchen. Batter quantity is scale-sensitive for the larger 8–10-piece yield, but sources do not establish a definite shortfall; no speculative quantity edit made. No image change.


- **Indian ID 496 Fish Curry source check (2026-12-28):** Compared onion-tomato masala, coconut milk, mustard oil, gentle fish simmer and 63°C endpoint with Indian fish-curry references and FDA/FoodSafety.gov guidance. Technique is coherent; no recipe or image change.
- **Indian ID 494 Fish Amritsari regional/safety check (2026-12-28):** Compared ajwain, besan/cornflour coating, refrigerated marination, 170–180°C frying and 63°C endpoint with Kunal Kapur, Nish Kitchen, Spice Eats and FDA guidance. Flour ratios vary; current light coating is plausible. No recipe or image change.
- **Indian ID 497 Special Masala Fish Curry regional check (2026-12-28):** Compared mustard oil, panch phoron, poppy-seed paste, tomato and lightly fried fish with Bengali curry references. Kasuri methi and ginger-garlic mark a house-style Bengali-inspired variation, not a strict canonical shorshe machh claim. 63°C endpoint retained. No recipe or image change.


- **Indian ID 495 Chicken 65 source check (2026-12-28):** Compared yogurt/egg-white marinade, rice/corn flour coating, deep-frying and garlic/chilli/curry-leaf tempering with Your Food Lab, Sanjeev Kapoor, Pankaj Bhadouria and Sailu's Kitchen. 74°C poultry endpoint and refrigerated marination retained; no recipe or image change.
- **Indian ID 490 Chicken Vindaloo regional check (2026-12-28):** Compared vinegar-led chilli/garlic/spice paste and Goan adaptations with historical, culinary and UOU references. Recipe correctly labels chicken as a Goan-inspired adaptation and onion-tomato/coconut as home-style variations; no recipe or image change.


- **CI verification (2026-12-28):** GitHub Actions run [#3494](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52262969662) completed successfully for the recipe-code commit containing the Baingan Bharta roasting safety correction. Subsequent work in this continuation has been documentation-only; no recipe JSON changes since that validated recipe commit.


- **Indian ID 507 Bhature source check (2026-12-28):** Compared no-yeast maida/semolina/yogurt dough, chemical leavening, soft dough, 2-hour rest, puffing and deep-frying with WhiskAffair, Cook With Manali, Dassana and Hebbars Kitchen. Resting durations and yogurt/water ratios vary; current formulation is plausible and explicitly does not require doubling. No recipe or image change.

- **Indian ID 477 Aloo Gobi source check (2026-12-28):** Compared optional parboiling, potato-first sequencing, low-water covered finish and dry-sabzi identity with BDA and SBS Food. No recipe or image change.
- **Indian ID 439 Badam Barfi source check (2026-12-28):** Compared almond paste, one-string syrup, 105–110°C guide, ghee and setting with AskNestlé and traditional almond-burfi methods. Ratios vary; no recipe or image change.
- **Indian ID 462 Boondi Raita source check (2026-12-28):** Compared homemade besan boondi, yogurt base, tempering and crisp/soft assembly options with Niru Gupta, Hebbars Kitchen, Indiaphile and Food Trails. No recipe or image change.
- **Indian ID 404 Brown Gravy source check (2026-12-28):** Matched ingredients and slow onion cooking against Hari Ghotra's Daag brown masala source; at least-eight-portion yield aligns. No recipe or image change.
- **Indian ID 476 Gobi Masala source check (2026-12-28):** Compared separate cauliflower sauté, onion-tomato gravy, measured fat stages and covered finish with published gobi masala methods. No recipe or image change.
- **Indian ID 508 Chole Bhature source check (2026-12-28):** Compared overnight chickpea soak, pressure-cooking to tenderness, chole masala and yogurt-leavened bhatura with Punjabi recipe references. No recipe or image change.
- **Indian ID 449 Churma Ladoo source check (2026-12-28):** Compared fried wheat dough, coarse churma and jaggery binding with Sanjeev Kapoor and AskNestlé. The ¾-cup binding ghee is generous and remains a kitchen-test quantity question; no speculative edit or image change.
- **Indian ID 442 Classic Bengali Sandesh source check (2026-12-28):** Compared fresh chenna, kneading, sugar and gentle 5–7-minute cooking with Dassana, Cook With Manali, Spice Up The Curry and UOU. No recipe or image change.
- **Indian ID 464 Coconut Chutney source check (2026-12-28):** Compared coconut/roasted-chana base and mustard/urad/curry-leaf tempering with Madhavi's Everyday Indian, Vidhya's Home Cooking and Achala Food. No recipe or image change.
- **Indian ID 512 Curd Rice food-safety check (2026-12-28):** Compared thayir sadam method and rice cooling/storage guidance with South Indian references, New Zealand MPI and GOV.UK. Existing rapid-cooling and within-one-hour refrigeration guidance retained; no recipe or image change.
- **Indian ID 474 Dahi Aloo source check (2026-12-28):** Compared fried potatoes, besan-stabilized yogurt gravy and low-heat simmer with published dahi aloo methods. Fat stages reconcile to the ingredient list; no recipe or image change.
- **Indian ID 470 Dal Tadka source check (2026-12-28):** Compared soft-cooked toor/masoor dal, onion-tomato first tadka and garlic-ghee finishing tadka with Your Food Lab and double-tadka references. No recipe or image change.
- **Documentation commits (2026-12-28):** Indian editorial audit expanded in commits `fc00755767126a87c7614508e7b556b92b5ed3ae`, `c52c62c054b8b54c79452cc755a0c3f1b88f8393`, and `8d5927c2c52a0e55c77057f7f28628754fff7f56`; this ledger update records the reviewed IDs. No recipe JSON, index, or image was modified in these commits.

- **Indian ID 452 Gajar Ka Halwa source check (2026-12-28):** Compared milk reduction, khoya, ghee allocation and sugar finish with Your Food Lab, Dassana and Sinfully Spicy. No recipe or image change.
- **Indian ID 448 Gulab Jamun source/food-safety check (2026-12-28):** Compared khoya dough, 140–150°C slow frying and sticky pourable syrup with Swasthi, J Cooking Odyssey and Kerala SCERT dairy technology. No recipe or image change.
- **Indian ID 453 Kheer source/food-safety check (2026-12-28):** Compared milk-to-rice ratio, slow simmer and garnish with Nepal Tourism Board heritage-cuisine material and Tilda; prompt cooling/refrigeration guidance retained. No recipe or image change.
- **Indian ID 437 Jalebi source check (2026-12-28):** Compared yogurt-fermented batter, fermentation window, syrup and 170–175°C frying with King Arthur Baking. Time estimate and method align; no recipe or image change.
- **Additional documentation commits (2026-12-28):** Indian editorial audit updated in `5d8b2dd44c58751ef265b6908316e07ede524cef`; ledger updated in this continuation. No recipe JSON, index, or image changed.

- **Indian ID 468 Classic Indian Chole source check (2026-12-28):** Compared soaked/pressure-cooked chickpeas, reserved cooking liquid, onion-tomato masala and amchur finish with Cook With Manali, Custer Dhaba and Indian Ambrosia. No recipe or image change.
- **Indian ID 526 Coconut-Based Gravy regional check (2026-12-28):** Compared roasted coconut-tamarind paste, aromatics and tempering with Tamil Nadu/Nanjil Nadu thengai kuzhambu references from Subbus Kitchen. Description remains a qualified style variation; no recipe or image change.
- **Indian ID 457 Dhaniya Chutney food-storage check (2026-12-28):** Compared coriander, chilli, ginger, lemon and cumin base with Dassana; BARC source supports prompt refrigeration for perishable fresh herb dips. No recipe or image change.
- **Indian ID 440 Doodh Barfi technique check (2026-12-28):** Reviewed whole-milk reduction to khoya-like solids, sugar setting, ghee ratio, variable 2–3-hour time and dairy storage. Distinguishes from milk-powder shortcut recipes; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `c66569221e3df45237afe8cb2397bea6e3299e29`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified.

- **Indian ID 463 Jodhpuri Mirchi Vada regional check (2026-12-28):** Compared potato-stuffed Bhavnagri chillies, besan/rice-flour coating and medium-temperature frying with Chef Ranveer Brar and Jodhpur recipe references. No recipe or image change.
- **Indian ID 503 Goan Sannas regional/fermentation check (2026-12-28):** Compared toddy-fermented rice-coconut batter, yeast alternative and steaming with Goan/Mangalorean references. Liquid ratio is lower than some sources but adjustable water and rise cues are present; no proven defect or image change.
- **Indian ID 416 Hara Bhara Kebab technique/yield check (2026-12-28):** Compared spinach/peas/potato mix, moisture removal, breadcrumbs/cornflour binder and shallow frying with Cook With Manali, Dassana, Patak's and SBS. Yield remains portion-size-sensitive; no speculative edit or image change.
- **Indian ID 502 Idiyappam technique check (2026-12-28):** Compared roasted rice flour, boiling-water dough, press shaping and 8–10-minute steaming with ICAR–Central Rice Research Institute's Kerala method. Water ratio and steaming range align; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `c8a13585d18951f56ad2e93648a93fee10bb587e`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified.

- **Indian ID 501 Idli editorial correction (2026-12-28):** Removed one verbatim duplicate steaming instruction after checking established batter and steaming methods. Recipe method otherwise unchanged; image preserved.
- **Indian ID 517 Jeera Rice source check (2026-12-28):** Compared soaked basmati absorption ratio, cumin tempering and covered simmer/rest with Indian rice methods. Water range is adjustable and plausible; no recipe or image change.
- **Indian ID 459 Kachumber Salad source check (2026-12-28):** Compared cucumber-tomato-onion proportions, cumin/lemon dressing and just-before-serving assembly with The Steaming Pot, Tea for Turmeric and Tesco. No recipe or image change.
- **Indian ID 527 Kadai Mushroom method correction (2026-12-28):** Reconciled source-listed large onion with the method; changed it to petals/squares and stir-fried it with capsicum, matching kadai-style methods. Image and identity preserved.
- **Recipe correction commits (2026-12-28):** `9de2ec1da7e858fa36e4ba3a65924aa02e24dc99` (Idli duplicate removed) and `63d525be4c7ed267e399772a9a4c3ca2384f8669` (Kadai Mushroom onion used). Editorial documentation updated in `d37b34dc465657f333c8761a506ee15303519a0e`; ledger update records all four reviewed IDs. No images or indexes changed.

- **Indian ID 441 Kaju Katli source check (2026-12-28):** Compared 2:1 cashew/sugar ratio, one-thread syrup, fine cashew powder and warm dough shaping with Swasthi, Hebbars Kitchen, Dassana and Subbus Kitchen. No recipe or image change.
- **Indian ID 443 Kalakand editorial correction (2026-12-28):** Confirmed milk reduction plus paneer/condensed-milk method and scratch-paneer branch; marked silver leaf optional in both ingredient and method to match description. Image preserved.
- **Indian ID 445 Kopra Paak regional check (2026-12-28):** Compared fresh coconut, khoya, sugar/milk syrup and ghee allocation with Gujarati kopra paak references. Sugar ratios vary; no speculative quantity edit or image change.
- **Indian ID 487 Kori Gassi regional/food-safety check (2026-12-28):** Compared Mangalorean coconut-spice-tamarind curry with Karnataka Tourism, Kannamma Cooks, Maunika Gowardhan and Archana's Kitchen. House-style variation is accurately framed; 74°C poultry endpoint retained. No recipe or image change.
- **Recipe correction commit (2026-12-28):** `4fb9f6ecdc5ad8ac3330f26bb159a0105143c866` marks Kalakand silver leaf optional consistently. Editorial audit updated in `60ea584dabcce77739bef3228be7dee6c1b34c78`; this ledger update records the four reviewed IDs. No images or indexes changed.

- **Indian ID 514 Lemon Rice food-safety/regional check (2026-12-28):** Compared South Indian lemon tempering and rice method with Subbus Kitchen and Archana's Kitchen. Existing within-one-hour cooling/refrigeration and hot-through reheating guidance retained; no recipe or image change.
- **Indian ID 406 Makhani Gravy source check (2026-12-28):** Compared tomato-cashew base, butter allocation, kasuri methi and optional cream with UOU, CBSE food-production teaching material and NDTV Food. No recipe or image change.
- **Indian ID 483 Malai Kofta technique check (2026-12-28):** Compared paneer-potato koftas, test-fry/binder adjustment, cashew-tomato cream gravy and last-minute assembly with Dassana, Cook With Manali, Maunika Gowardhan and Tarla Dalal. No recipe or image change.
- **Indian ID 505 Masala Dosa fermentation/regional check (2026-12-28):** Compared rice/urad/poha batter, separate grinding, controlled soaking, fermentation cues and potato masala with South Indian dosa references. No recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `d07a8777ccc6d64d1181f874278e7ee70c60b769`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 478 Matar Paneer source check (2026-12-28):** Compared paneer/peas proportions, onion-tomato gravy, gentle paneer finish and optional cream/yogurt with Tea for Turmeric, Kunal Kapur and Lathi's Kitchen. No recipe or image change.
- **Indian ID 455 Medu Vada technique check (2026-12-28):** Compared urad soak/grinding, aeration, doughnut shaping and medium-temperature frying with Dassana, Hebbars Kitchen, Oventales and Ranveer Brar. No recipe or image change.
- **Indian ID 456 Mint Chutney editorial correction (2026-12-28):** Compared mint-coriander proportions, yogurt variation and fresh-herb storage; consolidated duplicated freezing guidance into one clear instruction. Image preserved.
- **Indian ID 460 Mixed Vegetable Salad source/food-safety check (2026-12-28):** Compared cucumber/carrot/tomato/capsicum salad and lemon/cumin dressing with Sanjeev Kapoor, Mamta's Kitchen and Swasthi. Existing prompt cooling/refrigeration of cooked vegetables retained; no recipe or image change.
- **Recipe correction commit (2026-12-28):** `a6c982162623adda5757fb9d77b6a6ded7769876` consolidates Mint Chutney freezing guidance. Editorial audit updated in `9082e92b6c4bce18c549526f2360e8c84413b4e7`; ledger update records the four reviewed IDs. No images or indexes changed.

- **Indian ID 436 Motichoor Ladoo source/food-storage check (2026-12-28):** Compared fine besan boondi, one-string syrup, warm absorption and small ladoo yield with Dassana, Hebbars Kitchen, Subbus Kitchen and IFB. Refrigeration guidance retained for milk-containing version; no recipe or image change.
- **Indian ID 426 Mulligatawny Soup regional-history check (2026-12-28):** Compared Anglo-Indian soup heritage, red lentils, apple, coconut milk and vegetable/chicken variations with NDTV, BDA, Clove Garden and historical sources. Description accurately qualifies this as a modern variation; no recipe or image change.
- **Indian ID 498 Kashmiri Rogan Josh regional-authenticity check (2026-12-28):** Compared Pandit-style no-onion/no-garlic/no-tomato method, yogurt, mustard oil, fennel, dry ginger and chilli-colour substitute with UOU, Nalini Moti Sadhu, Piping Pot Curry and Free Press Journal. Fennel quantities vary widely; no speculative edit or image change.
- **Indian ID 451 Mysore Pak source check (2026-12-28):** Compared besan/ghee/sugar ratio, one-thread syrup, staged ghee addition and porous set with Karnataka Tourism, Hebbars Kitchen and Government of India food references. No recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `0cd3b3a52f81af045ced5a41adc48bcfe90deeab`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 499 Nargisi Kofta regional/food-safety check (2026-12-28):** Compared egg-wrapped minced meat, gravy and 71°C ground-meat endpoint with NDTV Food's Nargisi Kofta references. No recipe or image change.
- **Indian ID 504 Neer Dosa regional technique check (2026-12-28):** Compared unfermented raw-rice batter, 3–4-cup water range, lacy pour and no-flip covered cook with Mangalorean/Udupi references. No recipe or image change.
- **Indian ID 411 Onion Pakoda ratio check (2026-12-28):** Compared two-onion besan/rice-flour ratios, loose cluster shaping and frying with Dassana, Swasthi, Subbus Kitchen and Sharmis Passions. One cup besan is supported by North Indian versions; no recipe or image change.
- **Indian ID 479 Palak Paneer technique check (2026-12-28):** Compared 500 g spinach blanch/shock, 250 g paneer, onion-tomato masala and gentle dairy finish with Hebbars Kitchen, Kunal Kapur and Aarti Madan. No recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `5fcfb017bf829ae73cea4f7c19a285fc0fa1da17`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 430 Pani Puri food-safety/regional check (2026-12-28):** Compared semolina shells, potato/chickpea filling and chilled mint-tamarind pani with Ranveer Brar, Chef's Pencil and Awesome Cuisine. Cooked-sprout and prompt-chilling guidance retained; no recipe or image change.
- **Indian ID 431 Pani Puri Masala source check (2026-12-28):** Compared roasted cumin/coriander/fennel spice blend, amchur/black salt and fresh mint-tamarind pani with commercial blend and home methods. No recipe or image change.
- **Indian ID 428 Paya Shorba technique/food-safety check (2026-12-28):** Compared trotters cleaning/parboil, pressure cooking and gelatinous broth endpoint with published paya methods. No recipe or image change.
- **Indian ID 435 Peda editorial correction (2026-12-28):** Compared quick milk-powder/condensed-milk peda method with established recipes; removed duplicate 1 tbsp saffron milk entry. Image preserved.
- **Recipe correction commit (2026-12-28):** `2caefe015d16908b5c3f677b44dd720caea0aa32` removes the duplicate Peda saffron-milk ingredient. Editorial audit updated in `6ebf407ec8d610fda618e4595822b68aac74f631`; ledger update records the four reviewed IDs. No images or indexes changed.

- **Indian ID 466 Restaurant-Style Poriyal source check (2026-12-28):** Compared South Indian coconut tempering, beans/carrot vegetables and modern bell-pepper/sesame/lime presentation with NDTV, AskNestlé and poriyal references. No recipe or image change.
- **Indian ID 465 Poriyal source check (2026-12-28):** Compared vegetable blanching, mustard/urad/chana tempering and coconut finish with Subbus Kitchen, Dassana and NDTV. Oil quantity is lower but plausible for pre-blanched vegetables; no recipe or image change.
- **Indian ID 493 Pork Vindaloo regional/food-safety check (2026-12-28):** Compared Goan vinegar-garlic-chilli paste and home-style onion-tomato variation with Goan Association of Victoria, Maunika Gowardhan and ItsGoa. USDA 63°C plus 3-minute rest guidance retained for whole pork pieces; no recipe or image change.
- **Indian ID 510 Puri Bhaji regional check (2026-12-28):** Compared whole-wheat puri/semolina dough and simple potato bhaji with Dassana and Spice Up The Curry. Catalogue is accurately framed as a simple household variant; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `2b6d6cad9775e6ec27b7cc350b500457cc369c48`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 403 Puri technique check (2026-12-28):** Compared atta/semolina dough hydration, firm texture, rest and 175–180°C frying with Swasthi, Piping Pot Curry, Prima Flour and Sang's Kitchen. Water range is plausible; no recipe or image change.
- **Indian ID 500 Ragi Mudde regional technique check (2026-12-28):** Compared 1:2 flour/water ratio, cooked cohesive dough and hot shaping with FSSAI, TNAU, Dassana and Kannamma Cooks. No recipe or image change.
- **Indian ID 461 Raita technique/food-storage check (2026-12-28):** Compared thick yogurt, cucumber/herb/cumin seasoning and chilling with Dassana, Subbus Kitchen and Nicky's Kitchen Sanctuary. Refrigeration guidance retained; no recipe or image change.
- **Indian ID 469 Rajma Masala food-safety check (2026-12-28):** Compared kidney-bean soak, 10-minute rolling boil, pressure-cooker alternative and full-tenderness endpoint with Health Canada, Hong Kong CFS and Utah State Extension. High-altitude pressure-cooker warning retained; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `ab401664f413a98c04079e438e6d35482e9f4ac9`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 429 Rasam regional technique check (2026-12-28):** Compared tamarind-tomato-toor dal balance, rasam powder and fresh tempering with Jeyashri, Kannamma, Subbus Kitchen and Kunal Kapur. No recipe or image change.
- **Indian ID 447 Rasmalai technique/food-storage check (2026-12-28):** Compared chenna draining/kneading, light sugar syrup, rabri and chilled service with Swasthi, Madhur Sugar and Nams Corner. Existing prompt refrigeration guidance retained; no recipe or image change.
- **Indian ID 450 Rava Coconut Laddu technique/food-safety check (2026-12-28):** Compared semolina/coconut ratio, milk binding and ghee with Ammini Aunty, Sang's Kitchen and Indian Curry Trail. Short refrigerated storage guidance retained for fresh coconut/milk; no recipe or image change.
- **Indian ID 432 Rava Kesari ratio check (2026-12-28):** Compared rava/liquid/sugar/ghee ratios, staged ghee and saffron finish with Cooking Curries, Chitra's Food Book and ISKCON Desire Tree. Current rich ratio is within published variation; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `ab3347be9c81c59284e1ff92ed720550743d71e6`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 405 Red Gravy source/storage check (2026-12-28):** Compared tomato-onion multipurpose base, slow reduction and portion storage with restaurant-style red-gravy references. No recipe or image change.
- **Indian ID 422 Reshmi Kabab technique/food-safety check (2026-12-28):** Compared yogurt/cream/cashew marinade and tandoor/grill/oven methods with Awesome Cuisine and Sanjeev Kapoor. 74°C chicken endpoint retained; no recipe or image change.
- **Indian ID 420 Seekh Kebab technique/food-safety check (2026-12-28):** Compared minced-meat fat ratio, squeezed onion, binder, chilling and skewer methods with Food Network UK, Vivek Singh/BBC Food and Nish Kitchen. 71°C ground lamb/beef and 74°C chicken endpoints retained; no recipe or image change.
- **Indian ID 454 Shahi Tukda regional/dairy-storage check (2026-12-28):** Compared ghee-fried bread, syrup dip and khoya rabri with Dassana, Al Jazeera, Hebbars Kitchen and Subbus Kitchen. Prompt refrigeration guidance retained; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `2d5f4c69b87e3076dc2892ef0e2e75edbb74988d`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 410 Samosa technique check (2026-12-28):** Compared firm ajwain pastry, potato-pea filling, cone shaping and staged frying with Your Food Lab, Dassana and Swasthi. No recipe or image change.
- **Indian ID 506 Dosa fermentation check (2026-12-28):** Compared multi-rice/urad/poha batter ratio, separate grinding, fermentation and tawa technique with Dassana and IFB. No recipe or image change.
- **Indian ID 488 Hyderabadi Dum Biryani regional/food-safety check (2026-12-28):** Confirmed raw-marinated chicken under 70%-cooked rice is kacchi dum method; 74°C chicken endpoint and full rice doneness check retained. No recipe or image change.
- **Indian ID 515 Kashmiri Pulao regional technique check (2026-12-28):** Compared saffron basmati, dry ginger/fennel, nuts, raisins and fresh fruit with FSSAI, Tilda, Dassana and Subbus Kitchen. No recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `e70131cd15f4611d65a50811dc1d140794a7d0af`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 438 Kulfi technique/dairy-storage check (2026-12-28):** Compared milk reduction, condensed-milk shortcut, cardamom/saffron and mold freezing with established kulfi methods. No recipe or image change.
- **Indian ID 424 Paneer Shami Kebab technique/identity check (2026-12-28):** Compared cooked chana-dal/paneer mixture, coarse grinding, optional binder and shallow-frying; catalogue correctly identifies it as a vegetarian shami-style adaptation. No recipe or image change.
- **Indian ID 418 Paneer Tikka technique check (2026-12-28):** Compared yogurt-besan-mustard-oil marinade, vegetable skewers and short high-heat cook with Dassana, Swasthi and Sanjeev Kapoor. No recipe or image change.
- **Indian ID 518 Plain Rice food-safety correction (2026-12-28):** Tightened leftover guidance to cool rapidly and refrigerate within one hour, hold at 4°C or below, use within 24 hours and reheat only once until steaming hot throughout, following UK FSA/FSS guidance for *Bacillus cereus*. Image preserved.
- **Recipe correction commit (2026-12-28):** `3f6c9b7638c35630bea1acbc5128759990dade15` updates Plain Rice storage guidance. Editorial audit updated in `a1f9e77b765e416ef076a5e6617176ccbcd8225c`; ledger update records all four reviewed IDs. No images or indexes changed.

- **Indian ID 433 Sandesh technique/dairy-storage check (2026-12-28):** Compared fresh chhena, kneading, gentle sugar cooking and chilled storage with Dassana, Cook With Manali and Spice Up The Curry. No recipe or image change.
- **Indian ID 524 Mushroom Masala with Matar correction (2026-12-28):** Compared gravy and mushroom timing with Traditionally Modern Food, My Food Story and Your Food Lab; extended mushroom cook window to 4–5 minutes with tenderness cue. Image preserved.
- **Indian ID 520 South Indian Coconut-Based Gravy regional check (2026-12-28):** Compared coconut/shallot paste, mustard/fenugreek tempering and coastal curry variations with Onmanorama and Kannamma Cooks. Water allocation reconciles; no recipe or image change.
- **Indian ID 446 Suji Halwa optional-ingredient correction (2026-12-28):** Compared semolina/ghee/sugar/water ratio with Swasthi, Patel Brothers and PM POSHAN; marked saffron optional to match method. Image preserved.
- **Recipe correction commits (2026-12-28):** `668c073c417552354c421837efa093efe0014534` (mushroom cook window) and `714fdd6fbad312d496c1bef026c5851c69a8d9fd` (saffron optional). Editorial audit updated in `fd8d13f8390ce424dd056d395080011d3e108619`; ledger update records the four reviewed IDs. No images or indexes changed.

- **Indian ID 458 Tomato Chutney regional/storage check (2026-12-28):** Compared tomato-onion, mustard/fenugreek tempering, jaggery and tamarind balance with Dassana, Kannamma and Mayuri's Jikoni. Refrigerated-only home storage guidance retained; no recipe or image change.
- **Indian ID 513 Tomato Rice regional/food-safety check (2026-12-28):** Compared separately cooked basmati plus tomato-onion masala with Sanjeev Kapoor, Subbus Kitchen and Sang's Kitchen. Within-one-hour rice cooling and hot-through reheating guidance retained; no recipe or image change.
- **Indian ID 425 Tomato Shorba technique check (2026-12-28):** Compared 300 g tomato/2-cup stock light soup with Dassana and Symbi Chef. Ratios and simmer align; no recipe or image change.
- **Indian ID 415 Vegetable Cutlets technique/portion check (2026-12-28):** Compared potato/vegetable ratios, moisture removal, gradual breadcrumb binding, slurry and shallow frying with Cook With Manali, Spicy Indian Kitchen and MadhurasRecipe. No definite binder defect; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `811f9dae709873c131326a3a5180520f86639563`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 482 Vegetable Jalfrezi regional technique check (2026-12-28):** Compared stir-fried mixed vegetables, onion-tomato masala and staged tender-crisp cooking with Your Food Lab, Kunal Kapur, Swasthi and NHS. No recipe or image change.
- **Indian ID 481 Vegetable Korma regional technique check (2026-12-28):** Compared cashew/melon/poppy paste, yogurt, tomato and coconut-milk/cream options with Swasthi, Deliciously Indian, Cooking and Me and Mrs Balbir Singh. No recipe or image change.
- **Indian ID 412 Vegetable Pakoda (Onion, Potato & Spinach) ratio check (2026-12-28):** Compared besan/rice flour and water ratios, onion moisture rest and small-batch frying with Nitra Foods, Binjal and Manjula's Kitchen. No recipe or image change.
- **Indian ID 413 Vegetable Pakoda (Cabbage, Cauliflower & Carrot) ratio check (2026-12-28):** Compared besan/rice flour, vegetable moisture and thick-batter frying with Swasthi, Binjal, I Knead to Eat and RSSB. No recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `bcd5e76d3d8219ed78bf7df150047d0ad367f8eb`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 516 Vegetable Pulao method check (2026-12-28):** Compared separately parboiled basmati, vegetable masala and covered finishing with Tarla Dalal, Dassana and Mamta's Kitchen. Method is a valid pulao variation; no recipe or image change.
- **Indian ID 402 Ven Pongal regional ratio check (2026-12-28):** Compared rice/moong-dal ratio, 4-cup water and ghee/pepper/cumin tempering with Kannamma, Subbus Kitchen, Lathi's Kitchen and ISKCON Bangalore. Lighter dal ratio is supported; no recipe or image change.
- **Indian ID 407 White Gravy (Shahi/Korma Base) source check (2026-12-28):** Compared pale onion, cashew/melon-seed paste, milk/cream and whole spices with CBSE Food Production XII and Mughlai white gravy references. No recipe or image change.
- **Indian ID 521 White Gravy for Paneer or Chicken variant check (2026-12-28):** Compared simpler cashew-onion milk/cream sauce with Sang's Kitchen, Minal's Spice World and CBSE; overlaps in purpose with ID 407 but uses a distinct formulation. Both retained; no recipe or image change.
- **Documentation commit (2026-12-28):** Indian editorial audit expanded in `38a456af82436a96944f48d246d360ccf172fac3`; this ledger update records the four reviewed IDs. No recipe JSON, index, or image was modified in this group.

- **Indian ID 523 Homemade Kitchen King Masala source check (2026-12-28):** Compared whole-spice roast and dried onion/garlic/tomato powder variation with Sanjeev Kapoor, Hebbars Kitchen and commercial blend ingredient profiles. No recipe or image change.
- **Indian ID 519 Yellow Gravy regional-label correction (2026-12-28):** Compared 1-cup yogurt/3-tbsp besan ratio with UOU's Gujarati Kadhi and institutional kadhi formulas; changed description from “North Indian-style” to broader “Indian ... kadhi-inspired” to avoid narrow regional attribution. Image preserved.
- **Recipe correction commit (2026-12-28):** `85025962a9b0f607452856afccb43bfd23032320` clarifies Yellow Gravy's regional identity. Editorial audit updated in `0d5fc33e379a9e8602e7d1dbc17785e149746a40`; ledger update records the two reviewed IDs. No images or indexes changed.

- **Indian audit coverage cross-check (2026-12-28):** Parsed the 126 distinct recipe IDs documented in the Indian editorial audit and compared them with the 126 entries in `content/cookbook/data/indian.json`. Missing IDs: 0; extra IDs: 0; duplicate index IDs: 0. All Indian catalogue records have a corresponding source-backed review entry.
- **CI index-parity follow-up (2026-12-28):** Quality run [#3503](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52267926528) passed JSON validation, image checks, lint, typecheck, Prisma generation, migration tests and prior security/importer tests, but correctly caught that Yellow Gravy's description change was not synchronized to the Indian cuisine index. Updated the matching index entry in commit `c819029f82360466a9598a21bf8523bd36883bbd`; follow-up quality run [#3504](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52268659355) is in progress. No production data or deployment was touched.

- **CI verification (2026-12-28):** Follow-up quality run [#3504](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52268659355) completed successfully on commit `c819029f82360466a9598a21bf8523bd36883bbd`. The Yellow Gravy recipe/index description now matches. All checks passed: dependency audit, security/auth gates, importer transaction/timing tests, recipe duplicate/canonical selection, production identity and sync-plan tests, image audit, lint, typecheck, JSON/image validation, index/ID/cuisine audit, editorial completeness, Prisma migration tests, production migration lock retry, Next.js build, and social-image smoke test.
- **Post-audit cleanup inventory (2026-12-28):** Recursive Git tree contains 1,143 entries / 1,050 tracked files. No tracked temp files, editor swaps, backup dumps, logs, cache directories, or obvious generated artifacts were found. The six path-name matches are legitimate duplicate-audit implementation/docs or placeholders. The separate image audit identifies 13 exact duplicate-content groups and 20 additional unreferenced but recognizable recipe/future-catalogue images (33 unreferenced assets total); all were retained because existing user-generated recipe images must be preserved unless individually authorized. No files were deleted.
- **Release boundary:** No production database write, cookbook import, production recipe synchronization, image replacement/deletion, or Vercel deployment was performed. Production sync and final deployment remain separate approval-gated operations.

- **Incremental production content-drift check (2026-12-28):** Read-only SELECT comparison against Neon production main for the nine Indian records edited during this continuation returned all nine expected source IDs exactly once. It found 15 field-level differences across IDs 501, 527, 443, 456, 435, 518, 524, 446 and 519. Kadai Mushroom (527) is a material method divergence requiring manual editorial decision. The prior full sync-plan snapshot (10 changed rows / 28 fields) is stale after these source edits; regenerate the full sync plan before any future production update. Details are in docs/production-source-to-database-drift-audit-2026-12-28.md, appended in commit f75a6cfb8de9bc2f3a30526ddb2afd5b8d946638.
- **Production safety boundary reaffirmed:** All incremental database reads were SELECT-only on Neon production main. No production recipe content, images, categories, schema or migration history was changed; no cookbook importer or final Vercel deployment was run. The old proposed sync allowlist is not current and must not be reused. A new exact before/after manifest and explicit operation approval remain required.

- **Latest guarded-sync runner improvement (2026-12-28):** Main now updates the parent Recipe.updatedAt timestamp when an approved content sync changes only ingredient/instruction sections. Unit coverage added for ingredient-only, instruction-only, scalar-only and mixed changes. Commit sequence: `b374bc8cb925bba3de579a2c4dc963a23f03c67e`, `28af2aa5c5fa866f8a53ea1fba5554ccf3b00506`.
- **Final quality verification:** GitHub Actions run [#3506](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52269653970) passed all 40 steps on main commit `28af2aa5c5fa866f8a53ea1fba5554ccf3b00506`, including the guarded-sync manifest tests and full cookbook/build checks.
- **Current deployment state:** Read-only Vercel inspection confirms `rcms26.vercel.app` remains on READY deployment `dpl_EDowJjfv4tnc8UG2nvA8zJJ9qiH9`, source commit `a0998a93af6094f800e05f20ca92aa75adace699`. No alias movement or deployment was performed. Updated release docs in commits `e742f6d34b650c640c0f650d7e3f53060921a18b`, `e040394a39c2e7f88833f00070e6c5fbd9809b6c`, and `5e437addd4c54a16dbf0fb6fb27d13885aff3d3f`.
- **Current local validation gate:** User must pull current main and rerun local validation before final deployment. The prior full sync plan is stale after the nine Indian source changes; regenerate the full plan first. No production sync, importer run, migration or Vercel deployment was performed.

- **Production catalogue identity inventory recheck (2026-12-28):** Fresh read-only SELECTs confirm 365 production recipes, 365 non-null and distinct githubId values, zero duplicate source IDs, zero blank titles and zero blank image references. No rows were written. Detailed result appended to production drift audit in commit 40068834ea3d4e959a88ab031eba899236207c9b.

- **Guarded-sync SQL behavior tests (2026-12-28):** Exported the internal apply-entry operation for isolated tests and verified parent Recipe.updatedAt SQL for ingredient-only, instruction-only, mixed scalar/section and scalar-only updates. Code/test commit `42253ff15cc178925a3320be807a3ff15c55af6e` passed full GitHub Actions run [#3508](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52270128841). No production manifest was approved or applied.
- **Release checkpoint refresh:** Current main code/test validation is run #3508; release checkpoint and local-first deployment plan updated in commits `22f60d09da750cab754b2cedb997f0ef8317f0a9` and `272de7152819fc30450e2df98774cac7820c5045`. Production alias and content-sync approval gates remain unchanged.


## Audit-ledger filename reconciliation (2026-12-28)

A current-main reconciliation compared every checked recipe slug in this ledger with the 365 recipe file references in the 15 cuisine indexes. The checklist had 365 checked entries, but six slugs no longer matched the current source filenames after recipe renames/filename corrections. The six entries have now been corrected to the current indexed filenames:

- Continental: `mini-chicken-shashliks` (source ID 346; current title “Yogurt-Marinated Chicken Skewers (Shashlik-Inspired)”).
- Indian: `chicken-shorba` (source ID 427) and `paya-shorba` (source ID 428).
- Indian: `vegetable-jalfrezi` (source ID 482) and `white-gravy-for-paneer-or-chicken` (source ID 521).
- Mexican: `nachos-with-roasted-tomato-salsa` (source ID 609); the old `nachos-with-fresh-tomato-salsa` filename was replaced by the current roasted-tomato filename in the Mexican index.

All six recipes already have focused ingredient/method checks and source-backed review records elsewhere in this ledger. The corrections above repair checklist-to-index references; they do not represent new recipe edits or additional kitchen tests. The repeated basename entries `potato-chili` and `tomato-sauce` are legitimate cross-cuisine pairs and remain separately listed under their respective cuisine headings.

Reconciliation result: 365 indexed recipe records, 365 checked ledger entries, 0 unchecked entries, and 0 remaining filename mismatches after applying the six corrections. No recipe JSON, index, image, or production database record was changed.

## Editorial hold resolutions (2026-12-29)

The user's direction to proceed is applied as an editorial decision for the two previously held source/production divergences. These decisions select the canonical GitHub source recipe only; they do not authorize production writes.

- **Indian ID 527 Kadai Mushroom:** retain the current GitHub JSON as canonical without changing its title or image. Its freshly roasted kadai masala, separately sautéed mushrooms and staged onion-tomato/capsicum method are corroborated by Dassana Amit ([Veg Recipes of India](https://www.vegrecipesofindia.com/kadai-mushroom-recipe/), updated 2025-07-03) and Chef Nilesh Limaye ([Kalnirnay](https://www.kalnirnay.com/blog/october-2022/the-most-incredible-recipe-about-kadai-mushroom-youll-ever-read/), 2022-10-01). The production blended-paste method is not selected for this source ID.
- **Spanish ID 2001 Churros:** retain the current GitHub JSON as canonical traditional Spanish-style churros without changing its title or image. The flour-water-salt dough and boiling-water method align with the Spanish Food and Nutrition Foundation's churros description ([FEN PDF](https://fen.org.es/MercadoAlimentosFEN/pdfs/churros.pdf)), The Guardian's technique review ([2021-06-30](https://www.theguardian.com/food/2021/jun/30/how-to-make-churros-recipe)) and Rick Bayless's distinction between traditional street-vendor dough and richer choux-style adaptations ([Rick Bayless](https://www.rickbayless.com/recipe/churros/)). The production egg-enriched method is not selected for this source ID.
- No recipe JSON, index, image, production database row, or deployment was changed. Any future sync must use a freshly generated complete dry-run plan and exact guarded manifest; historical allowlists remain stale.


## Full editorial-review dispositions (2026-12-29)

The user's reproduced local plan supplied exact before/after values for all 27 recipes (30 editorial field differences). The dispositions are recorded in the full source-to-production drift audit. Key safeguards: Mandi charcoal is outdoor-only; cooked rice and fermented-batter safety wording is conservative; momo serving references are expressed as pieces per person rather than confusing pieces with servings; and region-specific pairings are retained where they are more precise. The review explicitly retains useful existing guidance for Bengali-style Aloo Dum and Pandit-style Rogan Josh rather than replacing it merely because the source omitted it. No recipe JSON, index, image or production row was changed. A fresh guarded manifest and separate approval are still required for any production synchronization.
