export const dynamic = "force-dynamic";
export const maxDuration = 60;
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "../../../../lib/prisma";
import RecipeTitleSlugFields from "./RecipeTitleSlugFields";
import ImageUrlPreview from "../ImageUrlPreview";
import { isValidRecipeImage } from "@/lib/recipe-image";
import { getCookbookImages } from "@/lib/cookbook-images";
import { scheduleRecipeGitHubSync } from "@/lib/schedule-recipe-github-sync";

async function createRecipe(formData: FormData) {
  "use server";
  await requireAdmin();

  const title = String(formData.get("title") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const ingredientsText = String(formData.get("ingredients") || "").trim();
  const instructionsText = String(formData.get("instructions") || "").trim();
  const chefTipsText = String(formData.get("chefTips") || "").trim();
  const servingSuggestionsText = String(
    formData.get("servingSuggestions") || "",
  ).trim();

  const categoryIdValue = String(formData.get("categoryId") || "");
  const prepTimeValue = String(formData.get("prepTime") || "");
  const cookTimeValue = String(formData.get("cookTime") || "");
  const servingsValue = String(formData.get("servings") || "");
  const yieldLabel = String(formData.get("yieldLabel") || "").trim();
  const time = String(formData.get("time") || "").trim();
  const difficulty = String(formData.get("difficulty") || "").trim();

  if (!title || !slug || !description || !ingredientsText || !instructionsText) {
    throw new Error(
      "Title, slug, description, ingredients, and instructions are required."
    );
  }

  const categoryId = categoryIdValue ? Number(categoryIdValue) : null;
  if (categoryId === null) throw new Error("Choose a cookbook cuisine/category.");
  const prepTime = prepTimeValue ? Number(prepTimeValue) : null;
  const cookTime = cookTimeValue ? Number(cookTimeValue) : null;
  const servings = servingsValue ? Number(servingsValue) : null;
  if (servings === null && !yieldLabel) throw new Error("Enter servings or a yield label for the cookbook source.");

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 180) {
    throw new Error("Slug must contain only lowercase letters, numbers, and hyphens.");
  }

  if (!time || time.length > 200 || !["Easy", "Medium", "Hard", "Professional"].includes(difficulty)) {
    throw new Error("A preparation/cooking time summary and valid difficulty are required for cookbook publishing.");
  }

  if (description.length > 5000 || title.length > 200 || yieldLabel.length > 120) {
    throw new Error("Title, description, or yield label is too long.");
  }

  if (!image || !image.startsWith("/cookbook/images/") || !isValidRecipeImage(image)) {
    throw new Error("Choose an image from the local cookbook image library.");
  }

  if (
    (categoryId !== null && (!Number.isInteger(categoryId) || categoryId <= 0)) ||
    (prepTime !== null && (!Number.isInteger(prepTime) || prepTime < 0)) ||
    (cookTime !== null && (!Number.isInteger(cookTime) || cookTime < 0)) ||
    (servings !== null && (!Number.isInteger(servings) || servings < 1))
  ) {
    throw new Error("Recipe numeric fields are invalid.");
  }

  const ingredients = ingredientsText
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  const instructions = instructionsText
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  const chefTips = chefTipsText
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  const servingSuggestions = servingSuggestionsText
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  if (chefTipsText.length > 3000 || servingSuggestionsText.length > 3000) {
    throw new Error("Chef tips or serving suggestions are too long.");
  }

  await prisma.$transaction(async (tx) => {
    if (categoryId !== null) {
      const category = await tx.category.findUnique({
        where: { id: categoryId },
        select: { id: true },
      });

      if (!category) {
        throw new Error("Selected category does not exist.");
      }
    }

    if (ingredients.length === 0 || instructions.length === 0) {
      throw new Error("At least one ingredient and instruction are required.");
    }

    const recipe = await tx.recipe.create({
      data: {
        title,
        slug,
        description: description || null,
        image: image || null,
        imagePath: image.startsWith("/cookbook/images/") ? image : null,
        prepTime,
        cookTime,
        servings,
        yieldLabel: yieldLabel || null,
        time,
        difficulty,
        featured: formData.get("featured") === "on",
        favorite: formData.get("favorite") === "on",
        categoryId,
        chefTips,
        servingSuggestions: { items: servingSuggestions },
      },
    });

    const ingredientSection = await tx.ingredientSection.create({
      data: {
        title: "Ingredients",
        position: 0,
        recipeId: recipe.id,
      },
    });

    await tx.ingredientItem.createMany({
      data: ingredients.map((text, index) => ({
        text,
        position: index,
        sectionId: ingredientSection.id,
      })),
    });

    const instructionSection = await tx.instructionSection.create({
      data: {
        title: "Instructions",
        position: 0,
        recipeId: recipe.id,
      },
    });

    await tx.instructionStep.createMany({
      data: instructions.map((text, index) => ({
        text,
        position: index,
        sectionId: instructionSection.id,
      })),
    });

    // Persist an immutable recipe snapshot in the same transaction as the admin save.
    const snapshot = await tx.recipe.findUniqueOrThrow({
      where: { id: recipe.id },
      include: {
        category: true,
        ingredientSections: { orderBy: { position: "asc" }, include: { items: { orderBy: { position: "asc" } } } },
        instructionSections: { orderBy: { position: "asc" }, include: { steps: { orderBy: { position: "asc" } } } },
      },
    });
    await tx.recipeGitHubSyncEvent.create({
      data: {
        recipeId: recipe.id,
        operation: "UPSERT",
        payload: JSON.parse(JSON.stringify({ version: 1, isNew: true, recipe: snapshot })),
      },
    });
  });

  await scheduleRecipeGitHubSync();
  redirect("/admin/recipes");
}

export default async function NewRecipePage() {
  await requireAdmin();
  const [categories, cookbookImages] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    getCookbookImages(),
  ]);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <Link
            href="/admin/recipes"
            className="text-sm text-gray-600 hover:text-black"
          >
            ← Back to Recipes
          </Link>

          <h1 className="mt-4 text-3xl font-bold text-gray-900">
            Add New Recipe
          </h1>

          <p className="mt-2 text-gray-600">
            Create a new recipe for your website.
          </p>
        </div>


          <div role="note" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-semibold">GitHub source synchronization</p>
            <p className="mt-1">Saving creates the recipe and queues GitHub synchronization. Once the server-side publisher is configured, the worker is triggered automatically after save; use Process next GitHub sync on Recipe Management to retry or process a queued follow-up. The source JSON changes only after the draft pull request is reviewed and merged.</p>
            <a href="https://github.com/rajmhj510-ship-it/recipe-cms/tree/main/content/cookbook/data" target="_blank" rel="noreferrer" className="mt-2 inline-block font-semibold underline">Open the GitHub cookbook source</a>
            <p className="mt-1">A source ID is assigned safely by the publisher, not from the database recipe ID.</p>
          </div>
        <form
          action={createRecipe}
          className="space-y-6 rounded-xl bg-white p-8 shadow-sm"
        >
          <RecipeTitleSlugFields />

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Describe the recipe..."
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              name="categoryId"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
              defaultValue=""
              required
            >
              <option value="">Select a category</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Prep Time (minutes)
              </label>
              <input
                type="number"
                name="prepTime"
                min="0"
                placeholder="15"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Cook Time (minutes)
              </label>
              <input
                type="number"
                name="cookTime"
                min="0"
                placeholder="30"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Servings
              </label>
              <input
                type="number"
                name="servings"
                min="1"
                placeholder="4"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div><label className="mb-2 block text-sm font-medium text-gray-700">Difficulty</label><select name="difficulty" required defaultValue="Medium" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"><option value="Easy">Easy</option><option value="Medium">Medium</option><option value="Hard">Hard</option><option value="Professional">Professional</option></select></div>
            <div><label className="mb-2 block text-sm font-medium text-gray-700">Time summary</label><input type="text" name="time" required maxLength={200} placeholder="Prep: 15 min | Cooking: 30 min" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black" /></div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Yield label (optional)</label>
            <input type="text" name="yieldLabel" maxLength={120} placeholder="Makes 6 medium parathas" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black" />
            <p className="mt-1 text-sm text-gray-500">Use for item counts or batch yields that are not a serving count.</p>
          </div>
          <ImageUrlPreview defaultValue="" cookbookImages={cookbookImages} />

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Ingredients
            </label>
            <p className="mb-2 text-sm text-gray-500">
              Enter one ingredient per line.
            </p>
            <textarea
              name="ingredients"
              rows={8}
              placeholder={"1 cup flour\n2 eggs\n1/2 cup milk"}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Instructions
            </label>
            <p className="mb-2 text-sm text-gray-500">
              Enter one instruction step per line.
            </p>
            <textarea
              name="instructions"
              rows={8}
              placeholder={
                "Prepare the ingredients.\nCook according to the recipe.\nServe and enjoy."
              }
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Chef Tips (optional)
            </label>
            <p className="mb-2 text-sm text-gray-500">
              Enter one tip per line. These appear in a Chef Tips section on the recipe page.
            </p>
            <textarea
              name="chefTips"
              rows={4}
              placeholder={"Use fresh ingredients.\nTaste and adjust seasoning."}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Serving Suggestions (optional)
            </label>
            <p className="mb-2 text-sm text-gray-500">
              Enter one suggestion per line.
            </p>
            <textarea
              name="servingSuggestions"
              rows={4}
              placeholder={"Serve with a fresh salad.\nGarnish with chopped herbs."}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div className="flex gap-8">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="featured"
                className="h-4 w-4"
              />
              <span className="text-sm font-medium text-gray-700">
                Featured recipe
              </span>
            </label>

            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="favorite"
                className="h-4 w-4"
              />
              <span className="text-sm font-medium text-gray-700">
                Favorite recipe
              </span>
            </label>
          </div>

          <div className="flex gap-3 border-t pt-6">
            <button
              type="submit"
              className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
            >
              Save Recipe
            </button>

            <Link
              href="/admin/recipes"
              className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
