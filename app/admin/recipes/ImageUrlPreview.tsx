"use client";

import { upload } from "@vercel/blob/client";
import Image from "next/image";
import { useRef, useState, type ChangeEvent } from "react";
import { isValidRecipeImage } from "@/lib/recipe-image";

type ImageUrlPreviewProps = {
  defaultValue: string;
};

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const MIME_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export default function ImageUrlPreview({
  defaultValue,
}: ImageUrlPreviewProps) {
  const [imageUrl, setImageUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploadError("");
    const extension = MIME_EXTENSIONS[file.type];

    if (!extension) {
      setUploadError("Choose a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("Image must be 8 MB or smaller.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const blob = await upload(
        `recipe-images/${crypto.randomUUID()}.${extension}`,
        file,
        {
          access: "public",
          handleUploadUrl: "/api/admin/recipe-image-upload",
        },
      );

      setImageUrl(blob.url);
    } catch (error) {
      setUploadError(
        error instanceof Error
          ? error.message
          : "Image upload failed. Please try again.",
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div>
      <label
        htmlFor="image"
        className="mb-2 block text-sm font-medium text-gray-900"
      >
        Recipe Image
      </label>

      <div className="space-y-3">
        <input
          ref={fileInputRef}
          type="file"
          aria-label="Upload recipe image file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          disabled={uploading}
          aria-describedby="image-upload-help"
          className="block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-medium file:text-gray-800 hover:file:bg-gray-200 disabled:opacity-60"
        />
        <p id="image-upload-help" className="text-xs text-gray-500">
          Upload a JPG, PNG, or WebP image up to 8 MB. It will be stored in
          public image storage, and its URL will be added below.
        </p>
        {uploading && (
          <p role="status" className="text-sm text-gray-600">
            Uploading image…
          </p>
        )}
        {uploadError && (
          <p role="alert" className="text-sm text-red-600">
            {uploadError}
          </p>
        )}
      </div>

      <div className="my-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium uppercase tracking-wide text-gray-400">
          Or use an image URL
        </span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <input
        id="image"
        name="image"
        type="text"
        value={imageUrl}
        onChange={(event) => setImageUrl(event.target.value)}
        placeholder="https://example.com/recipe-image.jpg or /cookbook/images/..."
        maxLength={2048}
        autoComplete="url"
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
      />

      {imageUrl.trim() && isValidRecipeImage(imageUrl.trim()) && (
        <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-gray-100">
          <Image
            src={imageUrl.trim()}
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

      {imageUrl.trim() && !isValidRecipeImage(imageUrl.trim()) && (
        <p className="mt-2 text-sm text-amber-700">
          Enter a valid HTTP(S) image URL or local path beginning with /.
        </p>
      )}

      {imageUrl && (
        <button
          type="button"
          onClick={() => {
            setImageUrl("");
            setUploadError("");
            if (fileInputRef.current) fileInputRef.current.value = "";
          }}
          className="mt-3 text-sm font-medium text-gray-600 underline hover:text-black"
        >
          Remove image
        </button>
      )}
    </div>
  );
}
