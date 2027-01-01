# Admin-to-GitHub recipe synchronization

Status: implemented on the feature branch; the outbox schema migration is applied and verified in production. The feature branch is not merged or deployed, and recipe publishing remains disabled.

## Goal

Keep admin-managed Neon recipes and the version-controlled cookbook JSON aligned without allowing an admin save to write directly to `main`. Neon remains the transactional runtime store. GitHub remains the reviewed, version-controlled cookbook source.

## Current behaviour confirmed on main

- `Recipe.githubId` is nullable and unique; it is the source identity and must be used to match existing cookbook records.
- The admin create action inserts a recipe and its ingredient/instruction sections in one Prisma transaction, but does not assign `githubId`.
- The edit action updates the database recipe and sections; it does not publish JSON.
- The source catalogue uses one recipe JSON file per recipe, cuisine index files such as `content/cookbook/data/indian.json`, and `content/cookbook/data/index.json` as the cuisine registry.
- Existing scripts implement guarded source-to-database synchronization. They do not implement admin-to-source publishing.
- Admin-only records with a null `githubId` must not be matched to a source file by title or slug automatically.

## Explicit publishing enablement

The publisher is disabled unless `RECIPE_GITHUB_SYNC_ENABLED=true` is explicitly configured. Missing, empty, or any other value keeps automatic worker triggers off and makes the worker return HTTP 503 before claiming an outbox event. Admin create/edit actions can still persist durable pending outbox snapshots while publishing is disabled; those events remain queued for a later deliberate enablement. The webhook can still verify an already-open PR, but it will not trigger another worker pass while the gate is off. Configure this variable only after branch protection, isolated end-to-end testing, and server-side credentials are ready.

## Runtime database connection configuration

The Prisma runtime resolver selects the first non-empty connection variable in this order: `DATABASE_URL`, `POSTGRES_PRISMA_URL`, then `POSTGRES_URL`. This supports local development through the conventional `DATABASE_URL` and Vercel environments that expose Neon-managed `POSTGRES_*` variables. The selected URL retains the repository's strict TLS normalization.

Prisma CLI migrations use a separate configuration: `DATABASE_URL_UNPOOLED` is preferred for migration/session-level work, with `DATABASE_URL` as the fallback. Keep runtime and migration credentials scoped to the intended environment. Before a preview or production release, verify that the corresponding Neon connection variables exist in that Vercel environment; never point a preview deployment at the production database. The resolver does not create or modify environment variables.

## Required data model

The feature branch adds the outbox model and source-ID sequence in a new Prisma migration. The migration also adds `Recipe.githubSourceCreated`, defaulting false and backfilled true for existing rows with a non-null `githubId`. This distinguishes an allocated ID from a source record that has actually been merged and verified. Current fields include:

- `id`: Prisma-generated CUID primary key.
- `recipeId`: nullable scalar reference, retained for audit history.
- `operation`: `UPSERT` or `DELETE`.
- `status`: `PENDING`, `PROCESSING`, `PR_OPEN`, `MERGED`, `FAILED`, `CONFLICT`, or `CANCELLED`.
- `payload`: immutable JSON snapshot sufficient to render the cookbook recipe at the time of save.
- `branchName`, `pullRequestUrl`, `pullRequestNumber`, `publishedCommitSha`.
- `attempts`, `availableAt`, lease fields, `lastError`, `createdAt`, and `updatedAt`.

Create/update the recipe and its outbox event in the same Prisma transaction. The publisher must use the immutable event payload, not re-read mutable recipe state midway through a publish. Coalesce only events that have not started processing; preserve an auditable history of published events.

## Source identity and allocation

- Existing records: only update the source file identified by the exact non-null `githubId`. Verify that the JSON file ID and the cuisine index entry both agree before preparing a change.
- Existing records with null `githubId`: mark `CONFLICT` / manual reconciliation required. Never infer identity from title or slug. New admin-created recipes carry an explicit `isNew` origin marker in their immutable outbox snapshot; later edits preserve that marker while the initial publish is pending. A legacy database-only recipe without that origin marker is never assigned a GitHub ID merely because it was edited.
- New records: allocate a globally unique source ID using a database-backed allocator protected by a transaction/unique constraint. Seed the allocator only after a read-only scan of all source recipe IDs. Do not assume the Prisma database ID or a hard-coded cuisine range is a valid source ID.
- Reject duplicate IDs and ambiguous source paths before creating a PR.

## Source ID allocator

`RecipeGitHubIdSequence` is a singleton database row (`id = 1`). Its `nextValue` is seeded to 3007 from a read-only scan of all 15 cuisine index files: 365 unique positive IDs, with a maximum of 3006 and no duplicate index IDs. Allocation is an atomic database increment inside the worker transaction; the allocated ID is `updated.nextValue - 1`. The primary key and the existing unique constraint on `Recipe.githubId` are the final collision guards. The allocator fails closed if the seed row is absent or the returned value is invalid. Before creating a PR, the publisher scans the complete `main` Git tree and verifies that every cuisine-index recipe reference points to exactly one existing recipe JSON file, every recipe JSON file is indexed, and all indexed IDs and paths are globally unique. An orphaned/unindexed JSON file or duplicate ID/path blocks publishing; only after this integrity check may the publisher confirm that the allocated ID is unused.

## Serialization and index updates

The publisher must serialize the full source recipe structure: metadata, ingredient sections/items, instruction sections/steps, chef tips, serving suggestions, and the supported yield/time fields. Prisma relation records are converted from their nested `{ text }` item/step shape into the string arrays expected by the cookbook JSON schema. New and edited admin records must include a description, time summary, difficulty, and a local `/cookbook/images/` image. It must preserve the established source JSON field names and quantity-first ingredient text.

For a create:
1. Resolve the category to exactly one registered cuisine in `content/cookbook/data/index.json`.
2. Generate a safe lowercase slug and source path under `content/cookbook/data/<cuisine>/`.
3. Validate image references against the local cookbook image library. Remote URLs must not be emitted as cookbook image paths.
4. Add the complete summary record to the matching cuisine index.

For an edit:
1. Verify the current source JSON and cuisine index entry using the stored source ID.
2. Update the recipe file and index metadata in the same Git commit.
3. If the cuisine changes, remove the old index entry and add the new entry; move/rename the recipe file only after verifying the destination is unoccupied.
4. If the slug changes, update the file path and index reference atomically.

The master cuisine index changes only when a category is formally added or removed. A recipe create/edit must not alter it unnecessarily.

**Deletion is not implemented in this release.** The admin delete action is blocked for any recipe with a GitHub source identity or any sync history, preventing a database delete from racing with an in-flight publisher or leaving the source catalogue inconsistent. Do not create `DELETE` outbox events or manually delete source files as part of this workflow. A future deletion feature must use an explicit confirmation and a reviewable PR, with a tombstone/reconciliation design; that workflow is not available today.

## GitHub publishing and conflict protection

- Use a server-only GitHub App installation token (preferred) or a narrowly scoped fine-grained token. Never expose credentials to browser code, logs, recipe payloads, or error messages.
- Grant only repository Contents read/write and Pull Requests read/write permissions for this repository.
- Create a dedicated branch from the current `main` for a publishing batch. Do not push to `main`.
- Read each target file and retain its blob SHA. Before updating, ensure the base branch has not changed the target since it was read. A mismatch is a `CONFLICT`, not an overwrite opportunity.
- Update recipe JSON and all affected cuisine index files in one commit/tree so the PR is atomic.
- Open a draft PR with event IDs, recipe IDs, validation summary, and a concise change description. Do not auto-merge.
- If main advances in unrelated files, refresh the branch; if a target file changed, re-plan from the new source and require a fresh conflict check.
- Retry transient network/rate-limit failures with bounded exponential backoff. Never retry validation errors or identity conflicts blindly.

## Validation gates

Before a PR is merged:
- The serializer rejects incomplete recipe metadata, unsafe image paths, missing ingredient/instruction content, and invalid source IDs.
- The publisher verifies unique source identity in cuisine indexes, existing recipe JSON ID agreement, registered cuisine, local image existence, safe destination paths, and occupied paths.
- The generated recipe JSON and affected cuisine indexes are written atomically in one Git commit. The PR quality workflow then runs the repository cookbook validator and index audit against the proposed branch; a failed check must be resolved before merge.
- The merge webhook verifies the GitHub HMAC signature, configured base/head repository, dedicated `recipe-sync/` branch name, exact stored branch and PR number, and `main` base before re-fetching merged recipe JSON and cuisine-index metadata. It scans the complete merged Git tree at one pinned `main` commit, rejecting truncated scans, orphaned/unindexed recipe JSON, invalid nested paths, missing references, and duplicate IDs or paths before comparing the target recipe to the immutable event snapshot. It then atomically marks the event `MERGED` and the recipe source as created. Duplicate webhook deliveries cannot overwrite a completed event.

## Publisher implementation

The worker is exposed as a Node.js POST route at `/api/admin/recipe-github-sync`, protected by the admin session or a bearer secret. A GitHub `pull_request` webhook, verified with `RECIPE_GITHUB_SYNC_WEBHOOK_SECRET`, moves an event to `MERGED` only after the merged source JSON and cuisine-index metadata are fetched from `main` and verified against the immutable event snapshot. Later events for a recipe wait while an earlier PR remains open. It claims one outbox row using `FOR UPDATE SKIP LOCKED`, allocates a source ID and persists it with the event snapshot in the same transaction, then calls the GitHub publisher. Worker leases expire after 15 minutes; an expired `PROCESSING` event can be reclaimed even after the normal five-attempt retry limit, so a worker crash cannot strand an event permanently. Outbox `createdAt` uses PostgreSQL `clock_timestamp()` at row insertion with microsecond precision rather than transaction-start `now()`, so concurrent edits serialized by the recipe row lock retain their actual event creation order. Earlier unresolved events continue to block later events for the same recipe. Configure `RECIPE_GITHUB_SYNC_TOKEN` as a server-only secret and explicitly set `RECIPE_GITHUB_SYNC_REPOSITORY` to the intended repository. The worker and webhook fail closed when the repository is unset; they never default to the production cookbook repository. `RECIPE_GITHUB_SYNC_SECRET` is required for the webhook to trigger later queued events and for bearer-authenticated scheduled calls; admin-session-triggered saves also work without it. Configure `RECIPE_GITHUB_SYNC_WEBHOOK_SECRET` on both GitHub and the deployment for the `pull_request` webhook. No production secrets or webhook are configured by this branch.

Admin create/edit actions automatically trigger the worker after the database save response; the admin recipe list also includes a manual Process next GitHub sync control for retries and queued follow-up events. After a PR is merged and verified, the webhook can trigger the next queued event. The server-side publisher reads the current `main` tree, validates source identity and the local image, writes the recipe JSON and affected cuisine indexes in one Git commit, creates an isolated branch, and opens a draft PR. It refuses duplicate/missing IDs, unknown cuisines, unsafe slugs or paths, missing image files, occupied destinations, and pre-existing orphan publishing branches. It never commits directly to `main` and never auto-merges.

## Admin experience

The recipe management page shows the latest event status and its PR link/error:

- `PENDING`: queued.
- `PROCESSING`: currently being published.
- `PR_OPEN`: draft PR awaiting review; use the PR link.
- `MERGED`: merged source was verified.
- `FAILED`: a retryable publisher error; the worker applies a delay before another attempt.
- `CONFLICT`: requires human review; it is not eligible for automatic retry.

**Orphan publishing branch recovery:** GitHub branch creation and pull-request creation are separate API operations. If the branch is created but the pull-request request fails (or its response is lost), a retry finds the deterministic `recipe-sync/<event-id>` branch but no matching open PR and deliberately moves the event to `CONFLICT`; it does not overwrite or force-push that branch. An administrator must inspect the event snapshot and branch commit in GitHub before deciding whether to discard the orphan branch or reconcile it. Do not simply open a PR manually: the database event has no recorded PR number yet, so the merge webhook cannot correlate that PR. Reconciliation must atomically record the verified branch/PR identity and restore the event to `PR_OPEN`, or safely remove the verified orphan branch and reset the event for a controlled retry. This recovery is a manual operational procedure, not an admin UI action in the current release.
- `CANCELLED`: superseded by a newer save.

The **Process next GitHub sync** control attempts one eligible event. It does not bypass `availableAt`, the five-attempt limit, or conflict checks. A failed event may therefore not be claimable immediately after an error; retry after its backoff has elapsed. The control is not a force-retry mechanism for `CONFLICT` events.

A save succeeds when the database transaction succeeds; GitHub publishing remains a separate asynchronous status. Do not label a record synced merely because a PR was opened.

## Event recovery and webhook delivery

Publisher failures use exponential backoff beginning at one minute and capped at one hour. The normal retry budget is five attempts; after that, the event becomes `CONFLICT`. A stale `PROCESSING` lease older than 15 minutes can be reclaimed, including after the normal attempt limit, so a crashed worker does not permanently hold a lease.

The worker automatically schedules another pass after each successfully opened PR or released event, so unrelated recipes in the durable outbox continue to drain without requiring one manual click per recipe. An open PR or failed/conflicted event blocks only later events for that same recipe. The current implementation does not run a dedicated recurring cron for delayed retries. A retry becomes eligible when `availableAt` is reached and is processed when the worker is triggered again (for example, with the admin control or a subsequent save/webhook continuation). If the admin control reports no eligible event while a failed event is still in backoff, wait until the backoff has elapsed and trigger it again.

For merged PRs, transient GitHub/API/database failures during source verification leave the event as `PR_OPEN`, record the error, schedule continuation, and return HTTP 503 so GitHub can redeliver the webhook. A deterministic source mismatch becomes `CONFLICT`. A PR closed without merging also becomes `CONFLICT`. These conflict states require inspection and must not be reset blindly. An unresolved `CONFLICT` event also blocks later sync events for the same recipe, just like an older `PR_OPEN` event. This prevents a newer admin save from bypassing an earlier change that still needs human reconciliation. The current admin UI reports the conflict but does not provide a resolution action; an authorized operator must reconcile the source/PR state and event history before unblocking that recipe.

## Worker and operational model

Use a protected server-side worker/route or scheduled job to claim outbox rows with a lease/lock, process one batch, and persist status transitions. The worker must be idempotent: processing the same event twice must not create duplicate files, duplicate index entries, or duplicate PRs. Store the branch and PR identifiers before marking the event as awaiting review.

The current worker processes one event per draft PR and serializes later events for the same recipe behind an earlier open PR. Batching multiple recipes into one PR is a future optimization, not part of this implementation.

## Rollout and safety

1. Implement schema migration, outbox repository, serializer, validator, and worker on a feature branch.
2. Add unit/integration tests with a temporary local PostgreSQL database and mocked GitHub API.
3. Test end-to-end against a disposable GitHub branch and a non-production database.
4. Confirm GitHub credentials are configured as server-only secrets.
5. Deploy only after review; keep the feature disabled by default until a production canary is explicitly enabled.
6. Do not backfill existing null-`githubId` rows automatically. Reconcile them through a separate, reviewed process.

The outbox schema migration has been applied and verified in the production database. It added the sync tables, enums, allocator sequence, and source-created flag, and backfilled that flag for the 365 existing source-linked recipes. It did not import or overwrite recipe content, publish changes to GitHub `main`, deploy the application, or enable the sync feature.

## Disposable end-to-end verification

The GitHub Actions suite runs the migration against an ephemeral PostgreSQL service and exercises the serializer, ID allocator, publisher, path/index updates, conflict handling, and merged-source verification with a mocked GitHub API. A live end-to-end test must use a separate Neon branch and a disposable GitHub repository; do not point a preview deployment at production Neon or at the production cookbook repository.

1. Create a disposable Neon branch from the current schema and configure the preview deployment's `DATABASE_URL` to that branch. Apply migrations only to this disposable database with `npx prisma migrate deploy`.
2. Create a disposable GitHub repository with a `main` branch containing a minimal valid cookbook layout: `content/cookbook/data/index.json`, at least one cuisine index (for example `content/cookbook/data/indian.json`), and one local image under `public/cookbook/images/indian/`. Keep this repository separate from `rajmhj510-ship-it/recipe-cms`.
3. Configure only the preview deployment with `RECIPE_GITHUB_SYNC_REPOSITORY=<owner>/<disposable-repository>`, `RECIPE_GITHUB_SYNC_TOKEN`, `RECIPE_GITHUB_SYNC_SECRET`, and `RECIPE_GITHUB_SYNC_WEBHOOK_SECRET`. Use a fine-grained token scoped to the disposable repository with Contents read/write and Pull requests read/write. Never place these values in client-side variables.
4. Add a GitHub webhook on the disposable repository targeting `https://<preview-host>/api/webhooks/github-recipe-sync`, with JSON content type, the `pull_request` event, and the same webhook secret as the preview environment.
5. Create a test recipe through the preview admin UI using the local image copied into the disposable repository. Confirm that the save succeeds, the event receives a source ID, and the worker opens a draft PR against the disposable repository's `main`. Inspect that the PR contains only the expected recipe JSON and cuisine index changes.
6. Run the disposable repository's cookbook validation and index audit. Merge the PR only in the disposable repository. Confirm that the webhook verifies the merged JSON/index and changes the event to `MERGED`, setting the preview recipe's `githubSourceCreated` flag.
7. Edit the same test recipe in preview and confirm that the next draft PR updates the same source ID rather than creating a duplicate. Finally, discard the Neon branch and disposable GitHub repository.

Do not merge a test PR into the production repository's `main`, and do not use production database credentials for this test. A live end-to-end result remains unverified until this procedure is run with the isolated resources and secrets configured.

## GitHub main-branch protection gate

Before enabling this integration against the production cookbook repository, protect `main` in GitHub. The latest read-only verification on 2027-01-01 confirmed that the `main` branch API reports `protected: false`, required status-check enforcement is `off`, and the repository rulesets collection is empty. Therefore `main` currently has no enforced PR/review/CI protection. This is a confirmed release blocker, not an unverified state. No repository settings were changed during the audit.

Recommended minimum rules for `main`:

- Require changes to be submitted through a pull request; do not allow direct pushes.
- Require at least one approving review from someone other than the author. Dismiss stale approvals when new commits are pushed.
- Require the `Lint, typecheck, build, Prisma client, and image manifest` status check to pass before merging. Confirm the exact check name shown by a recent successful run when configuring the rule.
- Require conversation resolution before merging.
- Block force pushes and branch deletion.
- Apply the rules to administrators as well, or explicitly document any bypass exception.

Do not enable the production publisher until these rules are active and verified. The publisher deliberately opens draft PRs and never merges them; reviewers must inspect the recipe JSON and cuisine-index diff and wait for the required checks before merging. Branch protection is a repository setting and must be enabled separately by an authorized repository administrator.


### Pull-request quality-check trigger verification — 2027-01-01

The quality workflow's `pull_request` trigger no longer ignores Markdown-only changes. Push-trigger path filtering remains in place, so documentation-only branch pushes do not start unnecessary CI runs, while documentation-only PRs targeting `main` receive the required quality job. GitHub Actions run [#53114285061](https://github.com/rajmhj510-ship-it/recipe-cms/actions/runs/53114285061) completed successfully on commit `7d41d0834d1a433d318cf876d506ee9fae5dbe01`. All 48 workflow steps passed, including dependency audit, security and sync tests, cookbook audits, lint, typecheck, Next.js build, and social-image smoke test. This verifies the workflow change and feature-branch code at that commit; it does not establish branch protection, run an isolated end-to-end publisher test, or authorize merge/deployment.
