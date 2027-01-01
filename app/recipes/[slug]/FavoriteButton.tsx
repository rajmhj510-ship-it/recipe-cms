"use client";

import { useState } from "react";

type FavoriteButtonProps = {
  initialFavorite: boolean;
  slug: string;
  canEdit: boolean;
};

export default function FavoriteButton({
  initialFavorite,
  slug,
  canEdit,
}: FavoriteButtonProps) {
  const [favorite, setFavorite] = useState(initialFavorite);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  async function toggleFavorite() {
    if (!canEdit || loading) return;

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(`/api/recipes/${slug}/favorite`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to update favorite");
      }

      const data = await response.json();
      if (typeof data.favorite !== "boolean") {
        throw new Error("Invalid favorite response");
      }

      setFavorite(data.favorite);
      setStatus(data.favorite ? "Added to favorites." : "Removed from favorites.");
    } catch (error) {
      console.error(error);
      setStatus("Could not update favorites. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      {canEdit ? (
        <button
          type="button"
          onClick={toggleFavorite}
          disabled={loading}
          aria-pressed={favorite}
          aria-busy={loading}
          onPointerMove={(event) => {
            if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const bounds = event.currentTarget.getBoundingClientRect();
            const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
            const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
            event.currentTarget.style.transform = "translate(" + offsetX * 5 + "px, " + offsetY * 5 + "px)";
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.transform = "";
          }}
          onPointerDown={(event) => {
            event.currentTarget.style.transform += " scale(.96)";
          }}
          onPointerUp={(event) => {
            event.currentTarget.style.transform = "";
          }}
          className={`recipe-toggle-squash rounded-full px-5 py-3 font-semibold transition ${
            favorite
              ? "bg-orange-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-orange-50"
          } ${loading ? "cursor-wait opacity-70" : ""}`}
        >
          {loading
            ? "Saving..."
             : favorite
              ? <span className="inline-flex items-center gap-2"><span key={favorite ? "favorite-on" : "favorite-off"} className="recipe-heart-active inline-block">♥</span> Favorited</span>
              : "♡ Add to Favorites"}
        </button>
      ) : (
        <span
          className={`inline-flex rounded-full px-5 py-3 font-semibold ${
            favorite
              ? "bg-orange-100 text-orange-700"
              : "bg-gray-100 text-gray-500"
          }`}
        >
          {favorite ? "♥ Favorite" : "♡ Not a favorite"}
        </span>
      )}
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}
