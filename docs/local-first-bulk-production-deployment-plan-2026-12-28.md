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
- Latest full quality workflow: run #3476, [GitHub Actions run 52258818900](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/52258818900), completed successfully on code commit `0a1cd1554cb94a9289b21cd64c6371489e228192`.
- The user pulled that commit, reran `npm run build`, and confirmed `git status -sb` was clean and `git diff --check` had no output. The generated Prisma whitespace normalizer is therefore reproducible.
- Current `main` includes subsequent documentation-only commits, most recently `f2742a7607f65e7a8bce2a76947e304d7cce27be`; these clarify production importer behavior and record a fresh read-only verification of all ten candidate/held production recipe rows. No application code, recipe JSON, image assets, Prisma schema, or migrations changed after the validated code commit.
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

The validator tests are exposed as `npm run test:approved-recipe-content-sync` and are part of the quality workflow. The GitHub quality run triggered by workflow commit `67966b6e16aba03128c7588235f066ca88468a41` is run #3481 (ID `52259726728`); its result must be checked before considering this implementation validated.

No production manifest has been created or approved. No production database writes or deployments were performed. The runner is infrastructure for a future reviewed operation, not an instruction to apply the nine-record proposal.
