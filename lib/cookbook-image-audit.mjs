import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const JPEG_SOF_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);

function uint24le(buffer, offset) {
  return buffer[offset] | (buffer[offset + 1] << 8) | (buffer[offset + 2] << 16);
}

function parseJpeg(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 4 <= buffer.length) {
    if (buffer[offset] !== 0xff) { offset++; continue; }
    while (buffer[offset] === 0xff) offset++;
    const marker = buffer[offset++];
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buffer.length) break;
    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) break;
    if (JPEG_SOF_MARKERS.has(marker) && segmentLength >= 7) {
      return {
        format: "jpeg",
        width: buffer.readUInt16BE(offset + 5),
        height: buffer.readUInt16BE(offset + 3),
      };
    }
    offset += segmentLength;
  }
  return null;
}

export function parseImageMetadata(buffer) {
  if (!Buffer.isBuffer(buffer)) throw new TypeError("Expected image data as a Buffer.");

  if (
    buffer.length >= 24 &&
    buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) &&
    buffer.toString("ascii", 12, 16) === "IHDR"
  ) {
    return { format: "png", width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }

  if (buffer.length >= 10 && ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6))) {
    return { format: "gif", width: buffer.readUInt16LE(6), height: buffer.readUInt16LE(8) };
  }

  if (
    buffer.length >= 30 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      return { format: "webp", width: uint24le(buffer, 24) + 1, height: uint24le(buffer, 27) + 1 };
    }
    if (chunk === "VP8L" && buffer[20] === 0x2f && buffer.length >= 25) {
      const width = 1 + (((buffer[22] & 0x3f) << 8) | buffer[21]);
      const height = 1 + (((buffer[24] & 0x0f) << 10) | (buffer[23] << 2) | ((buffer[22] & 0xc0) >> 6));
      return { format: "webp", width, height };
    }
    if (chunk === "VP8 " && buffer.length >= 30 && buffer[23] === 0x9d && buffer[24] === 0x01 && buffer[25] === 0x2a) {
      return {
        format: "webp",
        width: buffer.readUInt16LE(26) & 0x3fff,
        height: buffer.readUInt16LE(28) & 0x3fff,
      };
    }
  }

  // AVIF stores image spatial extents in an ISO-BMFF "ispe" box.
  if (buffer.length >= 16 && buffer.toString("ascii", 4, 8) === "ftyp") {
    for (let offset = 4; offset + 16 <= buffer.length; offset++) {
      if (buffer.toString("ascii", offset, offset + 4) === "ispe") {
        const width = buffer.readUInt32BE(offset + 8);
        const height = buffer.readUInt32BE(offset + 12);
        if (width > 0 && height > 0) return { format: "avif", width, height };
      }
    }
  }

  return parseJpeg(buffer);
}

async function walkImages(root, relative = "") {
  const entries = await readdir(path.join(root, relative), { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;
    const next = path.join(relative, entry.name);
    if (entry.isDirectory()) files.push(...await walkImages(root, next));
    else if (
      entry.isFile() &&
      next.includes(path.sep) &&
      IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
    ) files.push(next);
  }
  return files;
}

export async function auditCookbookImages(root, options = {}) {
  const minimumShortEdge = options.minimumShortEdge ?? 320;
  const maximumAspectRatio = options.maximumAspectRatio ?? 2.2;
  const maximumFileBytes = options.maximumFileBytes ?? 1_500_000;
  const files = await walkImages(root);
  const results = [];
  const hashes = new Map();

  for (const relativePath of files) {
    const absolutePath = path.join(root, relativePath);
    const [buffer, fileStats] = await Promise.all([readFile(absolutePath), stat(absolutePath)]);
    const metadata = parseImageMetadata(buffer);
    const extension = path.extname(relativePath).toLowerCase().slice(1);
    const normalizedExtension = extension === "jpg" ? "jpeg" : extension;
    const issues = [];
    const warnings = [];

    if (!metadata || metadata.width <= 0 || metadata.height <= 0) {
      issues.push("unreadable-or-unsupported-image");
    } else {
      if (metadata.format !== normalizedExtension) issues.push("extension-format-mismatch");
      const shortEdge = Math.min(metadata.width, metadata.height);
      const aspectRatio = Math.max(metadata.width, metadata.height) / shortEdge;
      if (shortEdge < minimumShortEdge) warnings.push("low-resolution");
      if (aspectRatio > maximumAspectRatio) warnings.push("unusual-aspect-ratio");
    }
    if (fileStats.size > maximumFileBytes) warnings.push("large-file");
    if (fileStats.size === 0) issues.push("empty-file");

    const hash = createHash("sha256").update(buffer).digest("hex");
    const sameHash = hashes.get(hash) || [];
    sameHash.push(relativePath);
    hashes.set(hash, sameHash);

    results.push({
      path: relativePath.split(path.sep).join("/"),
      bytes: fileStats.size,
      ...(metadata || {}),
      issues,
      warnings,
      sha256: hash,
    });
  }

  const duplicateFiles = Array.from(hashes.entries())
    .filter(([, paths]) => paths.length > 1)
    .map(([sha256, paths]) => ({ sha256, paths: paths.sort() }))
    .sort((a, b) => a.paths[0].localeCompare(b.paths[0]));

  return {
    totalFiles: results.length,
    totalBytes: results.reduce((sum, item) => sum + item.bytes, 0),
    errors: results.filter((item) => item.issues.length > 0),
    warnings: results.filter((item) => item.warnings.length > 0),
    duplicateFiles,
    results,
  };
}
