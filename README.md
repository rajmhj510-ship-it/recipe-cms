# Recipe CMS

A recipe publishing and management application built with Next.js, React, TypeScript, Prisma, and PostgreSQL.

The application includes a public recipe experience and an admin area for managing recipes, categories, and newsletter subscribers.

## Features

- Browse, search, and view recipes.
- Explore recipes by category.
- Scale ingredient quantities and follow grouped ingredients and instructions.
- Save and view favorites.
- Subscribe to the newsletter.
- Manage recipes, categories, and subscribers through the admin area.
- Generate site metadata and a sitemap for search engines.

## Requirements

- Node.js (use a current supported LTS release).
- npm.
- PostgreSQL database.
- Git.

## Getting started

1. Clone the repository and enter the project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local environment file:

   ```bash
   cp .env.example .env
   ```

4. Set the required values in `.env`. Never commit real credentials or secrets.
5. Generate the Prisma client:

   ```bash
   npx prisma generate
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

Open http://localhost:3000.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by Prisma. |
| `ADMIN_PASSWORD` | Yes for admin login | Password used by the admin login endpoint. |
| `ADMIN_SESSION_SECRET` | Yes for admin login and rate limiting | Secret used to sign admin session cookies and HMAC-hash rate-limit identifiers. Use a long, random value. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical public site URL used for metadata and sitemap generation. |

Generate a session secret locally, for example:

```bash
openssl rand -base64 32
```

Do not use the example placeholder values in a deployed environment. Keep `.env` out of version control.

## Database and Prisma

The Prisma schema is in `prisma/schema.prisma`, and migration files are in `prisma/migrations`.

For a local development database, review pending migrations and apply them with:

```bash
npx prisma migrate dev
```

The production build command is configured as:

```bash
prisma migrate deploy && next build
```

**Important:** `npm run build` applies pending migrations to the database referenced by `DATABASE_URL` before building the application. Confirm that the environment points to the intended database before running it. Do not point a local build at a production database unless that is an intentional deployment operation.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Run the TypeScript compiler without emitting files. |
| `npm run build` | Apply Prisma migrations, then create a production build. |
| `npm run start` | Start the production server (after a successful build). |

## Recipe data import

The repository includes `scripts/import-recipes.ts` for importing JSON recipe data from the companion `recipe-cookbook` repository. The script currently expects the source JSON files under:

```text
/tmp/recipe-cookbook/data
```

It also resolves relative recipe image paths against the companion repository's raw GitHub content URL. Review the script and verify the source data and target `DATABASE_URL` before running an import. The importer writes to the database; do not run it against production without a deliberate backup and import plan.

## Project structure

- `app/` — Next.js routes, pages, API routes, and UI components.
- `lib/` — shared application utilities, Prisma access, and admin authentication helpers.
- `prisma/` — database schema and migrations.
- `scripts/` — maintenance and data-import scripts.
- `public/` — static assets.
- `generated/prisma/` — generated Prisma client output.

## Deployment

The application can be deployed to a Node.js hosting platform such as Vercel. Configure the environment variables in the hosting provider, ensure the PostgreSQL database is reachable, and review migration behavior before deploying. The configured build script runs `prisma migrate deploy` before `next build`.

## Security notes

- Use unique, strong values for `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`.
- Store production secrets in your hosting provider's environment-variable manager.
- Never commit `.env`, database credentials, or session secrets.
- Back up the database before production schema changes or data imports.
- Login and subscription rate limits use PostgreSQL-backed atomic counters shared across application instances. Client addresses are HMAC-hashed; raw IP addresses are not stored. If the database or rate-limit secret is unavailable, these endpoints fail closed with a temporary-unavailable response.

## License

No license has been specified in this repository yet.
