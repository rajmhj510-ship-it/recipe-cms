# Local-first bulk production deployment plan

Date: 2026-12-29  
Repository: `rajmhj510-ship-it/recipe-cms`  
Local checkout: `~/Projects/recipe-cms`  
Vercel team: `recipe-cms`; linked project: `recipes`  
Production alias: `https://rcms26.vercel.app` (currently on older READY deployment `dpl_EDowJjfv4tnc8UG2nvA8zJJ9qiH9`, commit `a0998a93af6094f800e05f20ca92aa75adace699`)

> **Current-vs-historical note:** The 2026-12-29 source/CI checkpoint and full 365-record comparison near the top of this plan are current. Later sections preserve earlier 2026-12-28 snapshots, partial sync-plan results and deployment-quota history; treat those as historical context, not the current change counts or release state.

## Non-negotiable deployment rule

Do not create preview or production deployments from individual GitHub commits during the catalogue audit. Do not call Vercel deployment APIs as a substitute for local validation. The complete, tested source must first be pulled into the user's local checkout, validated there, and deployed once as a consolidated production build.

This supersedes earlier deployment notes that suggested retrying a Vercel deployment after the daily API quota reset. The earlier HTTP 402 is retained as historical context only.

## Source and CI checkpoint

- Latest application commit validated by CI: `580d0c36fadc54c9ab2240fc377aa6615472080c`; the release-readiness and local-first deployment notes are maintained on current `main`.
- Latest full GitHub quality workflow: [#3581](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52475559440), completed successfully on 2026-12-29 with all 40 job steps passing. This includes dependency audit, security tests, Prisma client and CI migrations, cookbook and image audits, lint, typecheck and the production build.
- The current public catalogue applies canonical recipe selection before homepage featured/latest/search display, category/search filtering, favorites, sitemap generation, duplicate detail-route redirects and related-recipe recommendations.
- The catalogue contains 365 recipe JSON records across 15 cuisine indexes. Cookbook validation, index/source-ID/cuisine reconciliation, editorial completeness, image audits, lint, typecheck and production build pass in GitHub Actions.
- Audit ledger reconciliation confirms 365 checked entries, zero unchecked entries and zero filename mismatches. Duplicate basenames are valid only when their cuisine paths differ; use stable source IDs for production identity.
- Local validation was completed by the user on 2026-12-29 from `~/Projects/recipe-cms` at exact `main` HEAD `f4406a1c316c303ea214d3c242e351d4b6443548`, synchronized with `origin/main`. `npm ci` reported zero vulnerabilities; Prisma Client generation, lint, typecheck, all cookbook/index/editorial/image audits, Prisma generated-file normalization, `git diff --check`, and `VERCEL_ENV=preview npm run build` passed. The Next.js build compiled, typechecked and generated 16 static pages. Final `git status -sb` was `## main...origin/main` with no changes. The local build skipped production database migrations.
- The production database currently has 365 recipes and 365 distinct, non-null GitHub source IDs, with zero unlinked records in the latest read-only aggregate check.
- A fresh full source-to-production comparison was completed read-only on 2026-12-29 across all 365 recipe JSONs and 365 exact-ID production matches: 271 recipes differ, 94 are unchanged, and 615 field-level differences were recorded. Field counts: 13 title, 130 description, 70 ingredients, 82 instructions, 8 serving suggestions, 22 chef tips, 142 numeric servings and 148 yield labels; category differences are zero. The full details are in the drift audit. No production write or approved manifest exists.
- Kadai Mushroom (source ID 527) has a material method divergence; Churros (source ID 2001) has distinct dough-method variants. Both remain held for editorial identity decisions, not automatic sync.
- The guarded manifest-driven sync runner exists and is tested, but no production manifest has been approved or applied. Production import remains disabled.
- See [the current release-readiness checkpoint](release-readiness-checkpoint-2026-12-28.md) and [the detailed source-to-database drift audit](production-source-to-database-drift-audit-2026-12-28.md) for the authoritative outstanding gates.

- After the local build and validation at `f4406a1`, the user pulled the two documentation-only commits and confirmed local `main` is clean and synchronized at `63661101a8e1808a36cfb183d8ee17fd59883600` (`git status -sb`: `## main...origin/main`). Application source is unchanged by those two commits; no new build was run after the documentation-only pull.

## Full read-only production content comparison

A fresh full comparison was completed on 2026-12-29 by reading all current source JSON files from GitHub `main` and querying the matching production rows through the connected Neon read-only interface. It reproduced the field mapping and normalization in `lib/cookbook-content-sync-plan.mjs`; the complete results are summarized in the drift audit. After the current `main` has been pulled into the local checkout, rerun the command below to reproduce the plan from local files and the intended production database connection. The script prefers `DATABASE_URL_UNPOOLED` and executes its query inside an explicit `BEGIN READ ONLY` transaction. Do not paste or print the connection string.

```bash
cd ~/Projects/recipe-cms
npm run cookbook:sync-plan -- --json > /tmp/recipe-cms-sync-plan-2026-12-29.json
```

The command only reads production recipe rows and local cookbook JSON; it does not apply changes. Review the summary and every changed record, including ingredient and instruction sections. Keep the generated JSON report local because it contains production recipe content. Confirm all identity counts (source records, database records, exact-ID matches, unmatched IDs, unlinked rows and slug conflicts) before interpreting field differences. If the report is truncated or the command fails, do not prepare a production manifest from a partial result.

The comparison tool deliberately excludes image paths, slugs, time fields, difficulty, featured/favorite flags and other operational metadata. It classifies serving/yield fields separately for editorial review. A difference in the report is a review candidate, not an instruction to overwrite production.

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

Only after all local checks pass, and only after the user explicitly approves this exact production deployment, from the linked project root, make one production deployment:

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


## Automatic Git deployment safeguard (2026-12-28)

The repository root `vercel.json` now sets `git.deploymentEnabled` to `false`, preventing pushes to any Git branch from automatically creating Vercel deployments. This preserves the agreed workflow: GitHub main and CI remain the source of truth, while the user performs one production deployment from the locally validated checkout using the Vercel CLI. The Vercel project's Ignored Build Step was reset to automatic because an ignored/canceled Git build still consumes deployment quota. The CLI deployment method is separate from automatic Git deployments; do not re-enable Git deployments or use the Vercel deployment API for intermediate commits.


## Production database content-sync gate (2026-12-28)

A new read-only source-to-production comparison found that the current production database has 365 recipes and all 365 current GitHub source IDs are linked exactly once; there are zero source-ID mismatches. The older 2026-12-21 428-row collision-chain report is historical and must not be treated as current.

The current source indexes differ from production in 13 titles, 130 descriptions, 4 combined-time labels, and 39 semantically different yield values (plus 112 representation-only yield differences). Twelve alternate image paths are byte-identical to their current source assets. The full details are in [Production source-to-database drift audit](production-source-to-database-drift-audit-2026-12-28.md).

**Important:** the single Vercel deployment in this plan is a code/assets release, not a recipe-data synchronization. Production cookbook import remains disabled by default. Before deciding whether recipe JSON corrections should be reflected in the live database, run the existing read-only full comparison locally with `npm run cookbook:sync-plan -- --json`, review ingredient/instruction and editorial-field differences, and prepare a separate guarded sync proposal. Do not run `cookbook:import`, enable `ENABLE_PRODUCTION_COOKBOOK_IMPORT`, or perform production data writes without explicit approval of that exact operation.


## Fresh production state check (2026-12-28)

The production Vercel alias was inspected again: `https://rcms26.vercel.app` resolves to a READY deployment whose Git source is `main` at commit `a0998a93af6094f800e05f20ca92aa75adace699`. This predates the validated code commit `0a1cd1554cb94a9289b21cd64c6371489e228192` and the subsequent documentation-only main commits. The alias has not been moved by this audit.

A fresh read-only Neon query against production branch `main` returned the ten candidate/held rows documented in the drift audit, with exact expected `githubId` identity matches. This confirms the prior allowlist target IDs and current yield representations remain present. It does not authorize a write.

The code-only release and production recipe-content update are separate operations. A future code deployment must keep cookbook import disabled. A future content update must be a dedicated, guarded transaction with exact before-state checks, an explicit field allowlist, Churros excluded, and after-state verification. No production write or deployment occurred during this checkpoint.


## Guarded recipe-content reconciliation tooling (2026-12-28)

A dedicated manifest-driven runner has been added at `scripts/apply-approved-recipe-content-sync.mjs`, separate from the general importer. It enforces an explicit manifest approval record, exact database/source IDs, exact before-state checks, a strict content-field allowlist, deterministic row locks, a single transaction, post-write verification and full rollback on any mismatch. Without `--apply`, it validates the manifest without connecting to the database; write mode also requires `RECIPE_CONTENT_SYNC_APPROVED=true`.

The validator tests are exposed as `npm run test:approved-recipe-content-sync` and are part of the quality workflow. The first GitHub quality run #3481 (ID `52259726728`) exposed a negative-test fixture error. The test fixture was corrected in commit `1e8fdbfe7e068c6998fa4784cdae8f52c4bc1177`; full quality run #3482 (ID `52260062255`) completed successfully with all 36 substantive steps passing.

No production manifest has been created or approved. No production database writes or deployments were performed. The runner is infrastructure for a future reviewed operation, not an instruction to apply the nine-record proposal.


## Latest guarded-sync runner validation (2026-12-28)

The runner now refreshes the parent Recipe `updatedAt` timestamp when an approved update changes only ingredient sections, only instruction sections, or both section types without scalar recipe fields. Focused tests also verify that mixed scalar/section changes and scalar-only changes are not misclassified as section-only updates. Implementation commit `b374bc8`; test commit `28af2aa`.

The latest full GitHub quality workflow is [#3506](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52269653970), run ID `52269653970`, validated commit `28af2aa5c5fa866f8a53ea1fba5554ccf3b00506`. All 36 substantive steps passed, including strict manifest tests, lint, typecheck, complete cookbook audits, production build and social-image smoke test.

This is CI validation only. The runner has not been executed against production; no manifest has been approved; no production rows, migrations, or deployment were changed. The user must still pull current main and repeat local validation before the final deployment gate.


## Post-audit refresh (2026-12-28)

- Current GitHub main source/test commit `28af2aa5c5fa866f8a53ea1fba5554ccf3b00506` passed quality workflow #3506 in full.
- Production alias `rcms26.vercel.app` remains on READY deployment `dpl_EDowJjfv4tnc8UG2nvA8zJJ9qiH9`, source commit `a0998a93af6094f800e05f20ca92aa75adace699`. No deployment or alias change was made.
- The previous 10-row/28-field production sync plan and nine-row Indian incremental comparison are historical subsets, superseded by the full 365-row comparison completed 2026-12-29. Kalakand and Mushroom Masala with Matar remain yield-unit/range review items; Kadai Mushroom (ID 527) remains held for a manual method-identity decision. Do not reuse any old allowlist or prepare an apply manifest from the summary counts.
- The section-only sync timestamp fix is included in main and covered by CI; it updates Recipe.updatedAt when only ingredient/instruction sections change.
- The final production data sync and Vercel deployment remain separate approval-gated operations. No production write or import was performed.


## Guarded sync timestamp verification (2026-12-28)

The section-only timestamp update was exposed for isolated tests and its SQL behavior is now covered for four update shapes: ingredient-section-only, instruction-section-only, mixed scalar-plus-section, and scalar-only. GitHub Actions run #3508 passed all steps on code/test commit `42253ff15cc178925a3320be807a3ff15c55af6e`. This validates the runner logic in CI; it does not approve or perform a production sync.


## Admin quality check for GitHub source identity (2026-12-28)

The admin Recipe Quality page now flags records without a GitHub source ID and displays each record's ID. This is a read-only warning; it does not create or alter source IDs. The code change passed full quality workflow [#3509](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52271110644), with all 36 substantive steps successful.

The audit ledger was reconciled to the current cuisine indexes: six stale/misspelled filenames were corrected, and a section-aware comparison now confirms 365 checked entries for 365 indexed recipes, zero unchecked entries and zero mismatches. A production SELECT aggregate separately confirms 365/365 recipes have distinct non-null GitHub source IDs. No production data or image was changed.
