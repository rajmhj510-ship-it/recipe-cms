import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { selectCanonicalRecipes } from "@/lib/canonical-recipes";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [recipes, categories] = await Promise.all([
    prisma.recipe.findMany({
      select: {
        title: true,
        slug: true,
        githubId: true,
        updatedAt: true,
        id: true,
      },
      // Match the public listing's canonical selection order.
      orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    }),
    prisma.category.findMany({
      // Keep sitemap category URLs aligned with the public category filters.
      where: { recipes: { some: {} } },
      select: {
        slug: true,
        updatedAt: true,
      },
      orderBy: {
        updatedAt: "desc",
      },
    }),
  ]);

  const canonicalRecipes = selectCanonicalRecipes(recipes);
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://rcms26.vercel.app").replace(/\/$/, "");

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: baseUrl + "/recipes",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...categories.map((category) => ({
      url: baseUrl + "/recipes?category=" + encodeURIComponent(category.slug),
      lastModified: category.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...canonicalRecipes.map((recipe) => ({
      url: baseUrl + "/recipes/" + recipe.slug,
      lastModified: recipe.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
