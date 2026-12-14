"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";

export async function updateSelectedRecipes(formData: FormData) {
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

  if (!["feature", "unfeature", "favorite", "unfavorite"].includes(operation)) {
    throw new Error("Choose a valid bulk action.");
  }

  const enabled = operation === "feature" || operation === "favorite";
  const data = operation === "feature" || operation === "unfeature"
    ? { featured: enabled }
    : { favorite: enabled };

  const result = await prisma.recipe.updateMany({
    where: { id: { in: ids } },
    data,
  });

  revalidatePath("/");
  revalidatePath("/recipes");
  revalidatePath("/admin/recipes");

  const redirectParams = new URLSearchParams();
  const query = String(formData.get("q") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const page = Number(formData.get("page") || "1");
  if (query) redirectParams.set("q", query);
  if (category) redirectParams.set("category", category);
  if (Number.isSafeInteger(page) && page > 1) redirectParams.set("page", String(page));
  redirectParams.set("updated", String(result.count));

  redirect(`/admin/recipes/bulk?${redirectParams.toString()}`);
}
