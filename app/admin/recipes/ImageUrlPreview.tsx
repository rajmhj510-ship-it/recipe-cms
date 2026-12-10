"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { isValidRecipeImage } from "@/lib/recipe-image";
import type { CookbookImage } from "@/lib/cookbook-images";

type ImageUrlPreviewProps = {
  defaultValue: string;
  cookbookImages: CookbookImage[];
};

const IMAGE_PAGE_SIZE = 48;

export default function ImageUrlPreview({
  defaultValue,
  cookbookImages,
}: ImageUrlPreviewProps) {
  const [imageUrl, setImageUrl] = useState(defaultValue);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(IMAGE_PAGE_SIZE);
  const trimmedImageUrl = imageUrl.trim();
  const isValidImage = !trimmedImageUrl || isValidRecipeImage(trimmedImageUrl);

  const categories = useMemo(
    () => [...new Set(cookbookImages.map((image) => image.category))].sort(),
    [cookbookImages],
  );

  const filteredImages = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return cookbookImages.filter((image) => {
      const matchesCategory = category === "all" || image.category === category;
      const matchesSearch =
        !normalizedSearch ||
        image.name.toLowerCase().includes(normalizedSearch) ||
        image.category.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [cookbookImages, category, search]);

  const visibleImages = filteredImages.slice(0, visibleCount);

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
        Use an HTTP(S) image URL, enter a local path, or choose an image from the
        cookbook library.
      </p>

      {!isValidImage && (
        <p role="alert" className="mt-2 text-sm text-amber-700">
          Enter a valid HTTP(S) image URL or a safe local path beginning with /.
        </p>
      )}

      {trimmedImageUrl && isValidImage && (
        <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
          <Image
            key={trimmedImageUrl}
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

      <details className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4">
        <summary className="cursor-pointer font-semibold text-gray-900">
          Browse cookbook images ({cookbookImages.length})
        </summary>

        <div className="mt-4 space-y-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_200px]">
            <div>
              <label htmlFor="cookbook-image-search" className="sr-only">
                Search cookbook images
              </label>
              <input
                id="cookbook-image-search"
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setVisibleCount(IMAGE_PAGE_SIZE);
                }}
                placeholder="Search image names..."
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
              />
            </div>
            <div>
              <label htmlFor="cookbook-image-category" className="sr-only">
                Filter cookbook images by category
              </label>
              <select
                id="cookbook-image-category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setVisibleCount(IMAGE_PAGE_SIZE);
                }}
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
              >
                <option value="all">All cuisines</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-xs text-gray-500" aria-live="polite">
            {filteredImages.length === 0
              ? "No matching cookbook images."
              : `Showing ${visibleImages.length} of ${filteredImages.length} matching images. Select a thumbnail to use it.`}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {visibleImages.map((image) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setImageUrl(image.src)}
                aria-label={`Use ${image.name} image`}
                aria-pressed={trimmedImageUrl === image.src}
                className={`overflow-hidden rounded-lg border bg-white text-left transition hover:border-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 ${
                  trimmedImageUrl === image.src
                    ? "border-orange-600 ring-2 ring-orange-200"
                    : "border-gray-200"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  width={240}
                  height={150}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <span className="block truncate px-2 py-2 text-xs font-medium text-gray-800">
                  {image.name}
                </span>
              </button>
            ))}
          </div>

          {visibleImages.length < filteredImages.length && (
            <button
              type="button"
              onClick={() =>
                setVisibleCount((count) =>
                  Math.min(count + IMAGE_PAGE_SIZE, filteredImages.length),
                )
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-500 hover:text-black"
            >
              Show more images ({filteredImages.length - visibleImages.length} remaining)
            </button>
          )}
        </div>
      </details>
    </div>
  );
}
