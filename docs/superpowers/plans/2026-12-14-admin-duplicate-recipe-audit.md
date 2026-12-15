# Admin Duplicate Recipe Audit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add read-only duplicate-title and shared-image-reference findings to the admin Recipe Quality page.

**Architecture:** A pure JavaScript helper groups the already-loaded recipe records; the admin page renders candidate groups and review links. A Node built-in assertion script covers normalization and grouping without adding dependencies.

**Tech Stack:** Next.js 16, TypeScript, JavaScript ES modules, Node.js built-in assert.

**Spec:** `docs/superpowers/specs/2026-12-14-admin-duplicate-recipe-audit-design.md`

## Global Constraints

- Keep all duplicate findings advisory and read-only.
- Do not modify production recipe content, IDs, slugs, image files, or schema.
- Compare image asset paths, not image pixels or URL reachability.
- Preserve the existing Recipe Quality filters and status counts.

## Review Focus

- Accented versus unaccented titles must group together.
- Whitespace-only title differences must group together.
- Local and remote cookbook image references must resolve to the same asset key.
- Missing image references must not form a shared-image group.
- Shared images between different recipe titles must be visible without falsely marking the titles as duplicates.

---

### Task 1: Duplicate audit helper and tests

**Files:**
- Create: `lib/recipe-duplicate-audit.js`
- Create: `scripts/test-recipe-duplicate-audit.mjs`
- Modify: `package.json`

**Interfaces:**
- Produces `auditRecipeDuplicates(recipes)`, returning `duplicateTitleGroups` and `sharedImageGroups`. Duplicate-title groups include a `sharedImage` boolean.

- [ ] **Step 1: Write the failing test** covering accent/whitespace title normalization, stable ID ordering, distinct-title image reuse, and shared-image grouping.
- [ ] **Step 2: Run the test to verify it fails** because the helper is not yet implemented:
  `node scripts/test-recipe-duplicate-audit.mjs`.
- [ ] **Step 3: Implement the pure helper** with deterministic group sorting and no database dependencies.
- [ ] **Step 4: Run the test to verify it passes**:
  `npm run test:recipe-duplicate-audit`.

### Task 2: Admin Recipe Quality presentation

**Files:**
- Modify: `app/admin/recipes/quality/page.tsx`

**Interfaces:**
- Consumes the helper result from Task 1.
- Renders possible duplicate titles and shared image references as separate read-only panels with edit links.

- [ ] **Step 1: Include image and imagePath in the existing recipe audit projection.**
- [ ] **Step 2: Render candidate groups with explicit advisory copy and direct review links.**
- [ ] **Step 3: Run `npm run lint` and `npx tsc --noEmit`.**
- [ ] **Step 4: Run `git diff --check` and verify no schema or production data files changed.**
