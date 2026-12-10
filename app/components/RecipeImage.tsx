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

export default function RecipeImage({
  src,
  alt,
  width,
  height,
  className,
}: RecipeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const normalizedSrc = src?.trim() || null;
  const imageSrc =
    normalizedSrc && failedSrc !== normalizedSrc
      ? normalizedSrc
      : PLACEHOLDER_IMAGE;

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      unoptimized={!imageSrc.startsWith("/")}
      onError={() => setFailedSrc(normalizedSrc)}
      className={className}
    />
  );
}
