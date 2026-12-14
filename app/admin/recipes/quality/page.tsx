import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export const dynamic = "force-dynamic";

type QualityIssue = "description" | "category" | "image" | "ingredients" | "instructions";

const issueLabels: Record<QualityIssue, string> = {
  description: "Missing description",
  category: "Missing category",
  image: "Missing image reference",
  ingredients: "Missing ingredients",
  instructions: "Missing instructions",
};

type QualityPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    issue?: string;
    page?: string;
  }>;
};

export default async function RecipeQualityPage({ searchParams }: QualityPageProps) {
  await requireAdmin();

  const params = await searchParams;
  const query = (params.q || "").trim().toLocaleLowerCase();
  const categoryFilter = (params.category || "").trim();
  const issueFilter = (params.issue || "").trim() as QualityIssue | "complete" | "";
  const requestedPage = Number(params.page || "1");
  const pageSize = 50;
  const pageNumber = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const recipes = await prisma.recipe.findMany({
    select: {
      id: true,
      title: true,
      slug: true,
      description: true,
      image: true,
      imagePath: true,
      category: { select: { name: true, slug: true } },
      ingredientSections: {
        select: { items: { select: { text: true } } },
      },
      instructionSections: {
        select: { steps: { select: { text: true } } },
      },
    },
    orderBy: { title: "asc" },
  });

  const audited = recipes.map((recipe) => {
    const ingredientCount = recipe.ingredientSections.reduce(
      (count, section) => count + section.items.filter((item) => item.text.trim().length > 0).length,
      0,
    );
    const instructionCount = recipe.instructionSections.reduce(
      (count, section) => count + section.steps.filter((step) => step.text.trim().length > 0).length,
      0,
    );
    const issues: QualityIssue[] = [];

    if (!recipe.description?.trim()) issues.push("description");
    if (!recipe.category) issues.push("category");
    if (!recipe.image?.trim() && !recipe.imagePath?.trim()) issues.push("image");
    if (ingredientCount === 0) issues.push("ingredients");
    if (instructionCount === 0) issues.push("instructions");

    return {
      id: recipe.id,
      title: recipe.title,
      slug: recipe.slug,
      category: recipe.category,
      ingredientCount,
      instructionCount,
      issues,
    };
  });

  const categoryOptions = Array.from(
    new Map(
      audited
        .filter((recipe) => recipe.category)
        .map((recipe) => [recipe.category!.slug, recipe.category!.name] as const),
    ),
  ).sort((a, b) => a[1].localeCompare(b[1]));

  const issueCounts = Object.fromEntries(
    (Object.keys(issueLabels) as QualityIssue[]).map((issue) => [
      issue,
      audited.filter((recipe) => recipe.issues.includes(issue)).length,
    ]),
  ) as Record<QualityIssue, number>;

  const completeCount = audited.filter((recipe) => recipe.issues.length === 0).length;
  const needsAttentionCount = audited.length - completeCount;
  const filtered = audited.filter((recipe) => {
    const matchesQuery =
      !query ||
      recipe.title.toLocaleLowerCase().includes(query) ||
      recipe.slug.toLocaleLowerCase().includes(query);
    const matchesCategory = !categoryFilter || recipe.category?.slug === categoryFilter;
    const matchesIssue = issueFilter === "complete"
      ? recipe.issues.length === 0
      : !issueFilter || recipe.issues.includes(issueFilter);
    return matchesQuery && matchesCategory && matchesIssue;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(pageNumber, totalPages);
  const visibleRecipes = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const filterParams = new URLSearchParams();
  if (query) filterParams.set("q", query);
  if (categoryFilter) filterParams.set("category", categoryFilter);
  if (issueFilter === "complete" || (issueFilter && Object.hasOwn(issueLabels, issueFilter))) {
    filterParams.set("issue", issueFilter);
  }
  const filterQuery = filterParams.toString();
  const isFiltered = Boolean(query || categoryFilter || issueFilter);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/admin" className="text-sm font-semibold text-gray-700 hover:text-orange-600">
          ← Back to Dashboard
        </Link>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-orange-600">Content audit</p>
            <h1 className="mt-1 text-3xl font-bold text-gray-900">Recipe Quality</h1>
            <p className="mt-2 max-w-2xl text-gray-600">
              A read-only check for missing recipe information. This report does not change recipe content.
            </p>
          </div>
          <Link href="/admin/recipes" className="inline-flex rounded-xl border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50">
            Manage Recipes
          </Link>
        </div>

        <section aria-label="Recipe quality summary" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <p className="text-sm font-medium text-gray-500">Recipes audited</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{audited.length}</p>
          </div>
          <div className="rounded-xl border border-green-200 bg-green-50 p-5">
            <p className="text-sm font-medium text-green-800">Complete</p>
            <p className="mt-2 text-3xl font-bold text-green-900">{completeCount}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
            <p className="text-sm font-medium text-amber-800">Need attention</p>
            <p className="mt-2 text-3xl font-bold text-amber-900">{needsAttentionCount}</p>
          </div>
        </section>

        <section aria-label="Issue counts" className="mt-5 rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="font-semibold text-gray-900">Missing information by type</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {(Object.keys(issueLabels) as QualityIssue[]).map((issue) => (
              <div key={issue} className="rounded-lg bg-gray-50 p-3">
                <p className="text-sm text-gray-600">{issueLabels[issue]}</p>
                <p className="mt-1 text-2xl font-bold text-gray-900">{issueCounts[issue]}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Image checks only verify that an image or image path is recorded; they do not fetch remote URLs or verify files on disk.
          </p>
        </section>

        <form method="GET" className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_220px_auto]">
            <div>
              <label htmlFor="quality-search" className="sr-only">Search recipes</label>
              <input
                id="quality-search"
                name="q"
                type="search"
                defaultValue={params.q || ""}
                placeholder="Search title or slug"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900"
              />
            </div>
            <div>
              <label htmlFor="quality-category" className="sr-only">Filter by category</label>
              <select id="quality-category" name="category" defaultValue={categoryFilter} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-gray-900">
                <option value="">All categories</option>
                {categoryOptions.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="quality-issue" className="sr-only">Filter by issue</label>
              <select id="quality-issue" name="issue" defaultValue={issueFilter} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-gray-900">
                <option value="">All quality statuses</option>
                {(Object.keys(issueLabels) as QualityIssue[]).map((issue) => <option key={issue} value={issue}>{issueLabels[issue]}</option>)}
                <option value="complete">Complete recipes</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded-lg bg-gray-900 px-5 py-3 font-semibold text-white hover:bg-gray-800">Filter</button>
              {isFiltered && <Link href="/admin/recipes/quality" className="rounded-lg border border-gray-300 px-4 py-3 font-semibold text-gray-700 hover:bg-gray-50">Clear</Link>}
            </div>
          </div>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-600">
          <span>{filtered.length} matching {filtered.length === 1 ? "recipe" : "recipes"}</span>
          <span>Page {currentPage} of {totalPages} · {pageSize} per page</span>
        </div>

        <div className="mt-3 overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table className="w-full min-w-[900px] text-left">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Recipe</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Category</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Ingredients</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Instructions</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Quality status</th>
                <th className="px-4 py-3 text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {visibleRecipes.map((recipe) => (
                <tr key={recipe.id} className="border-b border-gray-100 last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{recipe.title}</p>
                    <p className="text-sm text-gray-500">/recipes/{recipe.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{recipe.category?.name || "Uncategorized"}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{recipe.ingredientCount}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{recipe.instructionCount}</td>
                  <td className="px-4 py-3">
                    {recipe.issues.length === 0 ? (
                      <span className="font-medium text-green-700">Complete</span>
                    ) : (
                      <ul className="space-y-1 text-sm text-amber-800">
                        {recipe.issues.map((issue) => <li key={issue}>{issueLabels[issue]}</li>)}
                      </ul>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/recipes/edit/${recipe.id}`} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
              {visibleRecipes.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-10 text-center text-gray-500">No recipes match these filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <nav aria-label="Recipe quality pages" className="mt-5 flex items-center justify-between">
            <Link
              href={`/admin/recipes/quality?${filterQuery ? `${filterQuery}&` : ""}page=${Math.max(1, currentPage - 1)}`}
              aria-disabled={currentPage === 1}
              tabIndex={currentPage === 1 ? -1 : undefined}
              className={currentPage === 1 ? "pointer-events-none rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400" : "rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"}
            >
              Previous
            </Link>
            <span className="text-sm text-gray-600">Page {currentPage} of {totalPages}</span>
            <Link
              href={`/admin/recipes/quality?${filterQuery ? `${filterQuery}&` : ""}page=${Math.min(totalPages, currentPage + 1)}`}
              aria-disabled={currentPage === totalPages}
              tabIndex={currentPage === totalPages ? -1 : undefined}
              className={currentPage === totalPages ? "pointer-events-none rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-400" : "rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"}
            >
              Next
            </Link>
          </nav>
        )}
      </div>
    </main>
  );
}
