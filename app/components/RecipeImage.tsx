"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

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
  const [hasError, setHasError] = useState(false);
  const imageSrc = src?.trim() && !hasError ? src.trim() : PLACEHOLDER_IMAGE;

  useEffect(() => {
    setHasError(false);
  }, [src]);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={width}
      height={height}
      unoptimized={!imageSrc.startsWith("/")}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
