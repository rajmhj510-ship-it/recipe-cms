export const maxDuration = 60;
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "../../../../../lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import ImageUrlPreview from "../../ImageUrlPreview";
import { isValidRecipeImage } from "@/lib/recipe-image";
import { getCookbookImages } from "@/lib/cookbook-images";
import { scheduleRecipeGitHubSync } from "@/lib/schedule-recipe-github-sync";

function parseRecipeSections(
  formData: FormData,
  itemField: string,
  titleField: string,
  legacyField: string,
  fallbackTitle: string,
) {
  const values = formData.getAll(itemField);
  const titles = formData.getAll(titleField);
  if (values.length === 0) {
    const legacyText = String(formData.get(legacyField) || "").trim();
    return [{
      title: fallbackTitle,
      items: legacyText.split("\n").map((item) => item.trim()).filter(Boolean),
    }];
  }
  return values.map((value, index) => ({
    title: String(titles[index] || fallbackTitle).trim() || fallbackTitle,
    items: String(value).split("\n").map((item) => item.trim()).filter(Boolean),
  }));
}

async function updateRecipe(id: number, formData: FormData) {
  "use server";
  await requireAdmin();

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid recipe ID.");
  }

  const title = String(formData.get("title") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const image = String(formData.get("image") || "").trim();
  const ingredientSections = parseRecipeSections(
    formData, "ingredientSectionItems", "ingredientSectionTitle", "ingredients", "Ingredients",
  );
  const instructionSections = parseRecipeSections(
    formData, "instructionSectionSteps", "instructionSectionTitle", "instructions", "Instructions",
  );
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

  if (!title || !slug || !description) {
    throw new Error("Title, slug, and description are required.");
  }

  const categoryId = categoryIdValue ? Number(categoryIdValue) : null;
  if (categoryId === null) throw new Error("Choose a cookbook cuisine/category.");
  const prepTime = prepTimeValue ? Number(prepTimeValue) : null;
  const cookTime = cookTimeValue ? Number(cookTimeValue) : null;
  const servings = servingsValue ? Number(servingsValue) : null;
  if (servings === null && !yieldLabel) throw new Error("Enter servings or a yield label for the cookbook source.");

  if (!/^[-a-z0-9]+$/.test(slug) || slug.length > 180) {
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

  const hasIngredients = ingredientSections.some((section) => section.items.length > 0);
  const hasInstructions = instructionSections.some((section) => section.items.length > 0);
  if (
    !hasIngredients ||
    !hasInstructions ||
    ingredientSections.some((section) => section.title.length > 120) ||
    instructionSections.some((section) => section.title.length > 120)
  ) {
    throw new Error("Add at least one ingredient and instruction, and keep section titles under 120 characters.");
  }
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

  const result = await prisma.$transaction(async (tx) => {
    const existing = await tx.recipe.findUnique({
      where: { id },
      select: { slug: true, prepTime: true, cookTime: true, githubId: true, githubSourceCreated: true },
    });

    if (!existing) {
      throw new Error("Recipe not found.");
    }

    if (categoryId !== null) {
      const category = await tx.category.findUnique({
        where: { id: categoryId },
        select: { id: true },
      });

      if (!category) {
        throw new Error("Selected category does not exist.");
      }
    }

    const timingChanged = prepTime !== existing.prepTime || cookTime !== existing.cookTime;

    await tx.recipe.update({
    where: {
      id,
    },
    data: {
      title,
      slug,
      description: description || null,
      image: image || null,
        imagePath: image.startsWith("/cookbook/images/") ? image : null,
      prepTime,
      cookTime,
      ...(timingChanged ? { timeIsEstimated: false } : {}),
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

  await tx.ingredientSection.deleteMany({ where: { recipeId: id } });
  for (const [position, section] of ingredientSections.entries()) {
    const createdSection = await tx.ingredientSection.create({
      data: { title: section.title, position, recipeId: id },
    });
    if (section.items.length > 0) {
      await tx.ingredientItem.createMany({
        data: section.items.map((text, itemPosition) => ({
          text,
          position: itemPosition,
          sectionId: createdSection.id,
        })),
      });
    }
  }

  await tx.instructionSection.deleteMany({ where: { recipeId: id } });
  for (const [position, section] of instructionSections.entries()) {
    const createdSection = await tx.instructionSection.create({
      data: { title: section.title, position, recipeId: id },
    });
    if (section.items.length > 0) {
      await tx.instructionStep.createMany({
        data: section.items.map((text, stepPosition) => ({
          text,
          position: stepPosition,
          sectionId: createdSection.id,
        })),
      });
    }
  }

    // Snapshot the complete post-save recipe before committing the outbox event.
    const snapshot = await tx.recipe.findUniqueOrThrow({
      where: { id },
      include: {
        category: true,
        ingredientSections: { orderBy: { position: "asc" }, include: { items: { orderBy: { position: "asc" } } } },
        instructionSections: { orderBy: { position: "asc" }, include: { steps: { orderBy: { position: "asc" } } } },
      },
    });
    const priorSyncEvents = await tx.recipeGitHubSyncEvent.findMany({
      where: { recipeId: id, operation: "UPSERT" },
      select: { payload: true },
    });
    const isNewSource = existing.githubId == null && !existing.githubSourceCreated &&
      priorSyncEvents.some((event) => (event.payload as { isNew?: boolean }).isNew === true);

    await tx.recipeGitHubSyncEvent.updateMany({
      where: { recipeId: id, status: { in: ["PENDING", "FAILED"] } },
      data: { status: "CANCELLED", lockedAt: null, lockedBy: null, lastError: "Superseded by a newer admin save." },
    });
    await tx.recipeGitHubSyncEvent.create({
      data: {
        recipeId: id,
        operation: "UPSERT",
        payload: JSON.parse(JSON.stringify({ version: 1, isNew: isNewSource, recipe: snapshot })),
      },
    });

    return { oldSlug: existing.slug };
  });

  revalidatePath("/");
  revalidatePath("/recipes");
  revalidatePath(`/recipes/${result.oldSlug}`);
  revalidatePath(`/recipes/${slug}`);
  await scheduleRecipeGitHubSync();
  redirect("/admin/recipes");
}

export default async function EditRecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const recipeId = Number(id);

  const recipe = await prisma.recipe.findUnique({
    where: {
      id: recipeId,
    },
    include: {
      ingredientSections: {
        orderBy: {
          position: "asc",
        },
        include: {
          items: {
            orderBy: {
              position: "asc",
            },
          },
        },
      },
      instructionSections: {
        orderBy: {
          position: "asc",
        },
        include: {
          steps: {
            orderBy: {
              position: "asc",
            },
          },
        },
      },
    },
  });

  const [categories, cookbookImages] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    getCookbookImages(),
  ]);

  if (!recipe) {
    return (
      <main className="min-h-screen bg-gray-100 p-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-gray-900">
            Recipe not found
          </h1>

          <Link
            href="/admin/recipes"
            className="mt-4 inline-block text-sm text-gray-600 hover:text-black"
          >
            ← Back to Recipes
          </Link>
        </div>
      </main>
    );
  }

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
            Edit Recipe
          </h1>

          <p className="mt-2 text-gray-600">
            Update your recipe information.
          </p>
        </div>

        <div role="note" className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">Database-only edit</p>
          <p className="mt-1">Saving updates the application database and queues GitHub synchronization. The worker is triggered automatically after save when configured; use Process next GitHub sync on Recipe Management for retries. The version-controlled recipe JSON changes only after the draft pull request is reviewed and merged.</p>
        </div>

        <form
          action={updateRecipe.bind(null, recipe.id)}
          className="space-y-6 rounded-xl bg-white p-8 shadow-sm"
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Recipe Title
            </label>

            <input
              type="text"
              name="title"
              defaultValue={recipe.title}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Slug
            </label>

            <input
              type="text"
              name="slug"
              defaultValue={recipe.slug}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              rows={4}
              defaultValue={recipe.description || ""}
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
              defaultValue={recipe.categoryId?.toString() || ""}
              required
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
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
                defaultValue={recipe.prepTime ?? ""}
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
                defaultValue={recipe.cookTime ?? ""}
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
                defaultValue={recipe.servings ?? ""}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
              />
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div><label className="mb-2 block text-sm font-medium text-gray-700">Difficulty</label><select name="difficulty" required defaultValue={recipe.difficulty || "Medium"} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"><option value="Easy">Easy</option><option value="Medium">Medium</option><option value="Hard">Hard</option><option value="Professional">Professional</option></select></div>
            <div><label className="mb-2 block text-sm font-medium text-gray-700">Time summary</label><input type="text" name="time" required maxLength={200} defaultValue={recipe.time || ""} placeholder="Prep: 15 min | Cooking: 30 min" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black" /></div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Yield label (optional)</label>
            <input type="text" name="yieldLabel" maxLength={120} defaultValue={recipe.yieldLabel ?? ""} placeholder="Makes 6 medium parathas" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black" />
            <p className="mt-1 text-sm text-gray-500">Use for item counts or batch yields that are not a serving count.</p>
          </div>
          <p className="text-sm text-gray-500">
            Changing either time value and saving marks the timings as editor-reviewed.
          </p>

          <div>
            <ImageUrlPreview
              defaultValue={recipe.imagePath || recipe.image || ""}
              cookbookImages={cookbookImages}
            />
          </div>

          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Ingredient sections</h2>
              <p className="text-sm text-gray-500">Edit each section separately. Section headings and grouping are preserved when you save.</p>
            </div>
            {recipe.ingredientSections.map((section, index) => (
              <div key={section.id} className="rounded-lg border border-gray-200 p-4">
                <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor={`ingredient-title-${section.id}`}>
                  Section {index + 1} heading
                </label>
                <input
                  id={`ingredient-title-${section.id}`}
                  name="ingredientSectionTitle"
                  defaultValue={section.title}
                  maxLength={120}
                  required
                  className="mb-3 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
                />
                <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor={`ingredient-items-${section.id}`}>
                  Ingredients (one per line)
                </label>
                <textarea
                  id={`ingredient-items-${section.id}`}
                  name="ingredientSectionItems"
                  rows={Math.max(4, Math.min(10, section.items.length + 2))}
                  defaultValue={section.items.map((item) => item.text).join("\n")}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
                />
              </div>
            ))}
          </section>

          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Instruction sections</h2>
              <p className="text-sm text-gray-500">Edit each step group separately. Section headings and order are preserved.</p>
            </div>
            {recipe.instructionSections.map((section, index) => (
              <div key={section.id} className="rounded-lg border border-gray-200 p-4">
                <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor={`instruction-title-${section.id}`}>
                  Section {index + 1} heading
                </label>
                <input
                  id={`instruction-title-${section.id}`}
                  name="instructionSectionTitle"
                  defaultValue={section.title}
                  maxLength={120}
                  required
                  className="mb-3 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
                />
                <label className="mb-2 block text-sm font-medium text-gray-700" htmlFor={`instruction-steps-${section.id}`}>
                  Steps (one per line)
                </label>
                <textarea
                  id={`instruction-steps-${section.id}`}
                  name="instructionSectionSteps"
                  rows={Math.max(4, Math.min(10, section.steps.length + 2))}
                  defaultValue={section.steps.map((step) => step.text).join("\n")}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
                />
              </div>
            ))}
          </section>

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
              defaultValue={
                Array.isArray(recipe.chefTips)
                  ? recipe.chefTips.map(String).join("\n")
                  : ""
              }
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
              defaultValue={
                recipe.servingSuggestions &&
                typeof recipe.servingSuggestions === "object" &&
                !Array.isArray(recipe.servingSuggestions) &&
                "items" in recipe.servingSuggestions &&
                Array.isArray(recipe.servingSuggestions.items)
                  ? recipe.servingSuggestions.items.map(String).join("\n")
                  : ""
              }
              placeholder={"Serve with a fresh salad.\nGarnish with chopped herbs."}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none focus:border-black"
            />
          </div>

          <div className="flex gap-8">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={recipe.featured}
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
                defaultChecked={recipe.favorite}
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
              Update Recipe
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
