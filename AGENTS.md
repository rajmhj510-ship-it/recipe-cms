<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Recipe CMS — project instructions

## Project priorities

- Treat this repository as the single Recipe CMS application; cookbook content, public recipe browsing, member accounts, and admin content management belong to this project.
- Preserve the product's existing visual language and user-facing behavior unless the task explicitly calls for a redesign.
- Prefer small, reviewable changes on focused feature branches. Explain meaningful trade-offs in the pull request.
- Recipe contributions should be GitHub-reviewable and reproducible. Do not make the admin UI the only way to add or update cookbook content.

## Before changing code

- Read the relevant installed Next.js documentation under `node_modules/next/dist/docs/` before using Next.js APIs or changing routing, caching, server/client boundaries, metadata, image handling, or configuration.
- Inspect the existing implementation and Prisma schema before introducing a new pattern, model, migration, or dependency.
- Follow the versions actually installed in `package.json` and the lockfile. Do not assume APIs from older Next.js, React, or Prisma versions.
- Keep server-only credentials and database access out of client components and browser bundles.

## Cookbook content and images

- Treat the existing cookbook JSON records and importer as the source contract. Inspect representative records and importer mapping before changing the format.
- Keep recipe data valid JSON, with meaningful titles, categories, ingredient sections/items, instruction sections/steps, and useful recipe imagery where those fields apply.
- Recipe image references must resolve to files inside `public/cookbook/images/`. Prefer repository-local image assets; do not introduce remote image URLs or paths that escape the image directory.
- Preserve attribution and licensing information when adding third-party images. Do not invent recipe facts, preparation times, nutrition values, origins, or image credits.
- Run `node scripts/validate-cookbook.mjs` after changing cookbook JSON or image references.
- Use `docs/recipe-template.json` and the README contribution guide when preparing new recipe records.
- Never silently replace a missing or unsuitable recipe image with an unrelated image. If a temporary placeholder is unavoidable, disclose it in the PR.

## Database, Prisma, and importer safety

- Treat production data as valuable and potentially irreplaceable. Never connect to, mutate, reset, seed, migrate, or import into production unless the user explicitly approves that exact operation.
- Never expose, print, commit, or copy secrets from environment files, deployment settings, logs, or connector results.
- Prefer isolated test databases and disposable fixtures for database integration tests.
- The cookbook importer must remain dry-run/read-only by default. A write requires the explicit `--apply` flag and a deliberately selected non-production database.
- Preserve importer idempotency, stable source identity, and transaction rollback behavior. Existing recipes must not be overwritten unless a separately reviewed feature explicitly requires it.
- Before any schema change, inspect the current Prisma schema and migration history; generate and review migrations rather than editing generated client output.
- Do not manually edit tracked generated Prisma client files. Use the repository's documented generation process and review generated diffs.

## Authentication and authorization

- Keep member authentication (Neon Auth) separate from the existing admin authentication and authorization flow.
- Never treat a signed-in member as an administrator. Enforce authorization on the server for every privileged operation.
- Keep auth secrets server-only. Do not add credentials to source control, client bundles, screenshots, PR descriptions, or logs.
- Do not enable public production sign-up, production email delivery, OAuth providers, or production auth settings without explicit user approval and a verified configuration.
- Handle unauthenticated sessions and missing auth configuration without breaking public recipe browsing.

## Quality checks

- For TypeScript/Next.js changes, run `npx tsc --noEmit`, `npm run lint`, and `git diff --check` when a local checkout is available.
- For cookbook data changes, also run `node scripts/validate-cookbook.mjs`.
- For importer changes, run its isolated Postgres integration workflow and confirm dry-run, rollback, successful import, repeat-import, and stable-identity cases.
- For auth changes, test unauthenticated behavior, sign-up/sign-in/sign-out, account access, and confirm admin login and authorization remain unchanged.
- Do not claim a check passed unless its result was observed. Report checks that could not be run.

## GitHub workflow and releases

- Make focused changes on descriptive feature branches and open draft pull requests against the intended base branch.
- Include purpose, implementation notes, tests, risks, and any manual verification required in each PR description.
- Review existing open PRs before starting overlapping work. Avoid duplicate implementations and conflicting migrations.
- Keep the user informed with concise summaries and actionable local pull/test commands.
- Do not merge PRs, deploy to production, change production environment variables, or perform destructive operations without explicit user approval.
- Never commit local environment files, credentials, database dumps, user data, or unrelated working-tree changes.
