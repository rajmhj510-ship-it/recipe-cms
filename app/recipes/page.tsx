import Link from "next/link";
import RecipeListSearch from "../RecipeListSearch";
import { prisma } from "../../lib/prisma";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";

type RecipesPageProps = {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
};

function normalizeRecipeTitle(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function RecipesPage({ searchParams }: RecipesPageProps) {
  const params = await searchParams;
  const selectedCategory = params.category;
  const search = params.search?.trim() || "";

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  const recipes = await prisma.recipe.findMany({
    where: {
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
              { category: { name: { contains: search, mode: "insensitive" } } },
              {
                ingredientSections: {
                  some: {
                    items: {
                      some: { text: { contains: search, mode: "insensitive" } },
                    },
                  },
                },
              },
            ],
          }
        : {}),
      ...(selectedCategory
        ? { category: { slug: selectedCategory } }
        : {}),
    },
    include: {
      category: true,
      ingredientSections: {
        select: { items: { select: { text: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  // Duplicate legacy imports can have different slugs but identical titles.
  // Prefer the source-linked record so the public collection shows one recipe.
  const uniqueRecipes = new Map<string, (typeof recipes)[number]>();
  for (const recipe of recipes) {
    const key = normalizeRecipeTitle(recipe.title);
    const existing = uniqueRecipes.get(key);
    if (!existing || (existing.githubId === null && recipe.githubId !== null)) {
      uniqueRecipes.set(key, recipe);
    }
  }
  const visibleRecipes = [...uniqueRecipes.values()];

  const activeCategory = categories.find(
    (category) => category.slug === selectedCategory
  );

  const heading = activeCategory ? `${activeCategory.name} Recipes` : "All Recipes";

  return (
    <>
      <PublicHeader active="recipes" />
      <main className="min-h-screen bg-[#fafafa]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <Link
            href="/"
            className="mb-6 inline-block text-sm font-semibold text-gray-700 hover:text-orange-600"
          >
            ← Back to Home
          </Link>

          <div className="mb-8 rounded-3xl border border-gray-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(17,24,39,0.05)] sm:mb-10 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
              Browse the collection
            </p>
            <h1 className="mt-2 text-4xl font-black tracking-[-0.04em] text-gray-950 sm:text-5xl">
              {heading}
            </h1>
            <p className="mt-2 text-gray-600">
              {activeCategory?.description ||
                "Discover delicious recipes for every occasion."}
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-2 sm:mb-10 sm:gap-3">
            <Link
              href="/recipes"
              aria-current={!selectedCategory ? "page" : undefined}
              className={`rounded-full border border-transparent px-5 py-2.5 text-sm font-semibold transition ${
                !selectedCategory
                  ? "bg-orange-600 text-white"
                  : "bg-white text-gray-700 shadow-sm hover:bg-orange-50"
              }`}
            >
              All Recipes
            </Link>
            {categories.map((category) => (
              <Link
                href={`/recipes?category=${category.slug}`}
                key={category.id}
                aria-current={selectedCategory === category.slug ? "page" : undefined}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  selectedCategory === category.slug
                    ? "bg-orange-600 text-white"
                    : "bg-white text-gray-700 shadow-sm hover:bg-orange-50"
                }`}
              >
                {category.name}
              </Link>
            ))}
          </div>

          <RecipeListSearch recipes={visibleRecipes} initialSearch={search} />
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
