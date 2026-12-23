# Small-cuisine editorial consistency audit

Audit date: 2026-12-23  
Branch reviewed: `main`  
Scope: all 16 recipe JSON files across American, Malaysian, Spanish, Tibetan, Vietnamese, Indo-Chinese, and Turkish cuisine directories.

## Review scope and limits

Each individual record was read for ingredient-to-method alignment, quantity and yield coherence, instruction sequence, optionality, obvious food-handling omissions, and naming consistency. This is a text-based consistency pass, not a cooked-recipe test, comprehensive cultural-authenticity assessment, or visual image approval.

## Correction committed

**Vietnamese Fresh Spring Rolls (ID 1403):** Added explicit raw bean-sprout safety guidance. The recipe now warns that washing does not eliminate all sprout-related risk and advises children, older adults, pregnant people, and people with weakened immune systems to avoid raw or lightly cooked sprouts; it offers omission or thorough cooking as alternatives.

Evidence: FDA, “Selecting and Serving Produce Safely,” which explains that raw or lightly cooked sprouts may contain harmful bacteria and that people more vulnerable to foodborne illness should avoid raw or lightly cooked sprouts: https://www.fda.gov/food/buy-store-serve-safe-food/selecting-and-serving-produce-safely

The modified recipe was fetched again and parsed successfully as JSON.

## Files reviewed

### American (1)
- `mac-and-cheese.json` — ID 1401, Baked Macaroni and Cheese.

### Malaysian (1)
- `hokkien-mee.json` — ID 1402, Malaysian Hokkien Mee (KL-Style).

### Spanish (1)
- `churros.json` — ID 2001, Churros.

### Tibetan (1)
- `thenthuk.json` — ID 208, Chicken Thenthuk.

### Vietnamese (1)
- `fresh-spring-rolls.json` — ID 1403, Vietnamese Fresh Spring Rolls.

### Indo-Chinese (5)
- `butter-garlic-chicken.json` — ID 1001.
- `chicken-manchow-soup.json` — ID 1002.
- `manchow-soup.json` — ID 1004.
- `potato-chili.json` — ID 1005.
- `vegetable-manchow-soup.json` — ID 1003.

### Turkish (6)
- `adana-kebab.json` — ID 3004.
- `baklava.json` — ID 3005.
- `hunkar-begendi.json` — ID 3002.
- `iskender-kebab.json` — ID 3003.
- `kunefe.json` — ID 3006.
- `tulumba.json` — ID 3001.

## Follow-up and limits

- The recipes were not prepared in a test kitchen. Actual yields, frying behaviour, texture, and regional technique should be tested where those are publication-critical.
- No recipe was added, deleted, merged, or assigned a new ID.
- No image path or physical image asset was changed.
- Run the full repository cookbook validator, index audit, editorial audit, and targeted tests from a clean checkout after all cuisine reviews are integrated.

## Change-control summary

Only the Vietnamese Fresh Spring Rolls safety wording and this tracking document are part of this batch.
