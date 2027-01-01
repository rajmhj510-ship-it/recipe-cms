import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import DeleteRecipeButton from "./DeleteRecipeButton";
import CategorySection from "./CategorySection";
import SyncRecipesButton from "./SyncRecipesButton";

export const dynamic = "force-dynamic";

async function deleteRecipe(formData: FormData) {
  "use server";
  await requireAdmin();

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return;
  }

  await prisma.$transaction(async (tx) => {
    // Lock the recipe row before checking sync history. This serializes deletion
    // with an admin edit that writes its outbox event in the same transaction.
    const recipes = await tx.$queryRaw<{ id: number; githubId: number | null; githubSourceCreated: boolean }[]>`
      SELECT "id", "githubId", "githubSourceCreated"
      FROM "Recipe"
      WHERE "id" = ${id}
      FOR UPDATE
    `;
    const recipe = recipes[0];
    if (!recipe) return;
    if (recipe.githubSourceCreated || recipe.githubId !== null) {
      throw new Error("This recipe has a GitHub source ID or linked source JSON. Delete publishing is not enabled yet, so it cannot be deleted from admin.");
    }
    const syncEvent = await tx.recipeGitHubSyncEvent.findFirst({
      where: { recipeId: id },
      select: { id: true, status: true },
    });
    if (syncEvent) {
      throw new Error("This recipe has a GitHub sync history. Deletion is blocked to prevent an outbox event from publishing after the recipe is removed.");
    }
    await tx.recipe.delete({ where: { id } });
  });

  redirect("/admin/recipes");
}

type AdminRecipesPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    page?: string;
  }>;
};

export default async function AdminRecipesPage({
  searchParams,
}: AdminRecipesPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const query = (params.q || "").trim();
  const categoryFilter = (params.category || "").trim();
  const requestedPage = Number(params.page || "1");
  const pageSize = 50;
  const requestedPageNumber = Number.isSafeInteger(requestedPage) && requestedPage > 0
    ? requestedPage
    : 1;

  const where = {
    ...(query
      ? {
          OR: [
            { title: { contains: query, mode: "insensitive" as const } },
            { slug: { contains: query, mode: "insensitive" as const } },
            { description: { contains: query, mode: "insensitive" as const } },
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

  const totalRecipes = await prisma.recipe.count({ where });
  const totalPages = Math.max(1, Math.ceil(totalRecipes / pageSize));
  const currentPage = Math.min(requestedPageNumber, totalPages);
  const [recipes, categoryOptions] = await Promise.all([
    prisma.recipe.findMany({
      where,
      include: { category: true },
      orderBy: [
        { category: { name: "asc" } },
        { title: "asc" },
      ],
      skip: (currentPage - 1) * pageSize,
      take: pageSize,
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
      select: { name: true, slug: true },
    }),
  ]);

  const syncEvents = recipes.length ? await prisma.recipeGitHubSyncEvent.findMany({
    where: { recipeId: { in: recipes.map((recipe) => recipe.id) } },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    select: { recipeId: true, status: true, pullRequestUrl: true, lastError: true },
  }) : [];
  const latestSyncByRecipe = new Map<number, (typeof syncEvents)[number]>();
  for (const event of syncEvents) {
    if (event.recipeId !== null && !latestSyncByRecipe.has(event.recipeId)) latestSyncByRecipe.set(event.recipeId, event);
  }

  const groupedRecipes = recipes.reduce(
    (groups, recipe) => {
      const categoryName = recipe.category?.name || "Uncategorized";

      if (!groups[categoryName]) {
        groups[categoryName] = [];
      }

      groups[categoryName].push(recipe);

      return groups;
    },
    {} as Record<string, typeof recipes>,
  );

  const categories = Object.entries(groupedRecipes);
  const isFiltered = Boolean(query || categoryFilter);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/admin"
          className="mb-6 inline-block text-sm font-semibold text-gray-700 hover:text-orange-600"
        >
          ← Back to Dashboard
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
              Content
            </p>
            <h1 className="mt-1 text-3xl font-bold text-gray-900">
              Recipe Management
            </h1>
            <p className="mt-1 text-gray-600">
              {totalRecipes} matching {totalRecipes === 1 ? "recipe" : "recipes"}
              {totalRecipes > 0 && (
                <span className="block text-sm text-gray-500">
                  Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, totalRecipes)}
                </span>
              )}
            </p>
          </div>

          <SyncRecipesButton />

          <Link
            href="/admin/recipes/bulk"
            className="inline-flex items-center justify-center rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Bulk Actions
          </Link>

          <Link
            href="/admin/recipes/new"
            className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white transition hover:bg-orange-700"
          >
            + Add Recipe
          </Link>
        </div>

        <form
          method="GET"
          className="mb-8 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
        >
          <div className="grid gap-3 md:grid-cols-[1fr_220px_auto]">
            <div>
              <label
                htmlFor="recipe-search"
                className="sr-only"
              >
                Search recipes
              </label>
              <input
                id="recipe-search"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Search title, slug, or description..."
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
              />
            </div>

            <div>
              <label htmlFor="recipe-category" className="sr-only">
                Filter by category
              </label>
              <select
                id="recipe-category"
                name="category"
                defaultValue={categoryFilter}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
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
              <button
                type="submit"
                className="flex-1 rounded-xl bg-gray-900 px-5 py-3 font-semibold text-white transition hover:bg-gray-800"
              >
                Search
              </button>

              {isFiltered && (
                <Link
                  href="/admin/recipes"
                  className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Clear
                </Link>
              )}
            </div>
          </div>
        </form>

        {recipes.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              {isFiltered ? "No matching recipes" : "No recipes yet"}
            </h2>

            <p className="mt-2 text-gray-600">
              {isFiltered
                ? "Try a different search or category."
                : "Add your first recipe to get started."}
            </p>

            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {isFiltered && (
                <Link
                  href="/admin/recipes"
                  className="rounded-xl border border-gray-200 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Clear Filters
                </Link>
              )}
              <Link
                href="/admin/recipes/new"
                className="rounded-xl bg-orange-600 px-5 py-3 font-semibold text-white hover:bg-orange-700"
              >
                Add Recipe
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {categories.map(([categoryName, categoryRecipes]) => (
              <CategorySection
                key={categoryName}
                categoryName={categoryName}
                recipeCount={categoryRecipes.length}
              >
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left">
                    <thead className="border-b border-gray-200 bg-white">
                      <tr>
                        <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                          Recipe
                        </th>
                        <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                          GitHub sync
                        </th>
                        <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                          Featured
                        </th>
                        <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                          Favorite
                        </th>
                        <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody>
                      {categoryRecipes.map((recipe) => (
                        <tr
                          key={recipe.id}
                          className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                        >
                          <td className="px-6 py-4">
                            <div className="font-medium text-gray-900">
                              {recipe.title}
                            </div>
                            <div className="mt-1 text-sm text-gray-500">
                              /recipes/{recipe.slug}
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            {(() => {
                              const sync = latestSyncByRecipe.get(recipe.id);
                              if (!sync) return <span className="text-sm text-gray-500">{recipe.githubSourceCreated ? "Source linked" : "Not published"}</span>;
                              const label = sync.status === "PR_OPEN" ? "PR awaiting review" : sync.status === "MERGED" ? "Merged and verified" : sync.status === "PENDING" ? "Pending" : sync.status === "PROCESSING" ? "Publishing" : sync.status === "CONFLICT" ? "Conflict — manual review required" : sync.status === "FAILED" ? "Failed — retry after backoff" : sync.status === "CANCELLED" ? "Superseded" : sync.status;
                              return <div className="text-sm"><span className={sync.status === "CONFLICT" || sync.status === "FAILED" ? "font-medium text-red-600" : "text-gray-700"}>{label}</span>{sync.pullRequestUrl && <a href={sync.pullRequestUrl} target="_blank" rel="noreferrer" className="ml-2 underline">Open PR</a>}{sync.lastError && <p className="mt-1 max-w-xs text-xs text-red-600">{sync.lastError}</p>}</div>;
                            })()}
                          </td>
                          <td className="px-6 py-4">
                            {recipe.featured ? (
                              <span className="font-medium text-green-600">Yes</span>
                            ) : (
                              <span className="text-gray-400">No</span>
                            )}
                          </td>

                          <td className="px-6 py-4">
                            {recipe.favorite ? (
                              <span className="font-medium text-red-600">Yes</span>
                            ) : (
                              <span className="text-gray-400">No</span>
                            )}
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex flex-wrap gap-2">
                              <Link
                                href={`/admin/recipes/edit/${recipe.id}`}
                                className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                              >
                                Edit
                              </Link>

                              <Link
                                href={`/recipes/${recipe.slug}`}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                              >
                                View
                              </Link>

                              <DeleteRecipeButton
                                recipeId={recipe.id}
                                deleteRecipe={deleteRecipe}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CategorySection>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Recipe list pages" className="mt-8 flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3">
            <Link
              href={`/admin/recipes?${[query ? `q=${encodeURIComponent(query)}` : "", categoryFilter ? `category=${encodeURIComponent(categoryFilter)}` : "", `page=${Math.max(1, currentPage - 1)}`].filter(Boolean).join("&")}`}
              aria-disabled={currentPage === 1}
              tabIndex={currentPage === 1 ? -1 : undefined}
              className={currentPage === 1 ? "pointer-events-none rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400" : "rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"}
            >
              Previous
            </Link>
            <p className="text-sm text-gray-600" aria-live="polite">
              Page {currentPage} of {totalPages}
            </p>
            <Link
              href={`/admin/recipes?${[query ? `q=${encodeURIComponent(query)}` : "", categoryFilter ? `category=${encodeURIComponent(categoryFilter)}` : "", `page=${Math.min(totalPages, currentPage + 1)}`].filter(Boolean).join("&")}`}
              aria-disabled={currentPage === totalPages}
              tabIndex={currentPage === totalPages ? -1 : undefined}
              className={currentPage === totalPages ? "pointer-events-none rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400" : "rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"}
            >
              Next
            </Link>
          </nav>
        )}
      </div>
    </main>
  );
}
