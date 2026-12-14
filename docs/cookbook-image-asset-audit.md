# Cookbook Image Asset Audit

The image asset audit is a read-only technical check over cuisine-folder recipe assets in public/cookbook/images. Root-level shared assets such as the logo and generic placeholder are intentionally excluded, matching the cookbook image manifest.

It reports:
- unreadable or unsupported image files and extension/format mismatches (blocking errors);
- dimensions and unusually narrow/wide aspect ratios;
- low-resolution images (short edge under 320 pixels);
- large image files (over 1.5 MB);
- byte-identical duplicate files using SHA-256.

Low resolution, unusual aspect ratio, large file size, and duplicate bytes are advisory warnings. They do not cause automatic deletion, conversion, replacement, or database updates.

The parser reads PNG, JPEG, WebP, AVIF, and GIF metadata without adding dependencies. A file with valid metadata is not necessarily attractive, correctly cropped, or a photograph of the intended dish. Human visual review is still required for subject accuracy, composition, lighting, color consistency, and suitability.

Run locally:

    npm run audit:cookbook-images
    npm run test:cookbook-image-audit

Override the image directory with COOKBOOK_IMAGE_DIR when testing another asset folder.
