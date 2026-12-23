# Production deployment and source-data verification

Audit date: 2026-12-23  
Repository: `rajmhj510-ship-it/recipe-cms`  
Branch: `main`

## Deployment

- Deployed commit: `81d48150f7952f828753c9ab2213bf5b1e10b813`.
- Vercel project: `recipes` (`prj_wfuZUBWZKlp1bwIVLckX4v0HsQFj`), Hobby team `recipe-cms`.
- Production deployment: `dpl_77L99F4KMiDiQuczkHSep7gMoziA`.
- Deployment state: `READY`.
- Production alias: `https://rcms26.vercel.app`.
- Read-only HTTP checks: homepage `200 OK`; `/recipes` `200 OK`.
- The production deployment is serving the latest GitHub `main` commit. No rollback was performed.

## Live content mismatch found

The live homepage and `/recipes` page display Vietnamese Fresh Spring Rolls (Gỏi Cuốn) with this non-canonical image path:

`/cookbook/images/thai/fresh-thai-spring-rolls.jpg`

The canonical GitHub recipe record and Vietnamese cuisine index both specify:

`/cookbook/images/vietnamese/fresh-vietnamese-spring-rolls.jpg`

A read-only SELECT on the production Neon `main` branch found:

| Field | Production row |
| --- | --- |
| Database row ID | 798 |
| GitHub source ID | 1403 |
| Title | Vietnamese Fresh Spring Rolls (Gỏi Cuốn) |
| Slug | `vietnamese-fresh-spring-rolls-goi-cuon` |
| Current `image` | `/cookbook/images/thai/fresh-thai-spring-rolls.jpg` |
| Current `imagePath` | `assets/images/thai/fresh-thai-spring-rolls.jpg` |
| Expected `image` | `/cookbook/images/vietnamese/fresh-vietnamese-spring-rolls.jpg` |
| Expected `imagePath` | `/cookbook/images/vietnamese/fresh-vietnamese-spring-rolls.jpg` |

The historical `pre-import-snapshot-2026-12-21` branch contains the same mismatch on its corresponding row (ID 432). The Thai and Vietnamese image files are byte-identical, so the displayed food image itself is correct; the issue is the stored path/cuisine attribution. This is a pre-existing production data mismatch, not a regression introduced by the 2026-12-23 deployment.

## Production database safety

The production database reconciliation documents still identify a larger set of source-ID/title/image conflicts. The production cookbook importer remains disabled by default. A broad import or ID remapping could overwrite editor-owned data or assign images to the wrong recipes.

No production database writes were performed during this audit. The row above is a strong, uniquely identified path-normalization candidate because its GitHub source ID, title, and slug all match the canonical source record, and the current file bytes match the canonical Vietnamese asset exactly. However, a production SQL update is still a write to live user data and was not executed in this pass.

Recommended guarded correction, after explicit authorization:
- Match row ID `798`, GitHub ID `1403`, exact title, exact slug, and the currently observed Thai image/imagePath values.
- Update only the `image` and `imagePath` fields to the canonical Vietnamese paths.
- Verify the affected-row count is exactly one and re-read the row.
- Do not enable the general production cookbook importer or remap other source IDs as part of this targeted correction.

## Current status

- GitHub cookbook content and image manifest: validated by Project quality checks run #3199.
- Vercel production deployment: `READY`, HTTP 200.
- Current production recipe table: 365 rows, 365 unique GitHub source IDs, 0 unlinked rows, and 0 duplicate source IDs.
- Production image paths: 12 differences are URL-encoding only, 13 point to byte-identical alternate files, and 6 point to missing tracked files. The Vietnamese spring-roll path is a byte-identical alternate, not a wrong displayed image.
- Production database synchronization is substantially reconciled by source ID, but the six missing image paths and one minor title spelling difference remain. No production database write was performed. See [Production recipe source-sync audit](production-recipe-sync-audit-2026-12-23.md).
