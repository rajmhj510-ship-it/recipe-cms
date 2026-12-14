import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { updateSelectedRecipes } from "./actions";

type BulkRecipesPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
    updated?: string;
  }>;
};

export default async function BulkRecipesPage({ searchParams }: BulkRecipesPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const query = (params.q || "").trim();
  const categoryFilter = (params.category || "").trim();
  const requestedPage = Number(params.page || "1");
  const pageSize = 50;
  const pageNumber = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;

  const where = {
    ...(query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" as const } },
            { slug: { contains: query, mode: "insensitive" as const } },
          ],
        }
      : {}),
    ...(categoryFilter
      ? {
          category: {
            slug: categoryFilter,
          },
        }
      : {}),
  };

  const [total, categoryOptions] = await Promise.all([
    prisma.recipe.count({ where }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { name: true, slug: true },
    }),
  ]);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(pageNumber, pages);
  const recipes = await prisma.recipe.findMany({
    where,
    select: {
      id: true,
      title: true,
      slug: true,
      featured: true,
      favorite: true,
      category: { select: { name: true } },
    },
    orderBy: { title: "asc" },
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  const updated = Number(params.updated || "0");
  const isFiltered = Boolean(query || categoryFilter);
  const filterParams = new URLSearchParams();
  if (query) filterParams.set("q", query);
  if (categoryFilter) filterParams.set("category", categoryFilter);
  const filterQuery = filterParams.toString();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/admin/recipes" className="text-sm font-semibold text-gray-700 hover:text-orange-600">
          ← Back to Recipe Management
        </Link>
        <h1 className="mt-5 text-3xl font-bold text-gray-900">Bulk Recipe Actions</h1>
        <p className="mt-2 text-gray-600">
          Select up to 50 recipes on this page, then apply a reversible Featured or Favorite change.
        </p>

        {updated > 0 && (
          <p role="status" className="mt-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
            Updated {updated} {updated === 1 ? "recipe" : "recipes"}.
          </p>
        )}

        <form method="GET" className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_220px_auto]">
            <div>
              <label htmlFor="bulk-recipe-search" className="sr-only">Search recipes</label>
              <input
                id="bulk-recipe-search"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Search by recipe title or slug"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900"
              />
            </div>
            <div>
              <label htmlFor="bulk-recipe-category" className="sr-only">Filter by category</label>
              <select
                id="bulk-recipe-category"
                name="category"
                defaultValue={categoryFilter}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900"
              >
                <option value="">All categories</option>
                {categoryOptions.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-800">
                Filter
              </button>
              {isFiltered && (
                <Link href="/admin/recipes/bulk" className="rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50">
                  Clear
                </Link>
              )}
            </div>
          </div>
        </form>

        <form action={updateSelectedRecipes} className="mt-6">
          <input type="hidden" name="q" value={query} />
          <input type="hidden" name="category" value={categoryFilter} />
          <input type="hidden" name="page" value={page} />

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

          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600">
            <span>
              {total} matching {total === 1 ? "recipe" : "recipes"}
              {categoryFilter
                ? ` · Category: ${categoryOptions.find((item) => item.slug === categoryFilter)?.name || categoryFilter}`
                : ""}
              {query ? ` · Search: “${query}”` : ""}
            </span>
            <span>Page {page} of {pages} · Select from this page only</span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[720px] text-left">
              <thead className="border-b border-gray-200 bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Select</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Recipe</th>
                  <th className="px-4 py-3 text-sm font-semibold text-gray-700">Category</th>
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
                    <td className="px-4 py-3 text-sm text-gray-600">{recipe.category?.name || "Uncategorized"}</td>
                    <td className="px-4 py-3 text-sm">{recipe.featured ? "Yes" : "No"}</td>
                    <td className="px-4 py-3 text-sm">{recipe.favorite ? "Yes" : "No"}</td>
                  </tr>
                ))}
                {recipes.length === 0 && (
                  <tr><td colSpan={5} className="px-4 py-10 text-center text-gray-500">No matching recipes.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-gray-600">{total} matching recipes · Page {page} of {pages}</span>
          <div className="flex gap-2">
            {page > 1 && (
              <Link className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700" href={`/admin/recipes/bulk?${filterQuery ? `${filterQuery}&` : ""}page=${page - 1}`}>
                Previous
              </Link>
            )}
            {page < pages && (
              <Link className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700" href={`/admin/recipes/bulk?${filterQuery ? `${filterQuery}&` : ""}page=${page + 1}`}>
                Next
              </Link>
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
