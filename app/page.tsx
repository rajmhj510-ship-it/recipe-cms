import FeaturedCarousel from "./FeaturedCarousel";
import Link from "next/link";
import { prisma } from "../lib/prisma";
import HomeSearch from "./HomeSearch";
import PublicHeader from "./components/PublicHeader";
import PublicFooter from "./components/PublicFooter";
import RecipeImage from "./components/RecipeImage";
import { selectCanonicalRecipes } from "@/lib/canonical-recipes";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featuredRecipes = await prisma.recipe.findMany({
    where: { featured: true },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  const latestRecipes = await prisma.recipe.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  const canonicalFeaturedRecipes = selectCanonicalRecipes(featuredRecipes);
  const canonicalLatestRecipes = selectCanonicalRecipes(latestRecipes).slice(0, 6);

  // If no recipes are explicitly featured, keep the homepage useful by
  // presenting the latest canonical recipes instead of duplicate imports.
  const homepageRecipes =
    canonicalFeaturedRecipes.length > 0
      ? canonicalFeaturedRecipes
      : canonicalLatestRecipes;

  const searchRecipes = await prisma.recipe.findMany({
    select: {
      id: true,
      title: true,
      slug: true,
      githubId: true,
      createdAt: true,
      image: true,
      category: { select: { name: true } },
      ingredientSections: {
        select: { items: { select: { text: true } } },
      },
    },
    orderBy: [{ createdAt: "desc" }, { title: "asc" }],
  });

  const canonicalSearchRecipes = selectCanonicalRecipes(searchRecipes);

  // Do not advertise categories that currently have no published recipes.
  const categories = await prisma.category.findMany({
    where: { recipes: { some: {} } },
    orderBy: { name: "asc" },
  });

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-gray-900">
      <PublicHeader active="home" />

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_right,_#ffedd5_0,_#fff7ed_35%,_#ffffff_72%)]">
        <div className="relative mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 sm:py-24 md:py-28">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-orange-600 sm:mb-4 sm:text-sm sm:tracking-[0.25em]">
            Welcome to Recipe CMS
          </p>
          <h1 className="mx-auto max-w-4xl text-4xl font-black leading-[1.02] tracking-[-0.05em] text-gray-950 sm:text-6xl md:text-7xl">
            Discover delicious recipes for every occasion
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
            Find simple, delicious recipes and discover your next favorite meal.
          </p>
          <div className="mt-6 sm:mt-8">
            <HomeSearch
              recipes={canonicalSearchRecipes.map((recipe) => ({
                ...recipe,
                ingredientSearchText: recipe.ingredientSections
                  .flatMap((section) => section.items.map((item) => item.text))
                  .join(" "),
              }))}
            />
          </div>
        </div>
      </section>

      <section id="recipes" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 md:py-20">
        <div className="mb-7 flex items-end justify-between sm:mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 sm:text-sm">Our picks</p>
            <h2 className="mt-1 text-3xl font-black tracking-[-0.04em] sm:mt-2 sm:text-4xl">{canonicalFeaturedRecipes.length > 0 ? "Featured Recipes" : "Latest Recipes"}</h2>
          </div>
          <Link href="/recipes" className="hidden font-semibold text-orange-600 transition hover:text-orange-700 sm:block">
            View all →
          </Link>
        </div>

        <div className="w-full min-w-0 overflow-hidden">
          <FeaturedCarousel
            recipes={homepageRecipes.map((recipe) => ({
              id: recipe.id,
              title: recipe.title,
              slug: recipe.slug,
              image: recipe.image,
              time: recipe.time,
              difficulty: recipe.difficulty,
              description: recipe.description,
            }))}
          />
        </div>

        <div className="mt-10 sm:mt-16">
          <div className="mb-6 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 sm:text-sm">Explore the collection</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:mt-2 sm:text-4xl">{canonicalFeaturedRecipes.length > 0 ? "More Featured Recipes" : "Explore Recipes"}</h2>
          </div>

          {homepageRecipes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center sm:p-12">
              <h3 className="text-lg font-bold sm:text-xl">Recipes are being prepared</h3>
              <p className="mt-2 text-sm text-gray-600 sm:text-base">Please check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {homepageRecipes.map((recipe) => (
                <Link href={`/recipes/${recipe.slug}`} key={recipe.id} className="group overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_8px_30px_rgba(17,24,39,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <RecipeImage src={recipe.image} alt={recipe.title} width={800} height={600} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-2 sm:p-3">
                    {recipe.category && <p className="text-[10px] font-semibold text-orange-600 sm:text-xs">{recipe.category.name}</p>}
                    <h3 className="mt-1 line-clamp-2 text-xs font-bold leading-4 text-gray-900 group-hover:text-orange-600 sm:text-sm sm:leading-5">{recipe.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 md:py-20">
          <div className="mb-6 flex items-end justify-between sm:mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-orange-600 sm:text-sm">Fresh from the kitchen</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:mt-2 sm:text-4xl">Latest Recipes</h2>
            </div>
            <Link href="/recipes" className="font-semibold text-orange-600 transition hover:text-orange-700">
              Browse all →
            </Link>
          </div>

          {canonicalLatestRecipes.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {canonicalLatestRecipes.map((recipe) => (
                <Link
                  key={recipe.id}
                  href={`/recipes/${recipe.slug}`}
                  className="group flex min-w-0 overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_8px_30px_rgba(17,24,39,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="h-28 w-28 shrink-0 overflow-hidden bg-gray-100 sm:h-32 sm:w-32">
                    <RecipeImage src={recipe.image} alt={recipe.title} width={128} height={128} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0 p-4">
                    {recipe.category && <p className="text-xs font-semibold text-orange-600">{recipe.category.name}</p>}
                    <h3 className="mt-1 line-clamp-2 text-base font-bold text-gray-900 group-hover:text-orange-600 sm:text-lg">{recipe.title}</h3>
                    {recipe.description && <p className="mt-2 line-clamp-2 text-sm text-gray-600">{recipe.description}</p>}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
              No recipes have been added yet.
            </div>
          )}
        </div>
      </section>

      <section id="categories" className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 md:py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-600 sm:text-sm">Explore</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:mt-2 sm:text-4xl">Popular Categories</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-600 sm:mt-4 sm:text-base">
              Browse recipes by category and find something delicious to cook.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {categories.map((category) => (
              <Link href={`/recipes?category=${category.slug}`} key={category.id} className="group rounded-2xl border border-gray-200/80 bg-white p-4 text-center shadow-[0_8px_30px_rgba(17,24,39,0.05)] transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl sm:p-8">
                <div className="text-3xl sm:text-5xl">🍽️</div>
                <h3 className="mt-3 text-sm font-bold group-hover:text-orange-600 sm:mt-5 sm:text-xl">{category.name}</h3>
                <p className="mt-1 text-xs text-gray-500 sm:mt-2 sm:text-base">Explore recipes →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
