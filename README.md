# Recipe CMS

Recipe CMS is the main application for managing and publishing recipes. The cookbook's structured JSON and image library are maintained in this same repository so the application no longer depends on a separate recipe-content checkout or raw GitHub image URLs.

## Development

Requirements: Node.js 20+, npm, and a PostgreSQL database.

Create a local `.env` file in the project root and set `DATABASE_URL` to your PostgreSQL connection string. Do not commit the file.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

The production build runs Prisma migrations before building:

```bash
npm run build
```

Only run the build against a database whose migration target is configured intentionally.

## Member authentication

Member accounts use Neon Managed Auth (Better Auth). This is separate from the existing admin-password login; enabling member sign-in does not grant admin access.

Set these local environment variables:

- `NEON_AUTH_BASE_URL`: the Auth URL for the Neon development branch.
- `NEON_AUTH_COOKIE_SECRET`: a separate random secret of at least 32 characters. Generate it with `openssl rand -base64 32`.

The Neon development branch allows `http://localhost:3000`. Configure the matching Auth URL and cookie secret in your local `.env`. Do not copy development credentials into production. Production requires its own branch Auth URL, cookie secret, and trusted domain configuration before the feature is enabled there. Public sign-up is fail-closed on production by default; set `NEON_AUTH_SIGNUP_ENABLED=true` only after production email verification and custom SMTP are configured and tested.

Routes:

- `/auth/sign-up` — create a member account.
- `/auth/sign-in` — sign in to an existing member account.
- `/account` — authenticated member account page.
- `/api/auth/*` — Neon Managed Auth API proxy.

Email/password sign-up is enabled on the Neon Auth development branch. Email verification is currently disabled there for initial development testing. Configure production email verification and custom SMTP before opening public registration in production. The existing `/admin/login` flow remains separate and unchanged.

## Cookbook content

The consolidated source content lives here:

- `content/cookbook/data/` — recipe JSON and category indexes.
- `public/cookbook/images/` — recipe images served by the Next.js app at `/cookbook/images/...`.

The original `recipe-cookbook` repository is retained as an archival backup. The one-time GitHub Actions migration copies its `data/` and `assets/images/` directories into these locations. It does not delete or modify the source repository.

## Importing cookbook recipes

After setting `DATABASE_URL`, generating the Prisma client, and ensuring the `tsx` runner is available, run:

```bash
npx prisma generate
npx tsx scripts/import-recipes.ts
```

The importer reads only local JSON files from `content/cookbook/data/`. Category index arrays are skipped; individual recipe records are imported. Existing records are skipped rather than overwritten. Imported image URLs are local paths under `/cookbook/images/`.

Review the importer output and database contents before treating the import as complete. The importer is not automatically run during deployment.

## Deployment

Deploy the CMS application through the connected Vercel project. The cookbook images are public static assets in `public/`; recipe records remain in PostgreSQL. Configure production environment variables in Vercel. Do not commit `.env` files or database credentials.

## Source and preservation

The migration records its source repository and commit in `content/cookbook/README.md`. Keep the original cookbook repository until the consolidated site, images, and database import have been checked in production.

## Admin security configuration

Set `ADMIN_PASSWORD` and a strong, randomly generated `ADMIN_SESSION_SECRET` in the local environment and in the production hosting environment. Generate the session secret with:

```bash
openssl rand -base64 32
```

The session secret signs admin sessions and keys the one-way identifiers used by the shared PostgreSQL rate limiter. Keep it private and do not commit `.env` files.

Login and newsletter subscription rate limits are stored in PostgreSQL so they are shared across application instances. The deployment migration creates the `RateLimitBucket` table. Ensure the production database is backed up and the migration has been reviewed before deploying it.
