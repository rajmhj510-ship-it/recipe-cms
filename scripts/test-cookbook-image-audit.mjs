import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { auditCookbookImages, parseImageMetadata } from "../lib/cookbook-image-audit.mjs";

function png(width, height) {
  const buffer = Buffer.alloc(24);
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(buffer, 0);
  buffer.writeUInt32BE(13, 8);
  buffer.write("IHDR", 12, "ascii");
  buffer.writeUInt32BE(width, 16);
  buffer.writeUInt32BE(height, 20);
  return buffer;
}

function webpVp8x(width, height) {
  const buffer = Buffer.alloc(30);
  buffer.write("RIFF", 0, "ascii");
  buffer.write("WEBP", 8, "ascii");
  buffer.write("VP8X", 12, "ascii");
  const write24 = (value, offset) => {
    buffer[offset] = (value - 1) & 0xff;
    buffer[offset + 1] = ((value - 1) >> 8) & 0xff;
    buffer[offset + 2] = ((value - 1) >> 16) & 0xff;
  };
  write24(width, 24);
  write24(height, 27);
  return buffer;
}

assert.deepEqual(parseImageMetadata(png(1200, 800)), { format: "png", width: 1200, height: 800 });
assert.deepEqual(parseImageMetadata(webpVp8x(640, 480)), { format: "webp", width: 640, height: 480 });
assert.equal(parseImageMetadata(Buffer.from("not an image")), null);

const root = await mkdtemp(path.join(os.tmpdir(), "recipe-image-audit-"));
try {
  await mkdir(path.join(root, "indian"), { recursive: true });
  await writeFile(path.join(root, "placeholder.png"), png(100, 100));
  await writeFile(path.join(root, "indian", "good.png"), png(1200, 800));
  await writeFile(path.join(root, "indian", "same.png"), png(1200, 800));
  await writeFile(path.join(root, "indian", "small.png"), png(160, 120));
  await writeFile(path.join(root, "indian", "wrong-extension.webp"), png(640, 480));
  const report = await auditCookbookImages(root);

  assert.equal(report.totalFiles, 4);
  assert.equal(report.errors.length, 1);
  assert.equal(report.errors[0].path, "indian/wrong-extension.webp");
  assert.ok(report.warnings.some((item) => item.path === "indian/small.png" && item.warnings.includes("low-resolution")));
  assert.equal(report.duplicateFiles.length, 1);
  assert.ok(report.duplicateFiles.some((group) => group.paths.join(",") === "indian/good.png,indian/same.png"));
} finally {
  await rm(root, { recursive: true, force: true });
}

console.log("Cookbook image audit tests passed.");
