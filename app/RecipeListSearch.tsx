"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import RecipeImage from "./components/RecipeImage";

const PAGE_SIZE = 18;

const pointerSamples = new WeakMap<HTMLElement, { x: number; y: number; time: number }>();

type Recipe = {
  id: number;
  title: string;
  slug: string;
  image: string | null;
  description: string | null;
  prepTime: number | null;
  cookTime: number | null;
  difficulty: string | null;
  category: { name: string } | null;
  ingredientSections: { items: { text: string }[] }[];
};

export default function RecipeListSearch({
  recipes,
  initialSearch = "",
}: {
  recipes: Recipe[];
  initialSearch?: string;
}) {
  const [search, setSearch] = useState(initialSearch);
  const [searchExpanded, setSearchExpanded] = useState(Boolean(initialSearch));
  const [difficulty, setDifficulty] = useState("all");
  const [sort, setSort] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const query = search.trim().toLowerCase();

  const filteredRecipes = useMemo(() => {
    const result = recipes.filter((recipe) => {
      const matchesSearch =
        !query ||
        recipe.title.toLowerCase().includes(query) ||
        recipe.description?.toLowerCase().includes(query) ||
        recipe.category?.name.toLowerCase().includes(query) ||
        recipe.ingredientSections.some((section) =>
          section.items.some((item) => item.text.toLowerCase().includes(query)),
        );

      const matchesDifficulty =
        difficulty === "all" ||
        recipe.difficulty?.toLowerCase() === difficulty;

      return matchesSearch && matchesDifficulty;
    });

    return [...result].sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      if (sort === "time") {
        const aTime =
          a.prepTime === null && a.cookTime === null
            ? null
            : (a.prepTime ?? 0) + (a.cookTime ?? 0);
        const bTime =
          b.prepTime === null && b.cookTime === null
            ? null
            : (b.prepTime ?? 0) + (b.cookTime ?? 0);

        if (aTime === null && bTime === null) {
          return a.title.localeCompare(b.title);
        }
        if (aTime === null) return 1;
        if (bTime === null) return -1;
        return aTime - bTime || a.title.localeCompare(b.title);
      }
      return b.id - a.id;
    });
  }, [recipes, query, difficulty, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredRecipes.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, pageCount);
  const pageStart = (safeCurrentPage - 1) * PAGE_SIZE;
  const visibleRecipes = filteredRecipes.slice(pageStart, pageStart + PAGE_SIZE);
  const firstVisible = filteredRecipes.length === 0 ? 0 : pageStart + 1;
  const lastVisible = Math.min(pageStart + PAGE_SIZE, filteredRecipes.length);

  return (
    <div>
      <div className="recipe-search-shell mb-8 rounded-2xl bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <button
            type="button"
            aria-expanded={searchExpanded}
            aria-controls="recipe-search-field"
            onClick={() => setSearchExpanded((expanded) => !expanded)}
            className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:border-orange-300 hover:text-orange-700 md:hidden"
          >
            <span className="inline-flex items-center gap-2"><span aria-hidden="true">⌕</span>{search ? "Edit recipe search" : "Search recipes"}</span>
            <span aria-hidden="true" className={`transition-transform duration-300 ${searchExpanded ? "rotate-180" : ""}`}>⌄</span>
          </button>
          <div
            id="recipe-search-field"
            className={`min-w-0 overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-out motion-reduce:transition-none ${searchExpanded ? "max-h-24 translate-y-0 opacity-100" : "pointer-events-none max-h-0 -translate-y-2 opacity-0"} md:pointer-events-auto md:block md:max-h-24 md:translate-y-0 md:opacity-100`}
          >
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search recipes, descriptions, or ingredients..."
              autoComplete="off"
              className="recipe-search-input w-full rounded-xl border border-gray-200 bg-white px-5 py-4 text-gray-900 shadow-sm outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              aria-label="Search recipes"
              tabIndex={searchExpanded ? 0 : -1}
            />
          </div>

          <select
            value={difficulty}
            onChange={(event) => {
              setDifficulty(event.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            aria-label="Filter by difficulty"
          >
            <option value="all">All difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setCurrentPage(1);
            }}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
            aria-label="Sort recipes"
          >
            <option value="newest">Newest</option>
            <option value="title">A–Z</option>
            <option value="time">Shortest known time</option>
          </select>
        </div>

        <p className="mt-3 text-sm text-gray-500" aria-live="polite">
          Showing {firstVisible}–{lastVisible} of {filteredRecipes.length}{" "}
          {filteredRecipes.length === 1 ? "recipe" : "recipes"}
        </p>
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="rounded-xl bg-white p-12 text-center shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">No recipes found</h2>
          <p className="mt-2 text-gray-600">
            Try a different search, difficulty, or category.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                href={"/recipes/" + recipe.slug}
                className="recipe-tilt-card group block overflow-hidden rounded-xl bg-white shadow-sm"
                onPointerMove={(event) => {
                  if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                  const card = event.currentTarget;
                  const bounds = card.getBoundingClientRect();
                  const x = (event.clientX - bounds.left) / bounds.width;
                  const y = (event.clientY - bounds.top) / bounds.height;
                  const now = Date.now();
                  const previous = pointerSamples.get(card);
                  const elapsed = previous ? Math.max(1, now - previous.time) : 16;
                  const velocityX = previous
                    ? Math.max(-1, Math.min(1, ((event.clientX - previous.x) / elapsed) * 16))
                    : 0;
                  const velocityY = previous
                    ? Math.max(-1, Math.min(1, ((event.clientY - previous.y) / elapsed) * 16))
                    : 0;
                  pointerSamples.set(card, { x: event.clientX, y: event.clientY, time: now });
                  const rotateY = (x - 0.5) * 5 + velocityX * 1.5;
                  const rotateX = (0.5 - y) * 5 - velocityY * 1.5;
                  card.style.transform = "perspective(900px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-4px)";
                }}
                onPointerLeave={(event) => {
                  pointerSamples.delete(event.currentTarget);
                  event.currentTarget.style.transform = "";
                }}
              >
                <RecipeImage src={recipe.image} alt={recipe.title} width={800} height={600} className="h-56 w-full object-cover" />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    {recipe.category ? (
                      <p className="text-sm font-medium text-orange-600">{recipe.category.name}</p>
                    ) : (
                      <span />
                    )}
                    {recipe.difficulty && (
                      <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold capitalize text-gray-600">
                        {recipe.difficulty.toLowerCase()}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-gray-900">{recipe.title}</h2>
                  {recipe.description && (
                    <p className="mt-2 line-clamp-3 text-sm text-gray-600">{recipe.description}</p>
                  )}
                  <div className="mt-4 flex gap-4 text-sm text-gray-500">
                    {recipe.prepTime !== null && <span>Prep: {recipe.prepTime} min</span>}
                    {recipe.cookTime !== null && <span>Cook: {recipe.cookTime} min</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {pageCount > 1 && (
            <nav
              aria-label="Recipe list pages"
              className="mt-10 flex flex-wrap items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={safeCurrentPage === 1}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <span className="px-3 text-sm font-medium text-gray-600" aria-live="polite">
                Page {safeCurrentPage} of {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
                disabled={safeCurrentPage === pageCount}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-orange-300 hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
