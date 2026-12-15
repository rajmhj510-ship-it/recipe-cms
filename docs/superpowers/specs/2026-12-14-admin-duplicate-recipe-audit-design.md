# Admin Duplicate Recipe Audit Design

**Date:** 2026-12-14

## Intent

Extend the existing admin Recipe Quality report with read-only checks for duplicate recipe titles and shared image references. The goal is to make likely duplicate imports visible for human review without risking recipe content or public URLs.

## Goals

- Detect duplicate titles after Unicode accent and whitespace normalization.
- Detect recipes that resolve to the same cookbook image asset path, even when one reference is a remote GitHub URL and another is a local public path.
- Link every candidate directly to its admin edit page.
- Explain that matches are candidates, not automatic proof that records should be merged or deleted.

## Non-goals and safety constraints

- Do not merge, delete, or modify recipes.
- Do not change the production database, schema, recipe IDs, slugs, image files, or image references.
- Do not claim that an image URL loads or that an image is visually appropriate; this audit only compares stored references.
- Do not automatically treat shared images as errors; image reuse can be intentional.

## Approaches

1. **Read-only application-side audit (chosen):** Reuse the Recipe Quality page's existing all-recipe query, run small pure JavaScript grouping helpers, and render candidate groups with review links. This adds no database writes or schema work.
2. **Database aggregation:** Add SQL grouping to the page's Prisma access. This is less reusable and requires more query-specific logic for equivalent local and remote image paths.
3. **Automated cleanup:** Merge or delete records based on duplicate signals. Rejected because false positives could damage content and public URLs.

## Design

- Add a pure helper in `lib/recipe-duplicate-audit.js` returning duplicate-title groups and shared-image-reference groups.
- Normalize titles using Unicode NFKD, remove combining marks, lowercase, trim, and collapse whitespace.
- Normalize the image value rendered on public pages first, falling back to `imagePath` only when no display image is set. Extract URL paths and map `assets/images/` and `cookbook/images/` to the same relative asset key; preserve hostnames for unrelated external image URLs.
- Add a built-in Node assertion test script and an npm command.
- Extend `/admin/recipes/quality` with two read-only panels. Each record links to `/admin/recipes/edit/[id]`.
- Keep existing quality status counts and recipe editing behavior unchanged.

## Acceptance

- Exact and accent-equivalent titles group together; unrelated titles do not.
- Local and remote references to the same cookbook asset group together.
- Shared image references are reported separately from duplicate titles.
- No database or schema writes occur.
- Lint and TypeScript checks pass, and the new duplicate-audit test passes.
