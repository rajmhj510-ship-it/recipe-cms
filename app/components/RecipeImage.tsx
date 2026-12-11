"use client";

import Image from "next/image";
import { useState } from "react";

type RecipeImageProps = {
  src: string | null | undefined;
  alt: string;
  width: number;
  height: number;
  className?: string;
};

const PLACEHOLDER_IMAGE = "/recipe-placeholder.svg";
const LEGACY_COOKBOOK_IMAGE_BASE =
  "https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/";

function resolveRecipeImage(src: string | null | undefined): string | null {
  const value = src?.trim();
  if (!value) return null;

  if (value.startsWith("/cookbook/images/")) return value;

  const legacyRemotePrefix = LEGACY_COOKBOOK_IMAGE_BASE;
  if (value.startsWith(legacyRemotePrefix)) {
    return resolveRecipeImage(value.slice(legacyRemotePrefix.length));
  }

  const normalized = value.replace(/\\/g, "/").replace(/^\/+/, "");
  const relativePath = normalized.startsWith("assets/images/")
    ? normalized.slice("assets/images/".length)
    : normalized.startsWith("cookbook/images/")
      ? normalized.slice("cookbook/images/".length)
      : normalized;

  // Keep unrelated external image URLs intact.
  if (/^https?:\/\//i.test(value)) return value;

  return (
    "/cookbook/images/" +
    relativePath.split("/").map(encodeURIComponent).join("/")
  );
}

export default function RecipeImage({
  src,
  alt,
  width,
  height,
  className,
}: RecipeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = resolveRecipeImage(src);
  const webpFallbackSrc =
    imageSrc?.startsWith("/cookbook/images/") &&
    /\\.(?:jpe?g)(?:[?#].*)?$/i.test(imageSrc)
      ? imageSrc.replace(/\\.(?:jpe?g)(?=([?#].*)?$)/i, ".webp")
      : null;
  const resolvedSrc =
    !imageSrc
      ? PLACEHOLDER_IMAGE
      : failedSrc === imageSrc
        ? webpFallbackSrc && failedSrc !== webpFallbackSrc
          ? webpFallbackSrc
          : PLACEHOLDER_IMAGE
        : failedSrc === webpFallbackSrc
          ? PLACEHOLDER_IMAGE
          : imageSrc;

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      unoptimized={!resolvedSrc.startsWith("/") || resolvedSrc === PLACEHOLDER_IMAGE}
      onError={() => setFailedSrc(resolvedSrc)}
      className={className}
    />
  );
}
