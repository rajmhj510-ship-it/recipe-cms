import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { prisma } from "../../../lib/prisma";
import FavoriteButton from "./FavoriteButton";
import IngredientScaler from "./IngredientScaler";
import RecipeActions from "./RecipeActions";
import { COOKIE_NAME, verifyAdminSession } from "../../../lib/admin-auth";
import PublicHeader from "../../components/PublicHeader";
import PublicFooter from "../../components/PublicFooter";
import RecipeImage from "../../components/RecipeImage";
import { resolveRecipeImageUrl } from "../../../lib/recipe-image-url";

type RecipePageProps = {
  params: Promise<{ slug: string }>;
};

function normalizeRecipeSlug(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function minutesToIsoDuration(minutes: number | null): string | undefined {
  return minutes === null ? undefined : `PT${minutes}M`;
}

export async function generateMetadata({ params }: RecipePageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await prisma.recipe.findUnique({
    where: { slug },
    select: { title: true, description: true, image: true },
  });

  if (!recipe) return {};

  return {
    title: recipe.title,
    description: recipe.description || `Learn how to make ${recipe.title} with Recipe CMS.`,
    openGraph: {
      title: recipe.title,
      description: recipe.description || `Learn how to make ${recipe.title} with Recipe CMS.`,
      type: "article",
      images: [{ url: `/recipes/${slug}/social-image`, alt: recipe.title }],
    },
  };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { slug } = await params;
  const cookieStore = await cookies();
  const isAdmin = await verifyAdminSession(cookieStore.get(COOKIE_NAME)?.value);

  const recipe = await prisma.recipe.findUnique({
    where: { slug },
    include: {
      category: true,
      ingredientSections: {
        orderBy: { position: "asc" },
        include: { items: { orderBy: { position: "asc" } } },
      },
      instructionSections: {
        orderBy: { position: "asc" },
        include: { steps: { orderBy: { position: "asc" } } },
      },
    },
  });

  if (!recipe) {
    // Older imports used ASCII-only slugging and could split accented names.
    // Resolve a normalized title to the existing canonical record instead
    // of leaving a valid recipe title at a 404 URL.
    const candidates = await prisma.recipe.findMany({
      select: { title: true, slug: true, githubId: true, createdAt: true },
    });
    const matches = candidates.filter(
      (candidate) => normalizeRecipeSlug(candidate.title) === slug,
    );
    const canonical =
      matches.find((candidate) => candidate.githubId !== null) ??
      matches.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())[0];

    if (canonical) redirect(`/recipes/${canonical.slug}`);
    notFound();
  }

  if (recipe.githubId === null) {
    // Duplicate imports without a source ID should resolve to the original
    // source-linked recipe, preserving the established public URL.
    const siblings = await prisma.recipe.findMany({
      where: { title: { equals: recipe.title, mode: "insensitive" } },
      select: { slug: true, githubId: true, createdAt: true },
      orderBy: { createdAt: "asc" },
    });
    const canonical =
      siblings.find((sibling) => sibling.githubId !== null) ?? siblings[0];

    if (canonical && canonical.slug !== slug) {
      redirect(`/recipes/${canonical.slug}`);
    }
  }

  const relatedRecipes = await prisma.recipe.findMany({
    where: {
      slug: { not: recipe.slug },
      ...(recipe.categoryId ? { categoryId: recipe.categoryId } : {}),
    },
    select: { slug: true, title: true, image: true, description: true },
    orderBy: { createdAt: "desc" },
    take: 4,
  });

  const totalTime =
    recipe.prepTime !== null && recipe.cookTime !== null
      ? recipe.prepTime + recipe.cookTime
      : null;

  const yieldText = recipe.yieldLabel || (recipe.servings ? String(recipe.servings) : null);
  const recipeYieldValue = recipe.yieldLabel || (recipe.servings ? `${recipe.servings} servings` : undefined);
  const yieldHeading = recipe.yieldLabel ? "Yield" : "Servings";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rcms26.vercel.app";
  const absoluteRecipeImage = resolveRecipeImageUrl(recipe.image, siteUrl);

  const recipeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.description || undefined,
    image: absoluteRecipeImage ? [absoluteRecipeImage] : undefined,
    recipeCategory: recipe.category?.name || undefined,
    // Estimated durations are useful to readers but are not represented as verified structured data.
    prepTime: recipe.timeIsEstimated ? undefined : minutesToIsoDuration(recipe.prepTime),
    cookTime: recipe.timeIsEstimated ? undefined : minutesToIsoDuration(recipe.cookTime),
    totalTime: !recipe.timeIsEstimated && totalTime !== null ? `PT${totalTime}M` : undefined,
    recipeYield: recipeYieldValue,
    recipeIngredient: recipe.ingredientSections.flatMap((section) =>
      section.items.map((item) => item.text)
    ),
    recipeInstructions: recipe.instructionSections.flatMap((section) =>
      section.steps.map((step) => ({ "@type": "HowToStep", text: step.text }))
    ),
  };

  return (
    <>
      <PublicHeader active="recipes" />
      <main className="min-h-screen bg-gray-50 print:min-h-0 print:bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(recipeJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10 print:max-w-none print:px-0 print:py-0">
          <Link href="/recipes" className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 print:hidden">
            ← Back to Recipes
          </Link>

          <article className="mt-8 overflow-hidden rounded-3xl bg-white shadow-sm print:mt-0 print:rounded-none print:shadow-none print:overflow-visible print:[width:100%]" id="print-recipe">
            <RecipeImage src={recipe.image} alt={recipe.title} width={1600} height={1200} className="h-64 w-full object-cover sm:h-80 md:h-[28rem] print:h-[26mm] print:block print:w-full print:object-cover" />

            <div className="p-5 sm:p-8 md:p-12 print:p-[2.5mm]">
              {recipe.category && (
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-orange-600 print:text-[6.5pt]">
                  {recipe.category.name}
                </p>
              )}

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl md:text-5xl print:mt-1">
                {recipe.title}
              </h1>

              {recipe.description && (
                <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-600 print:mt-2 print:text-[7pt] print:leading-[1.1]">
                  {recipe.description}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                <FavoriteButton initialFavorite={recipe.favorite} slug={recipe.slug} canEdit={isAdmin} />
                <RecipeActions title={recipe.title} />
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3 print:hidden">
                {recipe.time?.trim() && (
                  <div className="rounded-2xl bg-orange-50 p-5">
                    <p className="text-sm font-medium text-gray-500">Time</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">{recipe.time}</p>
                  </div>
                )}
                {recipe.difficulty?.trim() && (
                  <div className="rounded-2xl bg-orange-50 p-5">
                    <p className="text-sm font-medium text-gray-500">Difficulty</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">{recipe.difficulty}</p>
                  </div>
                )}
                {recipe.prepTime !== null && (
                  <div className="rounded-2xl bg-orange-50 p-5">
                    <p className="text-sm font-medium text-gray-500">Prep Time{recipe.timeIsEstimated ? " (estimated)" : ""}</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">{recipe.prepTime} min</p>
                  </div>
                )}
                {recipe.cookTime !== null && (
                  <div className="rounded-2xl bg-orange-50 p-5">
                    <p className="text-sm font-medium text-gray-500">Cook Time{recipe.timeIsEstimated ? " (estimated)" : ""}</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">{recipe.cookTime === 0 ? "No cooking required" : recipe.cookTime + " min"}</p>
                  </div>
                )}
                {totalTime !== null && (
                  <div className="rounded-2xl bg-orange-50 p-5">
                    <p className="text-sm font-medium text-gray-500">Prep + Cook{recipe.timeIsEstimated ? " (estimated)" : ""}</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">{totalTime} min</p>
                  </div>
                )}
                {yieldText && totalTime === null && (
                  <div className="rounded-2xl bg-orange-50 p-5">
                    <p className="text-sm font-medium text-gray-500">{yieldHeading}</p>
                    <p className="mt-1 text-xl font-bold text-gray-900">{yieldText}</p>
                  </div>
                )}
              </div>

              {yieldText && totalTime !== null && (
                <p className="mt-3 text-sm text-gray-500 print:hidden">{yieldHeading}: {yieldText}</p>
              )}

              <nav aria-label="Recipe sections" className="mt-8 flex flex-wrap gap-2 border-y border-gray-100 py-4 print:hidden">
                <a href="#ingredients" className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-orange-700">Ingredients</a>
                <a href="#instructions" className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-orange-700">Instructions</a>
                {recipe.servingSuggestions && typeof recipe.servingSuggestions === "object" && (
                  <a href="#serving-suggestions" className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-orange-700">Serving Suggestions</a>
                )}
                {recipe.chefTips && Array.isArray(recipe.chefTips) && recipe.chefTips.length > 0 && (
                  <a href="#chef-tips" className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-orange-50 hover:text-orange-700">Chef Tips</a>
                )}
              </nav>

              <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-[0.8fr_1.2fr] print:hidden">
                <section id="ingredients" className="scroll-mt-24">
                  <h2 className="text-2xl font-bold text-gray-900">Ingredients</h2>
                  {recipe.servings && recipe.servings > 0 ? (
                    <IngredientScaler sections={recipe.ingredientSections} originalServings={recipe.servings} />
                  ) : (
                    <div className="mt-5 space-y-8">
                      {recipe.ingredientSections.map((section) => (
                        <div key={section.id} className="rounded-2xl bg-gray-50 p-6">
                          <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                          <ul className="mt-4 space-y-3">
                            {section.items.map((item) => (
                              <li key={item.id} className="flex gap-3 leading-7 text-gray-700">
                                <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                                <span>{item.text}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                <section id="instructions" className="scroll-mt-24">
                  <h2 className="text-2xl font-bold text-gray-900">Instructions</h2>
                  <div className="mt-5 space-y-8">
                    {recipe.instructionSections.map((section) => (
                      <div key={section.id} className="rounded-2xl bg-gray-50 p-6">
                        <h3 className="text-lg font-bold text-gray-900">{section.title}</h3>
                        <ol className="mt-4 space-y-5">
                          {section.steps.map((step, index) => (
                            <li key={step.id} className="flex gap-4 leading-7 text-gray-700">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                                {index + 1}
                              </span>
                              <span>{step.text}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="hidden print:block print:mt-2 print:w-full">
                <table className="w-full table-fixed border-collapse">
                  <thead>
                    <tr>
                      <th className="w-[38%] border-b border-gray-300 pb-1 pr-3 text-left text-[8pt] font-bold uppercase tracking-wide">Ingredients</th>
                      <th className="w-[62%] border-b border-gray-300 pb-1 pl-3 text-left text-[8pt] font-bold uppercase tracking-wide">Instructions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="align-top pr-3">
                        {recipe.ingredientSections.map((section) => (
                          <div key={section.id} className="mb-1.5">
                            <h3 className="text-[7pt] font-bold leading-tight">{section.title}</h3>
                            <ul className="mt-0.5 space-y-0">
                              {section.items.map((item) => (
                                <li key={item.id} className="text-[6.5pt] leading-[1.05]">• {item.text}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </td>
                      <td className="align-top pl-3">
                        {recipe.instructionSections.map((section) => (
                          <div key={section.id} className="mb-1.5">
                            <h3 className="text-[7pt] font-bold leading-tight">{section.title}</h3>
                            <ol className="mt-0.5 space-y-0">
                              {section.steps.map((step, index) => (
                                <li key={step.id} className="flex gap-1 text-[6.5pt] leading-[1.05]">
                                  <span className="shrink-0 font-bold">{index + 1}.</span>
                                  <span>{step.text}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        ))}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {recipe.servingSuggestions && typeof recipe.servingSuggestions === "object" && (
                <section id="serving-suggestions" className="mt-12 scroll-mt-24 rounded-2xl bg-orange-50 p-6 print:mt-2 print:rounded-none print:bg-white print:p-0">
                  <h2 className="text-2xl font-bold text-gray-900 print:text-[8.5pt]">Serving Suggestions</h2>
                  <div className="mt-4 text-gray-700 print:mt-0.5 print:text-[6.5pt] print:leading-[1.05]">
                    {Array.isArray((recipe.servingSuggestions as { items?: unknown }).items) &&
                      (recipe.servingSuggestions as { items: unknown[] }).items.map((item, index) => (
                        <p key={index} className="mb-1 print:mb-0">• {String(item)}</p>
                      ))}
                  </div>
                </section>
              )}

              <div className="sticky bottom-3 z-20 mt-8 flex justify-center gap-2 md:hidden print:hidden">
                <a href="#ingredients" className="rounded-full bg-white px-4 py-2.5 text-sm font-bold text-gray-700 shadow-lg ring-1 ring-gray-200">Ingredients</a>
                <a href="#instructions" className="rounded-full bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg">Instructions</a>
              </div>
              {recipe.chefTips && Array.isArray(recipe.chefTips) && recipe.chefTips.length > 0 && (
                <section id="chef-tips" className="mt-8 scroll-mt-24 rounded-2xl bg-gray-50 p-6 print:mt-2 print:rounded-none print:bg-white print:p-0">
                  <h2 className="text-2xl font-bold text-gray-900 print:text-[8.5pt]">Chef Tips</h2>
                  <ul className="mt-4 space-y-3 text-gray-700 print:mt-0.5 print:space-y-0 print:text-[6.5pt] print:leading-[1.05]">
                    {recipe.chefTips.map((tip, index) => (
                      <li key={index}>• {String(tip)}</li>
                    ))}
                  </ul>
                </section>
              )}


              {relatedRecipes.length > 0 && (
                <section className="mt-12 border-t border-gray-100 pt-10 print:hidden">
                  <h2 className="text-2xl font-bold text-gray-900">You May Also Like</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {relatedRecipes.map((related) => (
                      <Link key={related.slug} href={`/recipes/${related.slug}`} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                        <RecipeImage src={related.image} alt={related.title} width={640} height={360} className="h-36 w-full object-cover transition duration-300 group-hover:scale-[1.02]" />
                        <div className="p-4">
                          <h3 className="font-bold text-gray-900 group-hover:text-orange-700">{related.title}</h3>
                          {related.description && <p className="mt-1 line-clamp-2 text-sm text-gray-500">{related.description}</p>}
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}


            </div>
          </article>
        </div>
      </main>
      <PublicFooter />
    </>
  );
}
