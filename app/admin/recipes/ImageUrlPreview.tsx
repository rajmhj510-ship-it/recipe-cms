"use client";

import Image from "next/image";
import { useState } from "react";
import { isValidRecipeImage } from "@/lib/recipe-image";

type ImageUrlPreviewProps = {
  defaultValue: string;
};

export default function ImageUrlPreview({
  defaultValue,
}: ImageUrlPreviewProps) {
  const [imageUrl, setImageUrl] = useState(defaultValue);
  const trimmedImageUrl = imageUrl.trim();
  const isValidImage = !trimmedImageUrl || isValidRecipeImage(trimmedImageUrl);

  return (
    <div>
      <label
        htmlFor="image"
        className="mb-2 block text-sm font-medium text-gray-900"
      >
        Recipe Image URL or Local Path
      </label>

      <input
        id="image"
        name="image"
        type="text"
        inputMode="url"
        value={imageUrl}
        onChange={(event) => setImageUrl(event.target.value)}
        placeholder="https://example.com/recipe.jpg or /cookbook/images/..."
        maxLength={2048}
        autoComplete="url"
        aria-describedby="image-help"
        aria-invalid={!isValidImage}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
      />

      <p id="image-help" className="mt-2 text-sm text-gray-500">
        Use an HTTP(S) image URL or a local path such as
        /cookbook/images/recipe-name.jpg.
      </p>

      {!isValidImage && (
        <p role="alert" className="mt-2 text-sm text-amber-700">
          Enter a valid HTTP(S) image URL or a safe local path beginning with /.
        </p>
      )}

      {trimmedImageUrl && isValidImage && (
        <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
          <Image
            src={trimmedImageUrl}
            alt="Recipe image preview"
            width={640}
            height={360}
            unoptimized
            className="aspect-video w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}

      {trimmedImageUrl && (
        <button
          type="button"
          onClick={() => setImageUrl("")}
          className="mt-3 text-sm font-medium text-gray-600 underline hover:text-black"
        >
          Remove image
        </button>
      )}
    </div>
  );
}
