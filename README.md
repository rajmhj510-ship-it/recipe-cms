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

## Adding recipes through GitHub

Recipe content is version-controlled, so new recipes can be proposed without using the local admin form:

1. Create a branch from `main`.
2. Add one JSON file per recipe under `content/cookbook/data/<cuisine>/<recipe-slug>.json`.
3. Add local recipe photos under `public/cookbook/images/<cuisine>/` and reference them from JSON with a path such as `assets/images/nepali/buff-steamed-momo.jpg`.
   The template uses the existing Buff Steamed Mo:Mo photo as a valid example; replace that image path with a real photo of the recipe you are adding before opening the pull request.
4. Open a pull request targeting `main`. The **Validate recipes and image references** check parses cookbook JSON and verifies referenced local image files before merge.
5. After the content PR is merged, import new records into the application database with the documented importer below. The importer intentionally does not overwrite existing records.

A reusable JSON example is available at `docs/recipe-template.json`. When opening a recipe-content pull request, select the `recipe-content.md` template so reviewers can check the recipe text, image rights, and validation result.

Keep recipe JSON compatible with the existing cookbook format: provide a clear `title`, category, ingredient sections with `items`, and instruction sections with `steps`. Ingredient quantities must be written quantity-first (for example, `1 tbsp salt`); name-first forms such as `salt 1 tbsp` fail cookbook validation. The validator does not reject a contribution solely because recipe content is incomplete. It reports missing ingredients/instructions and other editorial gaps as warnings so a draft can still be reviewed. It can safely normalize missing category metadata from the cuisine folder, blank section titles, and blank/invalid list entries; it never invents ingredient quantities or cooking steps.

Before opening a pull request, run:

```bash
npm run cookbook:fix       # save safe, deterministic metadata/structure repairs
npm run cookbook:validate # review image safety and remaining content warnings
npm run test:cookbook-validator
```

Recipes that still lack usable ingredients or instructions remain flagged for editorial completion. They are not silently filled with invented content, and the importer holds them back from publication until the real recipe content is supplied. Every recipe must include a real local image under `public/cookbook/images/`; placeholder images and external image URLs are rejected. Optional fields include `time`, `difficulty`, and `chefTips`.

## Importing cookbook recipes

After setting `DATABASE_URL`, generating the Prisma client, and ensuring the `tsx` runner is available, run:

```bash
npx prisma generate
npx tsx scripts/import-recipes.ts
```

The importer is **read-only by default**: it checks the source files against the configured database and reports how many recipes and legacy image URLs it would change, without writing anything. Review this dry-run output first. To explicitly apply the import and image URL migrations, run:

```bash
npx tsx scripts/import-recipes.ts --apply
```

The importer reads only local JSON files from `content/cookbook/data/`. Category index arrays are skipped; individual recipe records are imported. Existing records are skipped rather than overwritten. Each new recipe, its category upsert, ingredient sections/items, and instruction sections/steps are committed in one transaction. A failed recipe is rolled back, counted separately, and causes a non-zero process exit. Imported image URLs are local paths under `/cookbook/images/`.

Always verify that `DATABASE_URL` points to the intended database before running either mode. Review the dry-run output before using `--apply`. Production builds run the guarded migration-and-import script after migrations succeed. The local `--apply` command is for manual synchronization only.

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

Admin login rate limits are stored in PostgreSQL so they are shared across application instances. The deployment migration creates the `RateLimitBucket` table. Ensure the production database is backed up and the migration has been reviewed before deploying it.

## Cookbook content integrity

Cookbook recipes are registered through `content/cookbook/data/index.json` and their cuisine indexes. Before changing recipe content or adding a recipe, keep the recipe file ID and category aligned with its index entry and use a unique ID across the full cookbook.

Run `npm run cookbook:validate` to validate recipe JSON and required content, and `npm run cookbook:audit-index` to verify that every recipe file is indexed exactly once with a matching ID and cuisine. Both checks are included in the GitHub Actions quality workflow.


Recipe yield data supports numeric servings (used for ingredient scaling) and text yield labels (for example, `Makes 8 rolls` or `12–15 chops`). The importer preserves explicit labels and does not infer yields from ingredient quantities.

## Access model

The public website is read-only for visitors. Public member sign-in, sign-up, account pages, password recovery, and member-auth API endpoints are disabled. Recipe favorites shown on the site are editorial selections managed by the administrator; visitors do not need an account.

The only login is the protected admin login at `/admin/login`. Set `ADMIN_PASSWORD` and a strong, randomly generated `ADMIN_SESSION_SECRET` in the hosting environment. Do not enable public member authentication or add member-auth secrets to production configuration. The public-subscription and member-auth removal checks run in GitHub Actions.


## GitHub cookbook publishing

Production deployments apply Prisma migrations and then run the cookbook importer against `content/cookbook/data`. New GitHub-managed recipes are created in the database automatically. For existing recipes, the importer only fills missing timing, serving, text-yield, and legacy image fields; it does not overwrite editor-maintained titles, descriptions, ingredients, or instructions.

Run `npm run cookbook:import:dry-run` to preview changes locally, or `npm run cookbook:import` to apply them against the configured database.
