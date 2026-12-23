# Cookbook image asset and reference audit

Audit date: 2026-12-23  
Branch reviewed: `main`

## Inventory and validation

- Tracked cookbook image assets: **398**.
- Distinct image paths referenced by recipe data: **365**.
- Unreferenced cuisine-folder image assets: **33**.
- Root-level application assets such as `logo.png` and `placeholder.png` are outside the cookbook image manifest by design.
- Image audit: 398 files, 114.44 MB total; 0 unreadable/invalid files.
- The image manifest was stale at 386 entries and has been regenerated from the tracked Git tree to include all 398 eligible cuisine-folder image files.

## Exact duplicate-content groups

The image audit detected 13 byte-identical pairs:

1. `american/mac-and-cheese.jpg` = `italian/mac-and-cheese.jpg`
2. `continental/cassic-caesar-salad.jpg` = `continental/classic-caesar-salad.jpg`
3. `continental/chicken-a-la-king.jpg` = `continental/chicken-à-la-king.jpg`
4. `continental/chilled-watermelon-&-feta-soup.jpg` = `continental/chilled-watermelon-feta-soup.jpg`
5. `continental/grilled-chicken-breast-hasselback-potato-glazed-carrot-beetroot-puree.jpg` = `continental/grilled-chicken-breast-with-hasselback-potato-glazed-carrot-&-savoury-beetroot-purée.jpg`
6. `continental/grilled-chicken-tuscan-potatoes-buttered-vegetables-chicken-jus.jpg` = `continental/grilled-chicken-with-tuscan-potatoes-buttered-vegetables-&-chicken-jus.jpg`
7. `continental/mexican-corn-salad (esquites-style).jpg` = `mexican/mexican-corn-salad-esquites-style.jpg`
8. `continental/nicoise-salad.jpg` = `continental/niçoise-salad.jpg`
9. `continental/spaghetti-bolognese.jpg` = `italian/spaghetti-bolognese.jpg`
10. `indian/vegetable-jalfrezi.jpg` = `indian/vegetable-jhalfrezi.jpg`
11. `italian/fettuccine-afredo-sauce.jpg` = `italian/fettuccine-alfredo-sauce.jpg`
12. `mexican/nachos-with-Fresh-tomato-salsa.jpg` = `mexican/nachos-with-roasted-tomato-salsa.jpg`
13. `thai/fresh-thai-spring-rolls.jpg` = `vietnamese/fresh-vietnamese-spring-rolls.jpg`

A byte-identical pair is not proof that the unreferenced copy is safe to delete: the names may indicate different dishes, historical recipe variants, or a misnamed asset. No image file was deleted, replaced, or regenerated. All duplicate groups remain for explicit mapping review.

## Unreferenced cuisine-folder assets

These 33 tracked files were present in the physical inventory but not referenced by the recipe JSON data or cuisine indexes at the time of the user-provided reference report:

- `arabic/shakshukaa.jpg`
- `chinese/hunan-stir-Fried-noodles.jpg`
- `chinese/vegetarian-hunan-stir-fried-noodles.jpg`
- `continental/american breakfast1.jpg`
- `continental/american-breakfast.jpg`
- `continental/cassic-caesar-salad.jpg`
- `continental/chicken-à-la-king.jpg`
- `continental/chilled-watermelon-&-feta-soup.jpg`
- `continental/continental-breakfast.jpg`
- `continental/cornflakes-coated chicken.jpg`
- `continental/english-breakfast.jpg`
- `continental/fruit-caviar.jpg`
- `continental/full-english-breakfast.jpg`
- `continental/grilled-chicken-breast-with-hasselback-potato-glazed-carrot-&-savoury-beetroot-purée.jpg`
- `continental/grilled-chicken-with-tuscan-potatoes-buttered-vegetables-&-chicken-jus.jpg`
- `continental/mexican-corn-salad (esquites-style).jpg`
- `continental/minestrone-soup.jpg`
- `continental/niçoise-salad.jpg`
- `continental/spaghetti-bolognese.jpg`
- `continental/steam-fish-with-hollandaise-sauce1.jpg`
- `indian/Jalebi -Instant.jpg`
- `indian/green-gravy.jpg`
- `indian/vegetable-jhalfrezi.jpg`
- `indian/yellow-gravy-ybg.jpg`
- `italian/chicken-chili.jpg`
- `italian/fettuccine-afredo-sauce.jpg`
- `italian/mac-and-cheese.jpg`
- `mexican/nachos-with-Fresh-tomato-salsa.jpg`
- `thai/fresh-thai-spring-rolls.jpg`
- `thai/khao-pad-sapparod.jpg`
- `thai/nam-prik-gaeng-daeng.jpg`
- `thai/phat-kaphrao.jpg`
- `thai/yellow-curry.jpg`

## Advisory warnings

- `italian/pizza-dough.jpg`: low resolution, 436 × 276 px (0.02 MB).
- `nepali/bara.png`: large file, 1448 × 1086 px (3.11 MB).
- `nepali/yomari.png`: large file, 1536 × 1024 px (2.49 MB).

These are advisory only. No image was resized or regenerated.

## Follow-up

1. Map each unreferenced image to a current recipe, historical/retired recipe, or intentionally unused asset.
2. Confirm whether duplicate-content pairs represent intentional aliases or safe-to-remove redundant files. Do not delete by hash alone.
3. Resolve the Italian pizza-dough low-resolution warning only if a suitable existing authorized asset can be identified; do not regenerate or replace without permission.
4. Consider file-size optimization for the two large Nepali assets only if visual quality can be preserved and after approval.

## Change-control summary

Only `content/cookbook/image-manifest.json` was updated to synchronize 398 tracked cuisine-folder assets. No physical image file, recipe image reference, recipe JSON, or index record was changed by this image-audit batch.
