# Recipe CMS release-readiness checkpoint

Date: 2026-12-28  
Repository: `rajmhj510-ship-it/recipe-cms`  
Branch: `main`  
Validated source commit: `1e8fdbfe7e068c6998fa4784cdae8f52c4bc1177`

## Local validation

The last user-reported local production build was run from `~/Projects/recipe-cms` on the earlier application commit `0a1cd1554cb94a9289b21cd64c6371489e228192`. It passed the checks below, but it predates the later strict manifest-shape validator/test commits. Do not treat the current source commit as locally revalidated until the user pulls current `main` and repeats the sequence in the deployment plan.

- Prisma Client 7.10.1 generation: passed.
- Generated Prisma whitespace normalization: passed; 16 generated TypeScript files normalized.
- Cookbook image manifest: generated successfully with 398 images.
- Next.js production build: passed, including TypeScript and all 16 static pages.
- Non-production build correctly skipped production database migrations.
- At that earlier checkpoint, `git status -sb` was clean and `git diff --check` had no output.
- Repeated build did not dirty the working tree at that earlier commit.

## GitHub Actions

The earlier full workflow #3482 passed on `1e8fdbfe7e068c6998fa4784cdae8f52c4bc1177`. The stricter manifest-shape validation and its negative tests were added in subsequent commits and the latest application/test code was validated by:

- Workflow run: [Project quality checks #3485](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52260617083)
- Run ID: `52260617083`
- Validated source commit: `4aba25193cea34c2465f3369436d4b657a7ab309`
- Conclusion: `success`
- All 36 substantive steps passed, including strict guarded-manifest validation, dependency audit, auth/security tests, CI database migrations, importer transaction tests, recipe time estimation, source-identity/content-sync tests, image audits, cookbook/index/editorial validation, lint, typecheck, Next.js production build and social-image smoke test.

The earlier #3481 failure was a negative-test fixture issue; it was corrected and later strict-manifest changes were independently covered by run #3485.

No open GitHub issues were returned for this repository at the time of this checkpoint.

## Production data and migration gates

- The 365-recipe production/source comparison is documented in [the detailed drift audit](production-source-to-database-drift-audit-2026-12-28.md).
- The comparison found 10 changed records with 28 field-level differences; the proposed narrow allowlist covers 24 fields across 9 production rows.
- Churros (production row 776 / source ID 2001) remains excluded because the production and source records are distinct dough-method variants. No automatic title, slug or method rewrite is safe.
- The proposed allowlist is not authorization. No production recipe rows have been synchronized in this checkpoint.
- The production cookbook importer remains opt-in and disabled by default. Do not set `ENABLE_PRODUCTION_COOKBOOK_IMPORT=true` as part of routine deployment.
- The latest recorded `npx prisma migrate status` result was `Database schema is up to date!` with 7 migrations found. Historical duplicate/orphaned ledger-name anomalies remain documented; do not manually edit `_prisma_migrations`.
- No production database migration or write was performed during this checkpoint.

## Deployment and asset safety

- No Vercel deployment was triggered.
- The final consolidated production deployment remains gated on the user's explicit authorization after local validation.
- No recipe data, generated image, image reference, migration, or production configuration was deleted or replaced.
- The repository cleanup review found no demonstrably obsolete and unreferenced file safe to delete; no files were removed.

## Current disposition

The latest guarded-sync code/test commit `42253ff15cc178925a3320be807a3ff15c55af6e` passed complete quality run [#3508](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52270128841). It includes the section-only parent Recipe.updatedAt refresh and isolated SQL-shape tests for ingredient-only, instruction-only, mixed scalar/section and scalar-only updates. All quality steps passed: dependency/security gates, importer transaction/timing tests, duplicate/canonical selection, source identity and sync-plan tests, guarded-sync manifest tests, image audits, lint, typecheck, JSON/image validation, all 365 index/ID/cuisine checks, editorial completeness, Prisma migration tests, Next.js build and social-image smoke test. Current main's latest commit is documentation-only `9c3ff9e4f916c3a5c458fdb93bfd91ef4e4d3be2`.

The earlier local production build applies to commit `0a1cd1554cb94a9289b21cd64c6371489e228192` only; current `main` has not yet been validated in the user's local checkout. Remaining release gates are: pull current `main` and repeat local validation; regenerate the full read-only production content-sync plan because nine Indian source records have changed since the earlier plan; resolve the Kadai Mushroom (ID 527) method divergence and Churros identity decision before preparing any manifest; separately approve any exact production content-sync operation; and obtain explicit authorization for the single consolidated Vercel deployment.

### Follow-up production status (2026-12-28)

- The production alias `rcms26.vercel.app` still points to READY deployment `dpl_EDowJjfv4tnc8UG2nvA8zJJ9qiH9` built from `a0998a93af6094f800e05f20ca92aa75adace699`, older than current validated main. No alias was moved and no deployment was triggered during this work.
- A fresh read-only subset comparison found 9 Indian production rows with 15 field-level source differences. The prior 10-row/28-field sync-plan snapshot is stale; see the incremental drift report for exact IDs and fields.
- No production recipe write, cookbook import, migration, image change or Vercel deployment occurred. The importer remains disabled by default.

## Latest full quality validation — workflow #3506 (2026-12-28)

The guarded recipe content-sync runner was refined so section-only updates to ingredient or instruction sections also refresh the parent Recipe `updatedAt` timestamp. The helper and focused tests cover ingredient-only, instruction-only, mixed scalar/section changes, and scalar-only changes. Commits: `b374bc8` (implementation) and `28af2aa` (tests).

- Workflow: [Project quality checks #3506](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52269653970)
- Run ID: `52269653970`
- Validated source commit: `28af2aa5c5fa866f8a53ea1fba5554ccf3b00506`
- Conclusion: `success`
- All 36 substantive steps passed, including strict manifest tests, migration lock retry, lint, typecheck, 365-recipe JSON/index/editorial audits, production build and social-image smoke test.

This supersedes #3485 as the latest complete CI result. The latest code has not yet been revalidated in the user's local checkout. No production content write, migration or Vercel deployment was performed.


## Follow-up validation and food-safety drift review (2026-12-28)

The follow-up GitHub quality workflow completed successfully after the guarded-sync SQL-level timestamp tests were added:

- Workflow: [Project quality checks #3508](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52270128841)
- Run ID: `52270128841`
- Validated commit: `42253ff15cc178925a3320be807a3ff15c55af6e`
- Conclusion: `success`
- All 36 substantive steps passed, including production-source identity and sync-plan tests, guarded manifest tests, image audit, lint, typecheck, 365-recipe JSON/index/editorial audits, migration lock retry, production build and social-image smoke test.

A further SELECT-only review of Plain Rice (source ID 518 / production row 676) confirmed the only current field difference in that row is `chefTips`. The source specifies rapid cooling in a shallow container, refrigeration within one hour at 4°C or below, use within 24 hours, and one thorough reheating. Production has less specific two-hour refrigeration wording. This is recorded in the drift audit as a food-safety editorial discrepancy; it has not been written to production.

This CI result does not complete the Recipe CMS project. Full editorial reconciliation and the current full 365-row sync-plan refresh remain outstanding; the user's local checkout still needs current-main validation; any exact production content sync remains separately gated; and the consolidated Vercel deployment has not been authorized or triggered. No production recipe write, import, migration, image deletion or deployment occurred.


## Admin source-identity quality check (2026-12-28)

The admin Recipe Quality page now includes GitHub source identity in its read-only quality checks. It flags recipes with a null githubId as “Missing GitHub source ID”, includes a source-ID filter/count, and displays the source ID beside each recipe. This helps identify database-only records before any source synchronization and complements the dedicated exact-ID audit; it does not modify recipe data.

- Code commit: dcdd13013280742fc32cb59c8660d7c43de1ca87
- Quality workflow: [#3509](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52271110644)
- Run ID: 52271110644
- Conclusion: success; all 36 substantive steps passed, including lint, typecheck, full cookbook/index/editorial audits, dependency audit, database integration tests, Next.js build and social-image smoke test.

A fresh read-only production aggregate query returned 365 recipes, 365 non-null GitHub source IDs, 365 distinct source IDs and zero unlinked recipes. The new admin issue should therefore show zero source-identity gaps against the currently inspected production database. No production rows were changed.

The audit-ledger filename reconciliation also corrected six stale/misspelled checklist slugs. A section-aware comparison against all 15 cuisine indexes now confirms 365 checked ledger entries, zero unchecked entries and zero filename mismatches. The two repeated basenames (potato-chili and tomato-sauce) are valid records in different cuisine folders. No recipe JSON, index or image changed during this ledger correction.

This does not close the remaining production release gates: current full source-to-production sync plan refresh, Kadai Mushroom and Churros identity decisions, local checkout validation, separately approved production content synchronization, and the final consolidated Vercel deployment.
