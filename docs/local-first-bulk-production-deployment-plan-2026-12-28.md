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


## Automatic Git deployment safeguard (2026-12-28)

The repository root `vercel.json` now sets `git.deploymentEnabled` to `false`, preventing pushes to any Git branch from automatically creating Vercel deployments. This preserves the agreed workflow: GitHub main and CI remain the source of truth, while the user performs one production deployment from the locally validated checkout using the Vercel CLI. The Vercel project's Ignored Build Step was reset to automatic because an ignored/canceled Git build still consumes deployment quota. The CLI deployment method is separate from automatic Git deployments; do not re-enable Git deployments or use the Vercel deployment API for intermediate commits.
