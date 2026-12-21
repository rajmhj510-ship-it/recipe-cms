# Production recipe data reconciliation

Snapshot date: 2026-12-21

## Observed counts

- GitHub source index: 363 recipe records.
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

## Sitemap consistency

The public recipe collection and sitemap now share the same canonical selector. It normalizes recipe titles and prefers a GitHub-linked record when duplicate titles exist. This removes sitemap URLs for duplicate records hidden from the public collection.

## Deployment and safety

- The source-index count is not a live database count.
- The production snapshot was collected from publicly rendered pages; no production database rows were modified during this review.
- No recipe or category records were deleted.
- The next production import will apply the safe source-ID backfill.
- The legacy title variants and the 45-record count difference still require a read-only database-to-source reconciliation before any cleanup or deletion is considered.
