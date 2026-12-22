# Cookbook image provenance review

Review date: 2026-12-22

## Scope

Reviewed the repository records that describe the cookbook image migration, both repository trees, and the original image-directory commit history.

- Current repository: `rajmhj510-ship-it/recipe-cms`
- Archived source repository: `rajmhj510-ship-it/recipe-cookbook`
- Recorded source commit: `3cdae1c6eeae11703a86ac9f7f05329b7b097758`
- Current repository inventory (2026-12-22): 388 files under public/cookbook/images/, comprising 386 cuisine-folder recipe assets and 2 shared root-level files (logo.png and placeholder.png).

## Findings

The application README says every recipe image must be a real local image and that image rights should be checked in recipe-content pull requests. The current inventory contains 386 cuisine-folder recipe assets, but the historical image library was migrated from the archived cookbook repository without an accompanying source/creator/permission register.

Neither repository currently contains a root LICENSE, COPYING, or NOTICE file, and neither tree contains an image attribution, copyright, or image-source inventory. The archived source repository's image history includes bulk "Add files via upload" commits, but those commits do not identify the original creator, source URL, or license for each asset.

This does **not** establish that the images are unauthorized. It means that the repository does not currently contain enough evidence to establish that the rights to reproduce and publicly serve each image have been cleared.

## Decision

- Do not label the existing image library as rights-cleared.
- Do not delete or replace images solely because provenance is undocumented.
- Do not assume that a public GitHub repository or a successful image-file validation grants image rights.
- Before production approval, obtain evidence of ownership/permission or a suitable license for each retained image, or replace it with an original image or a properly licensed asset whose source and license are recorded.
- Add an image-rights record to future recipe-content contributions and gradually reconcile the 401 historical assets.

## Technical image warnings already reported by CI

The automated image audit found no unreadable/invalid assets and no byte-identical duplicate groups. It reported:
- `italian/pizza-dough.jpg`: 436 × 276, low-resolution advisory. Human visual spot-check shows pizza dough portions in a tray, a plausible subject for the recipe, but resolution remains limited.
- `nepali/bara.png`: 3.11 MB, large-file advisory.
- `nepali/yomari.png`: 2.49 MB, large-file advisory.

The two large Nepali files were not recompressed or replaced during this review. Their image content, visual quality, and rights remain unverified. These are advisory findings, not validation failures.

## Limits

This is a repository-level provenance gap assessment, not a legal opinion or a per-file ownership determination. No image files were modified.


## Manifest reconciliation (2026-12-22)

The committed image manifest was stale: it contained 381 paths, including two obsolete paths (/cookbook/images/chinese/thenthuk.jpg and /cookbook/images/thai/hokkien-mee.jpg) and omitted seven existing assets. The manifest is now reconciled to all 386 cuisine-folder image assets in the repository. Validation confirms 386 unique manifest paths, zero missing files, and zero unlisted cuisine-folder assets. The two shared root-level files (logo.png and placeholder.png) remain intentionally excluded. This fixes path inventory consistency only; it does not establish image ownership or licensing.
