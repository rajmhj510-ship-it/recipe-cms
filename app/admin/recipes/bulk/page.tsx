"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

async function updateSelectedRecipes(formData: FormData) {
  await requireAdmin();

  const rawIds = formData.getAll("recipeIds");
  const ids = [...new Set(rawIds.map((value) => Number(value)))];
  const operation = String(formData.get("operation") || "");

  if (
    ids.length === 0 ||
    ids.length > 50 ||
    ids.some((id) => !Number.isSafeInteger(id) || id <= 0)
  ) {
    throw new Error("Select between 1 and 50 valid recipes.");
  }

  const updates: Record<string, boolean> = {
    feature: true,
    unfeature: false,
    favorite: true,
    unfavorite: false,
  };

  if (!(operation in updates)) {
    throw new Error("Choose a valid bulk action.");
  }

  const field = operation === "feature" || operation === "unfeature"
    ? "featured"
    : "favorite";

  const result = await prisma.recipe.updateMany({
    where: { id: { in: ids } },
    data: { [field]: updates[operation] },
  });

  revalidatePath("/");
  revalidatePath("/recipes");
  revalidatePath("/admin/recipes");
  redirect(`/admin/recipes/bulk?updated=${result.count}`);
}

type BulkRecipesPageProps = {
  searchParams: Promise<{ q?: string; page?: string; updated?: string }>;
};

export default async function BulkRecipesPage({ searchParams }: BulkRecipesPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const query = (params.q || "").trim();
  const requestedPage = Number(params.page || "1");
  const pageSize = 50;
  const pageNumber = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;
  const where = query
    ? {
        OR: [
          { title: { contains: query, mode: "insensitive" as const } },
          { slug: { contains: query, mode: "insensitive" as const } },
        ],
      }
    : {};

  const total = await prisma.recipe.count({ where });
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(pageNumber, pages);
  const recipes = await prisma.recipe.findMany({
    where,
    select: { id: true, title: true, slug: true, featured: true, favorite: true },
    orderBy: { title: "asc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const updated = Number(params.updated || "0");

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <a href="/admin/recipes" className="text-sm font-semibold text-gray-700 hover:text-orange-600">
          ← Back to Recipe Management
        </a>
        <h1 className="mt-5 text-3xl font-bold text-gray-900">Bulk Recipe Actions</h1>
        <p className="mt-2 text-gray-600">
          Select up to 50 recipes on this page, then apply a reversible Featured or Favorite change.
        </p>

        {updated > 0 && (
          <p role="status" className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
            Updated {updated} {updated === 1 ? "recipe" : "recipes"}.
          </p>
        )}

        <form method="GET" className="mt-6 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="bulk-recipe-search" className="sr-only">Search recipes</label>
          <input
            id="bulk-recipe-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search by recipe title or slug"
            className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900"
          />
          <button type="submit" className="rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-800">
            Search
          </button>
        </form>

        <form action={updateSelectedRecipes} className="mt-6">
          <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white p-4">
            <span className="mr-2 text-sm font-medium text-gray-700">Apply to selected:</span>
            <button name="operation" value="feature" className="rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700">
              Mark featured
            </button>
            <button name="operation" value="unfeature" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Remove featured
            </button>
            <button name="operation" value="favorite" className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white hover:bg-rose-700">
              Mark favorite
            </button>
            <button name="operation" value="unfavorite" className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">
              Remove favorite
            </button>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[620px] text-left">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Select</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Recipe</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Featured</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Favorite</th>
                </tr>
              </thead>
              <tbody>
                {recipes.map((recipe) => (
                  <tr key={recipe.id} className="border-b border-gray-100 last:border-0">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        name="recipeIds"
                        value={recipe.id}
                        aria-label={`Select ${recipe.title}`}
                        className="h-4 w-4 rounded border-gray-300"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{recipe.title}</div>
                      <div className="text-sm text-gray-500">/recipes/{recipe.slug}</div>
                    </td>
                    <td className="px-4 py-3 text-sm">{recipe.featured ? "Yes" : "No"}</td>
                    <td className="px-4 py-3 text-sm">{recipe.favorite ? "Yes" : "No"}</td>
                  </tr>
                ))}
                {recipes.length === 0 && (
                  <tr><td colSpan={4} className="px-4 py-10 text-center text-gray-500">No matching recipes.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-gray-600">{total} matching recipes · Page {page} of {pages}</span>
          <div className="flex gap-2">
            {page > 1 && (
              <a className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700" href={`?q=${encodeURIComponent(query)}&page=${page - 1}`}>
                Previous
              </a>
            )}
            {page < pages && (
              <a className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700" href={`?q=${encodeURIComponent(query)}&page=${page + 1}`}>
                Next
              </a>
            )}
          </div>
        </div>
        <p className="mt-4 text-xs text-gray-500">
          Actions affect only the recipes selected on the current page. Recipe content, images, ingredients, instructions, and categories are not changed.
        </p>
      </div>
    </main>
  );
}
