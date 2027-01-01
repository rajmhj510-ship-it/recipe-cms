import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import RecipeListSearch from "../RecipeListSearch";
import { prisma } from "../../lib/prisma";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import { selectCanonicalRecipes } from "@/lib/canonical-recipes";

type RecipesPageProps = {
  searchParams: Promise<{
    category?: string;
    search?: string;
  }>;
};

export async function generateMetadata({ searchParams }: RecipesPageProps): Promise<Metadata> {
  const params = await searchParams;
  const category = params.category
    ? await prisma.category.findFirst({
        where: {
          slug: params.category,
          recipes: { some: {} },
        },
        select: { name: true, slug: true, description: true },
      })
    : null;

  const title = category ? `${category.name} Recipes` : "All Recipes";
  const description =
    category?.description || "Discover delicious recipes for every occasion.";

  return {
    title,
    description,
    alternates: {
      // Search terms are intentionally excluded to avoid indexing query variants.
      canonical: category
        ? `/recipes?category=${encodeURIComponent(category.slug)}`
        : "/recipes",
    },
  };
}

export default async function RecipesPage({ searchParams }: RecipesPageProps) {
  const params = await searchParams;
  const selectedCategory = params.category;
  const search = params.search?.trim() || "";

  // Hide empty categories from public filters while retaining them in admin data.
  const categories = await prisma.category.findMany({
    where: { recipes: { some: {} } },
    orderBy: { name: "asc" },
  });

  // A stale or invalid category slug should not render an empty "All Recipes" page.
  if (selectedCategory && !categories.some((category) => category.slug === selectedCategory)) {
    redirect("/recipes");
  }

  // Canonicalize the complete catalogue before applying filters. Filtering
  // first can accidentally reveal a duplicate when its canonical record is
  // in another category or does not match the search text.
  const recipes = await prisma.recipe.findMany({
    include: {
      category: true,
      ingredientSections: {
        select: { items: { select: { text: true } } },
      },
    },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });

  const canonicalRecipes = selectCanonicalRecipes(recipes);
  const normalizedSearch = search.toLowerCase();
  const visibleRecipes = canonicalRecipes.filter((recipe) => {
    if (selectedCategory && recipe.category?.slug !== selectedCategory) {
      return false;
    }
    if (!normalizedSearch) return true;

    const searchableText = [
      recipe.title,
      recipe.description || "",
      recipe.category?.name || "",
      ...recipe.ingredientSections.flatMap((section) =>
        section.items.map((item) => item.text)
      ),
    ];
    return searchableText.some((value) =>
      value.toLowerCase().includes(normalizedSearch)
    );
  });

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

          <nav aria-label="Recipe categories" className="mb-8 flex flex-wrap gap-2 sm:mb-10 sm:gap-3">
            <Link
              href="/recipes"
              aria-current={!selectedCategory ? "page" : undefined}
              className={`recipe-tab rounded-full border border-transparent px-5 py-2.5 text-sm font-semibold transition ${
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
                className={`recipe-tab rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  selectedCategory === category.slug
                    ? "bg-orange-600 text-white"
                    : "bg-white text-gray-700 shadow-sm hover:bg-orange-50"
                }`}
              >
                {category.name}
              </Link>
            ))}
          </nav>

          <RecipeListSearch recipes={visibleRecipes} initialSearch={search} />
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
