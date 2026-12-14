import path from "node:path";
import { fileURLToPath } from "node:url";
import { auditCookbookImages } from "../lib/cookbook-image-audit.mjs";

const root = path.resolve(
  process.env.COOKBOOK_IMAGE_DIR ?? path.join(path.dirname(fileURLToPath(import.meta.url)), "../public/cookbook/images"),
);
const report = await auditCookbookImages(root);
const formatBytes = (bytes) => (bytes / 1024 / 1024).toFixed(2) + " MB";

console.log("Audited " + report.totalFiles + " cookbook image files (" + formatBytes(report.totalBytes) + " total).");
console.log("Unreadable/invalid files: " + report.errors.length);
console.log("Files with advisory warnings: " + report.warnings.length);
console.log("Exact duplicate-content groups: " + report.duplicateFiles.length);

for (const item of report.errors) {
  console.error("ERROR " + item.path + ": " + item.issues.join(", "));
}
for (const item of report.warnings) {
  console.warn(
    "WARN " + item.path + ": " + item.warnings.join(", ") +
    " (" + (item.width ?? "?") + "x" + (item.height ?? "?") + ", " + formatBytes(item.bytes) + ")",
  );
}
for (const group of report.duplicateFiles) {
  console.warn("DUPLICATE " + group.paths.join(" = "));
}

if (report.errors.length > 0) process.exitCode = 1;
else console.log("Cookbook image metadata audit passed. Warnings require human review; no files were changed.");
