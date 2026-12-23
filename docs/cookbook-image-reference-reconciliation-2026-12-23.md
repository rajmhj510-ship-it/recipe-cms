# Cookbook image-reference reconciliation

Audit date: 2026-12-23  
Repository: `main`  
Scope: physical files under `public/cookbook/images/` compared with image paths found in the 365 individual recipe JSON files and their 15 cuisine index JSON files.

## Inventory result

The local read-only inventory report supplied during this audit found 400 physical image files, 365 distinct referenced image paths, and 35 physical files not referenced by recipe/index JSON. Two of the 35 are root-level application assets (`logo.png` and `placeholder.png`), not cuisine recipe images. The remaining 33 are cuisine-directory candidates.

The image manifest generator intentionally includes every image below a cuisine directory, not only images referenced by recipe records. Therefore, an unreferenced cuisine image appearing in `image-manifest.json` is not, by itself, a generator defect. The manifest currently represents the physical cuisine image library.

## Exact duplicate-content candidates

The image metadata audit found 13 exact duplicate-content groups. In each group below, the first path is the unreferenced file and the second is the path identified as referenced by the supplied reference report:

| Unreferenced file | Referenced matching file |
| --- | --- |
| `italian/mac-and-cheese.jpg` | `american/mac-and-cheese.jpg` |
| `continental/cassic-caesar-salad.jpg` | `continental/classic-caesar-salad.jpg` |
| `continental/chicken-à-la-king.jpg` | `continental/chicken-a-la-king.jpg` |
| `continental/chilled-watermelon-&-feta-soup.jpg` | `continental/chilled-watermelon-feta-soup.jpg` |
| `continental/grilled-chicken-breast-with-hasselback-potato-glazed-carrot-&-savoury-beetroot-purée.jpg` | `continental/grilled-chicken-breast-hasselback-potato-glazed-carrot-beetroot-puree.jpg` |
| `continental/grilled-chicken-with-tuscan-potatoes-buttered-vegetables-&-chicken-jus.jpg` | `continental/grilled-chicken-tuscan-potatoes-buttered-vegetables-chicken-jus.jpg` |
| `continental/mexican-corn-salad (esquites-style).jpg` | `mexican/mexican-corn-salad-esquites-style.jpg` |
| `continental/niçoise-salad.jpg` | `continental/nicoise-salad.jpg` |
| `continental/spaghetti-bolognese.jpg` | `italian/spaghetti-bolognese.jpg` |
| `indian/vegetable-jhalfrezi.jpg` | `indian/vegetable-jalfrezi.jpg` |
| `italian/fettuccine-afredo-sauce.jpg` | `italian/fettuccine-alfredo-sauce.jpg` |
| `mexican/nachos-with-Fresh-tomato-salsa.jpg` | `mexican/nachos-with-roasted-tomato-salsa.jpg` |
| `thai/fresh-thai-spring-rolls.jpg` | `vietnamese/fresh-vietnamese-spring-rolls.jpg` |

These are byte-identical file pairs according to the image audit. This establishes duplicate bytes, not that the two cuisine assignments or recipe concepts are editorially interchangeable. No file was deleted or moved.

## Remaining unreferenced cuisine files

The following 20 files were not part of those 13 exact duplicate groups. Their status remains unresolved; filenames alone cannot establish whether they are legacy images, alternate images, missing recipe references, or assets for removed recipes.

- `arabic/shakshukaa.jpg`
- `chinese/hunan-stir-Fried-noodles.jpg`
- `chinese/vegetarian-hunan-stir-fried-noodles.jpg`
- `continental/american breakfast1.jpg`
- `continental/american-breakfast.jpg`
- `continental/continental-breakfast.jpg`
- `continental/cornflakes-coated chicken.jpg`
- `continental/english-breakfast.jpg`
- `continental/fruit-caviar.jpg`
- `continental/full-english-breakfast.jpg`
- `continental/minestrone-soup.jpg`
- `continental/steam-fish-with-hollandaise-sauce1.jpg`
- `indian/Jalebi -Instant.jpg`
- `indian/green-gravy.jpg`
- `indian/yellow-gravy-ybg.jpg`
- `italian/chicken-chili.jpg`
- `thai/khao-pad-sapparod.jpg`
- `thai/nam-prik-gaeng-daeng.jpg`
- `thai/phat-kaphrao.jpg`
- `thai/yellow-curry.jpg`

## Checks against current recipe inventory

Several filenames resemble assets associated with existing records, but their actual image contents and suitability have not been visually verified:

- Arabic `shakshukaa.jpg` resembles the current Shakshuka record, whose configured image is `arabic/shakshuka.jpg`.
- Continental `cornflakes-coated chicken.jpg` resembles the current Cornflakes-Coated Chicken record, whose configured image is `continental/cornflakes-coated-chicken.jpg`.
- Continental `steam-fish-with-hollandaise-sauce1.jpg` resembles the current Steamed Fish with Hollandaise Sauce record, whose configured image is `continental/steam-fish-with-hollandaise-sauce.jpg`.
- Indian `Jalebi -Instant.jpg` resembles the current Jalebi record, whose configured image is `indian/jalebi.jpg`.
- Indian `yellow-gravy-ybg.jpg` resembles the current Yellow Gravy record, whose configured image is `indian/yellow-gravy.jpg`.

These are filename-level leads only. Do not silently repoint recipes to these files. In particular, the remaining Chinese, Continental breakfast/soup, Indian green-gravy, Italian chicken-chili, and Thai candidates do not have an unambiguous matching active recipe filename in the current cuisine directory inventory.


## Current catalogue cross-check (2026-12-23)

The five filename-level leads above were checked against the active individual recipe files and cuisine indexes on `main`. The following records are genuine title/subject candidates, but the image bytes have not been visually inspected, so none is approved for reassignment:

| Unreferenced candidate | Active recipe record | Current configured image |
| --- | --- | --- |
| `arabic/shakshukaa.jpg` | ID 120, `data/arabic/shakshuka.json` — Shakshuka | `arabic/shakshuka.jpg` |
| `continental/cornflakes-coated chicken.jpg` | ID 351, `data/continental/cornflakes-coated-chicken.json` — Cornflakes-Coated Chicken | `continental/cornflakes-coated-chicken.jpg` |
| `continental/steam-fish-with-hollandaise-sauce1.jpg` | ID 352, `data/continental/steam-fish-with-hollandaise-sauce.json` — Steamed Fish with Hollandaise Sauce | `continental/steam-fish-with-hollandaise-sauce.jpg` |
| `indian/Jalebi -Instant.jpg` | ID 437, `data/indian/jalebi.json` — Jalebi | `indian/jalebi.jpg` |
| `indian/yellow-gravy-ybg.jpg` | ID 519, `data/indian/yellow-gravy.json` — Yellow Gravy (Yogurt-Besan Gravy) | `indian/yellow-gravy.jpg` |

Two Thai filenames are possible subject-level leads but are not direct matches to the current image paths: `thai/nam-prik-gaeng-daeng.jpg` may relate to ID 816, Red Curry Paste (`data/thai/red-curry-paste.json`), and `thai/yellow-curry.jpg` may relate to ID 802, Thai Yellow Curry Paste (`data/thai/gaeng-garee.json`). Their identity as the same prepared dish, and their visual suitability, remain unverified.

The other 13 cuisine files have no direct same-cuisine active recipe-file match in the current directory inventory: the two Hunan noodle images; the five breakfast images; fruit caviar; minestrone soup; Indian green gravy; Italian chicken chili; Khao Pad Sapparod; and Phat Kaphrao. This is evidence of no current direct filename/file match, not proof that the assets are obsolete; they may be legacy, alternate, or candidates for a future recipe record.

No image mapping or recipe record was changed. The next safe action is visual inspection of the seven candidate images (five direct title matches plus two Thai subject-level leads), followed by an explicit decision on the 13 unmatched files. No new recipes should be added before the existing catalogue audit is complete.

## Decision and next steps

- Keep all physical image files unchanged until visual and recipe-level matching is completed.
- Keep the two root-level application assets outside recipe-image reconciliation.
- Do not remove the unreferenced cuisine files from the generated manifest merely to force the manifest count to equal the number of recipe references.
- For exact duplicate-content pairs, decide canonical ownership using recipe identity and visual/context review before any cleanup.
- For the 20 unresolved files, inspect each image and compare it with the active recipe catalogue before assigning, retaining as legacy, or proposing removal.
- The 365 recipe JSON records and their index mappings are unchanged by this report.

This is a reference/inventory reconciliation, not a final image-to-recipe visual approval.
