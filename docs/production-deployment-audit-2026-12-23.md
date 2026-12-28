# Production deployment and source-data verification

Audit date: 2026-12-23  
Repository: `rajmhj510-ship-it/recipe-cms`  
Branch: `main`

## Deployment

- Latest production deployment checked: `dpl_E69AU3FFDPTXLJBk7CAxBFWhVgTh`.
- Deployed Git commit: `809d1b824fbea2b3f57ce96e2c9a90e88e4aa5bb` (parent `d1bafbca3552fc4612c3d6b26dbdc19411cc513d`, the latest application/content source commit at that point).
- Vercel project: `recipes` (`prj_wfuZUBWZKlp1bwIVLckX4v0HsQFj`), Hobby team `recipe-cms`.
- Deployment URL: `https://recipes-6mpmp4w39-recipe-cms.vercel.app`; production alias: `https://rcms26.vercel.app`.
- Deployment state: `READY`; Vercel confirms the production alias is attached.
- GitHub `main` has advanced beyond this deployment only through Markdown audit-document updates; no application code, recipe JSON, indexes, or image assets changed after the deployed source commit in this documentation batch. No app redeploy is required for those documentation-only commits.
- The prior read-only HTTP checks recorded homepage `200 OK` and `/recipes` `200 OK`. No rollback was performed.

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

- GitHub cookbook content and image manifest: validated by Project quality checks run #3210 on source commit `ed91bba1714665c787c5685725a393260a9c5217`; subsequent changes are Markdown-only.
- Vercel production deployment: `READY`, HTTP 200.
- Current production recipe table: 365 rows, 365 unique GitHub source IDs, 0 unlinked rows, and 0 duplicate source IDs.
- Production image paths: 12 differences are URL-encoding only, 13 point to byte-identical alternate files, and 6 point to missing tracked files. The Vietnamese spring-roll path is a byte-identical alternate, not a wrong displayed image.
- Production database synchronization is substantially reconciled by source ID, but the six missing image paths and one minor title spelling difference remain. No production database write was performed. See [Production recipe source-sync audit](production-recipe-sync-audit-2026-12-23.md).


## Post-audit production correction record (2026-12-23)

The user subsequently authorized narrow production corrections. The Vietnamese Fresh Spring Rolls row (ID 798, GitHub ID 1403) now stores the canonical Vietnamese image path in both `image` and `imagePath`; the Thai/Vietnamese source image bytes were identical, and no image asset was replaced. The same authorized correction batch also repaired six broken image-path pairs, aligned the Lebanese Tabbouleh title spelling, and set Mustang Aloo's numeric serving count to 4. All affected rows were re-read and verified. The current aggregate remains 365 recipe rows, with no missing yield fields or empty image URLs. See [Production recipe source-sync audit](production-recipe-sync-audit-2026-12-23.md) for exact guarded statements and verification results.

The earlier “no production writes” statements above describe the read-only checks at the time they were performed; they are historical and do not describe the later authorized correction batch. No bulk importer was run and no physical image was modified.

## Latest cookbook source deployment follow-up (2026-12-23)

- Final recipe/index source commit: `3a0482a4b819960dd9e0b1ac40a877f3bdeaa944` (recipe content and matching cuisine index yield fields); GitHub Actions Project quality checks run #3220 (`51257528384`) passed in full, including JSON/image validation, index/ID/cuisine audit, editorial completeness, lint, typecheck, Next.js build, and social-image smoke test.
- Current production deployment inspected: `dpl_BthNqJAix3Gpk66xyFet2W585C2c`, state `READY`, target `production`, with `https://rcms26.vercel.app` attached. Its deployed Git commit is `c5fbee54b7276976d99a323f86b2b1b46c4bd87d`, so it does not yet contain the subsequent portion and index corrections.
- A production deployment request for the tested source commit was rejected by Vercel with HTTP 402 (`api-deployments-free-per-day`): the Hobby team exceeded 100 deployment API calls for the day; Vercel reports a 24-hour retry window. No deployment was created for the tested commit, and no billing/plan/team setting was changed.
- The local project path/CLI is not available in this execution environment, so the CLI fallback could not be run here. Once the daily limit resets, or from the user's linked local checkout, deploy the current main branch using the Vercel CLI with the explicit team scope. The user can run `git pull --ff-only origin main` followed by `vercel --scope recipe-cms deploy . --target production` from `~/Projects/recipe-cms`.
- No production database importer or bulk sync was run. The source/index edits remain on GitHub `main`; the updated recipe content is not yet live on the production alias.


# Local-first bulk production deployment plan

Date: 2026-12-28  
Repository: `rajmhj510-ship-it/recipe-cms`  
Local checkout: `~/Projects/recipe-cms`  
Vercel project/team: `recipe-cms`  
Production alias: `https://rcms26.vercel.app`

## Non-negotiable deployment rule

Do not create preview or production deployments from individual GitHub commits during the catalogue audit. Do not call Vercel deployment APIs as a substitute for local validation. The complete, tested source must first be pulled into the user's local checkout, validated there, and deployed once as a consolidated production build.

This supersedes earlier deployment notes that suggested retrying a Vercel deployment after the daily API quota reset. The earlier HTTP 402 is retained as historical context only.

## Source and CI checkpoint

- Catalogue source-backed regional identity review: 365/365 existing recipes across 15 cuisine groups.
- Focused recipe JSON/ingredient-formatting consistency audit: 365/365.
- Cookbook validation and index/editorial audits: passed in GitHub Actions.
- Latest full quality workflow: run #3459, [GitHub Actions run 52230316135](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52230316135), completed successfully on code commit `efe82a84b0437332203c983d38ed5edc2f15b36a`.
- Current `main` at the time of this plan: `e87b4892c588e5889d55f1fb45eb2a54f6f96537`; commits after the tested code SHA are documentation-only.
- CI includes dependency audit, auth/security tests, Prisma generation and CI migrations, importer/timing tests, duplicate/source-identity checks, image audit, JSON/image validation, index/ID/cuisine audit, editorial audit, lint, typecheck, Next.js production build and social-image smoke test.

## Local validation sequence

From the user's Kali terminal:

```bash
cd ~/Projects/recipe-cms
git status -sb
git fetch origin
git switch main
git pull --ff-only origin main
npm ci
npx prisma generate
npm run lint
npm run typecheck
npm run cookbook:validate
npm run cookbook:audit-index
npm run cookbook:audit-editorial
npm run audit:cookbook-images
git diff --check
npm run build
git status -sb
```

Keep the existing local `.env` and Vercel link intact. Do not run `cookbook:import`, `cookbook:import:fresh`, production migrations manually, or any database synchronization/import command as part of this content deployment. The production build's own deployment migration step is managed by the application's existing Vercel build configuration; a local build with no `VERCEL_ENV=production` skips production migrations.

If any validation command fails, stop before deployment and resolve the failure first. Review any generated-file changes after `npm run build`; do not discard unrelated local work.

## One bulk production deployment

Only after all local checks pass, from the linked project root, make one production deployment:

```bash
vercel --prod --scope recipe-cms
```

This uses the Vercel CLI's documented `--prod` option and the existing team scope. Do not run a second deployment just to retry a failed command; inspect the CLI result first and resolve the cause before any retry.

After the single deployment reaches READY, verify the production alias, homepage, recipe index, a Nepali recipe, a non-Nepali recipe, search, sitemap, robots.txt, admin authentication and image responses. Compare the deployed source commit with the validated local `main` commit.

## Explicitly deferred

- No Vercel deployment is being triggered by this document or by GitHub Actions.
- No production database import/sync is included.
- No new recipes are added during the existing-catalogue audit.
- Existing generated images are preserved; no image is regenerated, replaced or deleted.


## Production Prisma migration-ledger inspection (2026-12-28)

A read-only SELECT against the production branch's public."_prisma_migrations" table returned 10 ledger rows for 7 distinct migration names. All 10 rows have finished_at populated and rolled_back_at IS NULL. The seven migration names currently present under prisma/migrations/ are represented in the ledger.

The inspection also found historical ledger irregularities that should be understood before any future migration-history repair:

- 20260911105149_init appears twice, with the same checksum and one applied step in each row.
- 20260914121423_add_github_recipe_structure appears twice, with the same checksum and one applied step in each row.
- 20261210130000_add_recipe_time_estimate_flag appears once in production but is absent from current GitHub main. Its checksum is identical to the current 20261211130000_add_recipe_time_estimate_provenance migration SQL; its ledger row reports zero applied steps and a finished timestamp. The current migration SQL hash was independently calculated and matches that checksum.

These facts establish duplicate historical entries and one orphaned historical migration name; they do not establish why those rows were recorded. Do not delete or edit rows in _prisma_migrations, recreate migrations, or use migrate resolve as a cleanup shortcut. No production schema or ledger writes were made during this inspection.

**Release gate:** before a future production deployment that introduces a new migration, run npx prisma migrate status from the user's validated local checkout against the intended production connection and capture the exact result. If Prisma reports failed, divergent, or unapplied history, stop and review the migration history with the user before deploying. The current audit has not established a migration failure, and this historical anomaly alone is not evidence that the schema is incorrect.


## Current Vercel alias recheck (2026-12-28)

A read-only Vercel API inspection confirmed that `rcms26.vercel.app` still resolves to deployment `dpl_EDowJjfv4tnc8UG2nvA8zJJ9qiH9`. The deployment is READY and targets production, but its Git source is main commit `a0998a93af6094f800e05f20ca92aa75adace699`, which predates the current validated source/test commit `28af2aa5c5fa866f8a53ea1fba5554ccf3b00506`.

Recent deployment records for commits `0827d424666f2f36978bf9f0124a3d9522d4fecb` and `6aed15da3a32e4542d53290b5e55008d577a3553` are CANCELED and do not own the production alias. No current main deployment was created, no alias was assigned, and no production deployment was triggered by this audit.

**Release gate remains unchanged:** the final consolidated deployment requires the user's explicit authorization after pulling and validating current main locally. Keep cookbook import disabled and do not combine a code-only deployment with a production recipe-content sync.
