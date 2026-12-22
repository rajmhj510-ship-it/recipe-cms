# Production recipe identity and duplicate-title audit — 2026-12-22

## Scope and safety

Compared the current GitHub cookbook source index (365 recipe records) with the production Neon `Recipe` table (428 rows). All SQL inspection used read-only transactions/SELECT statements. No production rows, image fields, slugs, or source IDs were modified.

## Name and identity cross-check

| Check | Result |
|---|---:|
| GitHub source recipe records | 365 |
| Production Recipe rows | 428 |
| DB rows with a unique exact normalized-title candidate | 346 |
| DB rows with no exact normalized-title candidate | 82 |
| Source records with one DB title match | 316 |
| Source records matching multiple DB rows | 15 |
| Repeated normalized-title groups in DB | 20 |
| Rows whose linked source ID points to a different title | 77 |

Title normalization removes diacritics, punctuation, and case differences. It is a candidate-generation technique, not proof of identity. The 77 source-ID/title conflicts include clear cross-recipe examples such as Aloo Gobi linked to the Chicken Shahi Korma source record and Aloo Matar Bhaji linked to Baingan Bharta. Source ID alone must not authorize a content update.

## Repeated-title pairs

A deeper query compared each of the 20 same-title pairs by metadata, ordered ingredient text, ordered instruction text, timestamps, and image references.

- Every pair has the same database `image` and `imagePath` values.
- Seven pairs have identical ordered ingredient and instruction text: Buff Steamed Mo:Mo (143/356), Fish-Flavored Eggplant (31/167), Hot Chili Sauce (33/173), Jhol Mo:Mo (146/357), White Gravy (135/311), İskender Kebab (157/372), and Künefe (158/373). They still differ in at least some other recipe metadata, so do not merge automatically.
- The other 13 pairs differ in ingredient and/or instruction text. Representative pairs: Béchamel Sauce (186/379), Chicken à la Kiev (191/380), Chicken à la King (192/381), French Onion Soup (221/383), Niçoise Salad (245/390), and Velouté Sauce (271/400). These are not exact duplicates.
- Several second rows were created later, including IDs 379–400 on 2026-12-18. Creation time is not enough to decide canonical ownership.

## Recommended handling

1. Preserve all 428 production rows while investigating.
2. Reconcile by cuisine, source filename, normalized slug, title, ingredient fingerprint, and instruction fingerprint together.
3. Compare featured/favorite state, category, timestamps, image references, and any foreign-key/application references before deciding whether two rows represent a duplicate import, a deliberate alternate, or separate editorial versions.
4. Build a reviewed mapping ledger for every one of the 77 linked ID/title conflicts and 82 title-unmatched rows.
5. Only after mapping is reviewed, prepare a reversible migration on a disposable database branch. Do not run it against production without explicit approval.

## Image inventory

The repository's existing one-time inventory remains **386 unique recipe-image paths**. This audit only compared the two database image-reference columns for equality across duplicate-title pairs; it did not recount repository assets.

## Validation

GitHub quality workflow run #2570 for commit `c086cd47be3d380153e51a5d20f1ef717ec5a8aa` completed successfully. Database inspection was read-only. No production data was changed.
