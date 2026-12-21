# Recipe JSON content-formatting audit

Audit date: 2026-12-21  
Branch reviewed: `main`  
Scope: every individual recipe JSON file under `content/cookbook/data/<cuisine>/`.

## Coverage

- Recipe JSON files inspected: 365 of 365.
- Cuisine directories represented: 15.
- All 365 files parsed as JSON during the review.
- All 365 files were checked against the repository's canonical JSON serialization (UTF-8, two-space indentation, one trailing newline). Three non-canonical files were corrected; the final repository state is canonical.
- Every recipe's ingredient and instruction section headings were inspected for consistency.
- Every instruction step string was inspected for embedded newlines, bullet characters, and numbered substeps.
- Ingredient quantity ordering and time-field unit labels were checked across the recipe set.

## Corrections made

- Removed numeric/“Step N” prefixes and trailing colons from 111 instruction-section headings. The array order remains the authoritative step order; recipe sequence and content were preserved.
- Removed trailing colons and normalized initial capitalization in nine ingredient-section heading sets.
- Reworked the grilled-vegetable pita instructions from numbered, multiline bullet content inside separate duplicate “Instructions” sections into one section with four individual, complete steps.
- Converted measurable citrus juice entries to quantity-first form (for example, `½ lime, juiced`).
- Moved an oil-frying temperature out of the churros ingredient list; the frying temperature remains in the frying method.
- Corrected a toddy substitution ingredient line in Goan sannas to quantity-first format.
- Corrected one trailing whitespace issue in Dan Dan noodles.
- Canonicalized the JSON formatting of `aloo-chaat.json`, `aloo-tikki.json`, and `badam-barfi.json`.

## Formatting standard

The project editorial standard now records the formatting rules: quantity-first measured ingredients, descriptive unnumbered section headings, one complete instruction per step entry, no embedded bullet/newline lists, consistent section-title punctuation, and canonical JSON serialization.

## Validation

GitHub Actions quality workflow passed for content commit `0c8d374f8584deb88101e418819c41d0a193b71d`, including:

- Cookbook JSON and image validation
- Recipe index, ID, and cuisine-assignment audit
- Recipe editorial completeness and duplicate-content audit
- Cookbook validator failure-case tests
- Lint, typecheck, Prisma client generation, and production build
- Social-image route smoke test

Workflow: https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/50750409026

## Limits and unresolved editorial work

This audit establishes structural and presentation consistency. It does not certify that every recipe's quantities, regional authenticity, ingredient-to-method relationship, timing, yield, image rights, or culinary technique has been independently source-verified. Missing serving yields remain blank unless a reliable source or tested batch confirms them. No new recipe records were added.
