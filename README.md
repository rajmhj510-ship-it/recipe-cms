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


## Recipe image uploads

The admin recipe editor supports direct image uploads through a **public Vercel Blob store**. Uploaded recipe images are publicly accessible to anyone with their Blob URL; do not upload private or sensitive files. Create a Blob store in the Vercel project and add its `BLOB_READ_WRITE_TOKEN` as an environment variable for Development, Preview, and Production. Keep the token private and never commit it. Local development also needs the token in the local `.env` file.

Uploads are restricted to JPG, PNG, and WebP files up to 8 MB. Only an authenticated admin can request an upload token. The recipe editor stores the resulting public Blob URL in the existing recipe image field; no database migration is required. Existing image URLs and local cookbook image paths remain supported.

Install the exact Blob client version recorded in `package.json` and regenerate the lockfile with `npm install` before using `npm ci`.
