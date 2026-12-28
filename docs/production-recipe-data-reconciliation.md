# Production recipe data reconciliation

> **Historical snapshot warning (2026-12-28):** The 428-row counts and identity findings in this document describe the 2026-12-21 snapshot and the earlier interrupted-import investigation. Current production has 365 rows, all 365 current source IDs linked exactly once, and zero source-ID mismatches. See [Production source-to-database drift audit](production-source-to-database-drift-audit-2026-12-28.md) for current source-field drift. Historical incident details below remain part of the audit trail.

Snapshot date: 2026-12-21

## Observed counts

- GitHub source index: 363 recipe records (15 cuisine indexes).
- Public production recipe collection: 408 unique visible recipes.
- Production sitemap before the canonical-selection fix: 428 recipe URLs.
- The 20-URL sitemap difference is caused by duplicate-title records that the public collection already hides.

The 45-record difference between the source index and the public collection is a reconciliation gap, not proof that 45 records should be deleted. Several live titles are older or longer variants of source titles. Preserve database records until each mapping is confirmed.

## Source identity backfill

The importer previously found an existing recipe by slug and skipped it without filling its `githubId`. This left older database rows unlinked even when their title matched a current source recipe.

The importer now fills a missing `githubId` when:
- the source recipe has a numeric ID;
- no database recipe is already linked to that ID; and
- an existing recipe was matched by its normalized source slug.

The operation is idempotent and does not overwrite recipe content, editor-maintained timings, serving values, yield labels, or custom images. A dry run reports the number of source-ID links planned before any write.

## Live database identity snapshot

Read-only snapshot of the production `public."Recipe"` table on 2026-12-21:

- Database rows: 428.
- Rows with a GitHub source ID: 220.
- Rows without a GitHub source ID: 208.
- Distinct case-insensitive trimmed titles: 408.

A comparison of the 208 unlinked database titles against current source recipe filenames using the importer's Unicode-normalized slug convention found 134 filename/title candidates. This is a candidate count, not a verified mapping: the source JSON title and numeric ID still need to be checked before any link is applied. The remaining 82 rows did not match a source filename through that comparison.

The importer now tries an exact case-insensitive title match after source-ID and normalized-slug lookup. It links a legacy row only when that title match is unique. Multiple title matches, or a match already linked to a different source ID, are reported for manual review and skipped. Integration tests cover both the unique legacy-title match and ambiguous-title safety cases.

This snapshot was read-only. No production recipe rows, categories, or source IDs were changed during the comparison.

## Exact-title identity cross-check

A second read-only comparison on 2026-12-21 compared all 428 production rows with the 363 current source records using case-insensitive, trimmed exact titles:

- 160 unlinked database rows have exactly one matching source title.
- 29 of those source IDs are already assigned to another database row. In 28 cases, the already-linked row has a different title; one is a duplicate row with the same title.
- 131 unlinked rows match a source ID that is not currently linked. These represent 122 distinct source IDs because nine source IDs each match two legacy database rows with duplicate titles.
- 48 unlinked rows have no exact-title match in the current source index.

These are identity-review findings, not authorization to link or delete records. In particular, the importer currently gives an existing `githubId` match priority over title matching. The 28 different-title source-ID conflicts therefore need investigation before a production import is used to refresh images, serving metadata, or estimated timings for those records. The nine duplicate-title pairs also require canonical-record review; the importer correctly skips ambiguous title-only matches.

No production data was changed during this cross-check. Do not automatically reassign existing source IDs, merge duplicate rows, or delete unmatched rows based only on these counts.

## Interrupted production import incident

During the 2026-12-21 production deployment attempt for commit `fc3059c`, the build's production migration step started the cookbook importer with `--apply`. The deployment was canceled after a read-only check showed source-ID/title conflicts.

A Neon point-in-time branch was created from production at `2026-12-21T04:36:10Z`, before the importer ran:
- Branch: `pre-import-snapshot-2026-12-21`
- Branch ID: `br-odd-sunset-awdr1hl4`
- Parent production branch: `br-wispy-breeze-awbseixd`

A read-only full-row comparison against that snapshot found 14 recipe rows whose `updatedAt` changed during the import window. Ten rows had their image and image path replaced with assets belonging to another recipe:

| Database row | Recipe | Pre-import image | Post-import image |
| ---: | --- | --- | --- |
| 49 | Aloo Chop | `paneer-tikka.jpg` | `aloo-chop.jpg` |
| 50 | Aloo Dum | `paneer-butter-masala.jpg` | `aloo-dum.jpg` |
| 60 | Bread Pakoda | `pakoda-onion-base.jpg` | `bread-pakoda.jpg` |
| 62 | Chana Masala | `palak-paneer.jpg` | `chana-masala.jpg` |
| 73 | Chicken Tikka | `seekh-kebab.jpg` | `chicken-tikka.jpg` |
| 79 | Dahi Aloo | `vegetable-korma.jpg` | `dahi-aloo.jpg` |
| 80 | Dal Tadka | `matar-paneer.jpg` | `dal-tadka.jpg` |
| 90 | Hyderabadi Dum Biryani (Chicken) | `special-fish-curry.jpg` | `hyderabadi-dum-biryani.jpg` |
| 98 | Kori Gassi (Mangalorean Chicken Curry) | `kori-gassi.jpg` | `fish-curry.jpg` |
| 115 | Pork Vindaloo | `pork-vindaloo.jpg` | `idli.jpg` |

The other four touched rows (IDs 52, 67, 72, and 93) had only their `updatedAt` changed; no other column differed in the full-row comparison. The comparison found no changes to serving, yield, or timing values on these 14 rows.

After cancellation, production still reported 428 rows, 220 non-null `githubId` values, and 208 null `githubId` values. The point-in-time branch preserves the exact pre-import values for forensic comparison. The initial restoration of those 10 image fields from the snapshot was subsequently reviewed against the canonical GitHub recipe JSON files and superseded: the snapshot itself contained stale/mismatched image paths for eight recipes. On 2026-12-21, all 10 affected database rows were corrected to their own source recipe IDs and canonical image/imagePath values using guarded updates matching row ID, title, and the previously observed source ID. A follow-up SELECT verified all 10 corrected IDs and image paths. The four timestamp-only rows were left untouched. The point-in-time snapshot remains unchanged and is retained for audit.

The importer now stops and reports a manual-review conflict when an existing source-ID match has a different title and the source JSON filename does not match the database recipe slug. This allows legitimate editorial title variants when the stable filename still identifies the same recipe, while rejecting cross-recipe ID collisions. It also skips slug/title matches whose existing `githubId` belongs to a different source record. Integration tests cover both the unsafe collision and a legitimate title suffix. Production cookbook imports are disabled by default during deployment; they require the explicit Vercel environment setting `ENABLE_PRODUCTION_COOKBOOK_IMPORT=true` after identity review.

The updated read-only identity audit compared all 428 production rows against the 363 current source records across all 15 cuisine indexes, using normalized source JSON filenames as the primary identity key. It found 269 unique database-slug/source-filename matches: 103 already have the matching source ID, 42 linked rows have a different source ID, and 124 matching rows are unlinked. Two additional database slugs are ambiguous because each matches two source filenames. Of the 42 linked mismatches, 27 candidate source IDs are occupied by other production rows and 15 are unoccupied; the occupied IDs require complete collision-chain reconciliation, not one-row-at-a-time updates. Six other linked production IDs do not exist in the current source index and need separate legacy review. The 42 mismatched rows also have image paths that do not match the canonical source image for their own source filename. No production writes were made during this expanded audit. The 10 previously corrected rows remain verified and are excluded from the 42 mismatches. Full row-by-row candidates, collision occupants, ambiguous slugs, and the safety plan are recorded in `docs/production-recipe-identity-candidate-audit.md`. Future production builds therefore run migrations without automatically applying recipe imports unless that opt-in is deliberately enabled. The previous ready production deployment remains the active release.

## Sitemap consistency

The public recipe collection and sitemap now share the same canonical selector. It normalizes recipe titles and prefers a GitHub-linked record when duplicate titles exist. This removes sitemap URLs for duplicate records hidden from the public collection.

## Deployment and safety

- The source-index count is not a live database count.
- The pre-import point-in-time branch preserves the production values before the interrupted import; it was not used as the final source of truth for the 10 image corrections.
- Ten production recipe rows were explicitly corrected to their canonical GitHub source IDs and image paths, with guarded updates and follow-up verification. No other recipe rows were changed by that correction.
- No recipe or category records were deleted, and no broad source-ID remapping or duplicate cleanup was performed.
- Production cookbook imports remain disabled by default. Do not enable `ENABLE_PRODUCTION_COOKBOOK_IMPORT=true` until the remaining source-identity conflicts have been reconciled and the importer dry run has been reviewed.
- The 77 linked-row display-title differences and nine raw image-path differences are audit leads, not confirmed defects. The 52 candidate source-ID remaps are not approved mappings; occupied targets and ambiguous matches must be resolved as a complete one-to-one mapping before any write.
- The previous ready production deployment remains active. Commits after its deployed SHA have not been confirmed as deployed; do not describe GitHub `main` as live until a production deployment reports `READY`.
