import "dotenv/config";
import fs from "fs";
import path from "path";
import { findDuplicateJsonKeys } from "./json-duplicate-keys.mjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

const RECIPES_DIR = path.resolve(
  process.env.COOKBOOK_DATA_DIR ?? "content/cookbook/data",
);
const IMAGE_PUBLIC_PREFIX = "/cookbook/images/";
const LEGACY_IMAGE_BASE_URL =
  "https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/";

function makeSlug(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function imageUrl(imagePath: string | undefined) {
  if (!imagePath) return undefined;

  if (/^https?:\/\//i.test(imagePath)) {
    return imagePath;
  }

  if (imagePath.startsWith(IMAGE_PUBLIC_PREFIX)) {
    return imagePath;
  }

  const normalized = imagePath.replace(/\\/g, "/").replace(/^\/+/, "");
  const publicMarker = "cookbook/images/";
  const imageMarker = "assets/images/";
  const relativePath = normalized.startsWith(imageMarker)
    ? normalized.slice(imageMarker.length)
    : normalized.startsWith(publicMarker)
      ? normalized.slice(publicMarker.length)
      : normalized;

  return (
    IMAGE_PUBLIC_PREFIX +
    relativePath.split("/").map(encodeURIComponent).join("/")
  );
}

function findJsonFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    throw new Error(
      `Cookbook data directory not found: ${dir}. Ensure content/cookbook/data was copied from recipe-cookbook.`,
    );
  }

  const results: string[] = [];

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      results.push(...findJsonFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      results.push(fullPath);
    }
  }

  return results;
}

async function main() {
  const applyChanges = process.argv.includes("--apply");
  console.log(`Starting cookbook ${applyChanges ? "IMPORT" : "DRY RUN"}...`);
  if (!applyChanges) {
    console.log("Read-only mode. Pass --apply to write recipes or migrate image URLs.");
  }

  const files = findJsonFiles(RECIPES_DIR);
  console.log(`Found ${files.length} JSON files.`);

  // A clean source rebuild must never silently reuse legacy database rows.
  // This opt-in guard is intentionally enforced only for write mode.
  if (applyChanges && process.argv.includes("--require-empty-database")) {
    const existingRecipeCount = await prisma.recipe.count();
    if (existingRecipeCount > 0) {
      throw new Error(
        `Refusing fresh cookbook import: database contains ${existingRecipeCount} recipe rows. No records were changed.`,
      );
    }
    console.log("Fresh-import safety check passed: database contains no recipe rows.");
  }

  let imported = 0;
  let updatedImages = 0;
  let skipped = 0;
  let failed = 0;
  let pendingContent = 0;
  let planned = 0;
  let plannedImageUpdates = 0;
  let updatedServings = 0;
  let plannedServingUpdates = 0;
  let updatedYieldLabels = 0;
  let plannedYieldLabelUpdates = 0;
  let linkedSourceIds = 0;
  let plannedSourceIdLinks = 0;

  for (const file of files) {
    try {
      const raw = fs.readFileSync(file, "utf8");
      const duplicateKeys = findDuplicateJsonKeys(raw);
      if (duplicateKeys.length) {
        const details = duplicateKeys.map(({ key, line }) => `"${key}" at line ${line}`).join(", ");
        throw new Error(`duplicate JSON object key(s): ${details}`);
      }
      const recipe = JSON.parse(raw);

      // Category index files contain arrays, not individual recipes.
      if (!recipe || Array.isArray(recipe) || typeof recipe !== "object") {
        skipped++;
        continue;
      }

      if (typeof recipe.title !== "string" || !recipe.title.trim()) {
        skipped++;
        continue;
      }

      const title = recipe.title.trim();
      const baseSlug = makeSlug(title);
      // The JSON filename is the stable recipe identity even when the
      // editorial display title includes a parenthetical description.
      const sourceFileSlug = makeSlug(path.basename(file, ".json"));

      if (!baseSlug || !sourceFileSlug) {
        skipped++;
        continue;
      }

      const hasIngredients = Array.isArray(recipe.ingredients) && recipe.ingredients.some(
        (section: unknown) => !!section && typeof section === "object" &&
          Array.isArray((section as { items?: unknown }).items) &&
          (section as { items: unknown[] }).items.some((item) => typeof item === "string" && item.trim()),
      );
      const hasInstructions = Array.isArray(recipe.instruction) && recipe.instruction.some(
        (section: unknown) => !!section && typeof section === "object" &&
          Array.isArray((section as { steps?: unknown }).steps) &&
          (section as { steps: unknown[] }).steps.some((step) => typeof step === "string" && step.trim()),
      );
      if (!hasIngredients || !hasInstructions) {
        pendingContent++;
        console.warn(`Needs recipe content before import: ${title} (ingredients or instructions are incomplete).`);
        continue;
      }

      const sourceId =
        typeof recipe.id === "number" ? recipe.id : undefined;

      let existing = null;

      if (sourceId !== undefined) {
        existing = await prisma.recipe.findUnique({
          where: { githubId: sourceId },
        });
      }

      // A source ID is only safe to trust while its title still identifies the
      // same recipe. Reused or stale IDs can otherwise refresh another recipe's
      // image and serving metadata. Stop for manual review instead of guessing.
      if (
        existing &&
        existing.title.trim().toLowerCase() !== title.toLowerCase() &&
        existing.slug !== sourceFileSlug &&
        !existing.slug.startsWith(`${sourceFileSlug}-`)
      ) {
        skipped++;
        console.warn(
          `Source ID/title conflict; manual review required: source ID ${sourceId} is linked to database title "${existing.title}" but the source title is "${title}".`,
        );
        continue;
      }

      if (!existing) {
        existing = await prisma.recipe.findUnique({
          where: { slug: sourceFileSlug },
        });
      }

      if (!existing && sourceFileSlug !== baseSlug) {
        existing = await prisma.recipe.findUnique({
          where: { slug: baseSlug },
        });
      }

      // Legacy rows may have a slug generated by an older, non-Unicode-aware
      // slugger. Fall back to an exact case-insensitive title only when it is
      // unique; never guess between duplicate titles.
      if (!existing) {
        const titleMatches = await prisma.recipe.findMany({
          where: { title: { equals: title, mode: "insensitive" } },
          take: 2,
        });

        if (titleMatches.length > 1) {
          skipped++;
          console.warn(
            `Ambiguous legacy title match; manual review required: ${title} (${titleMatches.length} or more records).`,
          );
          continue;
        }

        if (titleMatches.length === 1) {
          const titleMatch = titleMatches[0];
          if (
            sourceId !== undefined &&
            titleMatch.githubId !== null &&
            titleMatch.githubId !== sourceId
          ) {
            skipped++;
            console.warn(
              `Source ID conflict for legacy title match; manual review required: ${title} (database source ID ${titleMatch.githubId}, file source ID ${sourceId}).`,
            );
            continue;
          }
          existing = titleMatch;
        }
      }

      // A slug/title match is not safe when the legacy row already carries a
      // different source ID. Do not let a recipe with a reused ID refresh it.
      if (
        existing &&
        sourceId !== undefined &&
        existing.githubId !== null &&
        existing.githubId !== sourceId
      ) {
        skipped++;
        console.warn(
          `Database source ID conflict; manual review required: ${title} (database source ID ${existing.githubId}, file source ID ${sourceId}).`,
        );
        continue;
      }

      const rawYield = typeof recipe.servings === "string" && recipe.servings.trim()
        ? recipe.servings.trim()
        : undefined;
      const explicitServingMatch = rawYield?.match(/^(?:servings?|serves)\s*:?\s*(\d+)$/i)
        ?? rawYield?.match(/^(\d+)\s+(?:portions?|servings?)$/i);
      const sourceServings = Number.isInteger(recipe.servings) && recipe.servings > 0
        ? recipe.servings
        : explicitServingMatch ? Number(explicitServingMatch[1]) : undefined;
      const sourceYieldLabel = rawYield && !explicitServingMatch
        ? rawYield.replace(/^(?:yield|makes|servings?|serves)\s*:?\s*/i, "").trim() || undefined
        : undefined;

      if (existing) {
        // Older imports matched by slug but never backfilled the stable source
        // ID. Link those rows now so later imports and duplicate selection can
        // reliably identify the canonical GitHub-backed recipe.
        if (sourceId !== undefined && existing.githubId === null) {
          if (applyChanges) {
            await prisma.recipe.update({
              where: { id: existing.id },
              data: { githubId: sourceId, githubSourceCreated: true },
            });
            linkedSourceIds++;
          } else {
            plannedSourceIdLinks++;
          }
        }

        const sourceImage =
          typeof recipe.image === "string" ? recipe.image : undefined;
        const isRemoteImage = /^https?:\/\//i.test(sourceImage ?? "");
        const isLegacyCookbookImage =
          existing.image?.startsWith(LEGACY_IMAGE_BASE_URL) ?? false;
        const storedImagePath =
          typeof existing.imagePath === "string" ? existing.imagePath : undefined;
        const isImporterManagedLocalImage = Boolean(
          storedImagePath &&
            !/^https?:\/\//i.test(storedImagePath) &&
            existing.image === imageUrl(storedImagePath),
        );

        // Populate estimated durations only when the recipe has no saved timing.
        // Never overwrite values entered or corrected by an editor.
        const sourcePrepTime = Number.isInteger(recipe.prepTime) && recipe.prepTime >= 0
          ? recipe.prepTime
          : undefined;
        const sourceCookTime = Number.isInteger(recipe.cookTime) && recipe.cookTime >= 0
          ? recipe.cookTime
          : undefined;

        // Only copy explicit positive-integer yields; never infer servings from ingredients.
        if (existing.servings == null && sourceServings !== undefined) {
          if (applyChanges) {
            await prisma.recipe.update({
              where: { id: existing.id },
              data: { servings: sourceServings },
            });
            updatedServings++;
          } else {
            plannedServingUpdates++;
          }
        }
        if (existing.yieldLabel == null && sourceYieldLabel !== undefined) {
          if (applyChanges) {
            await prisma.recipe.update({
              where: { id: existing.id },
              data: { yieldLabel: sourceYieldLabel },
            });
            updatedYieldLabels++;
          } else {
            plannedYieldLabelUpdates++;
          }
        }
        if (existing.prepTime === null && existing.cookTime === null &&
            sourcePrepTime !== undefined && sourceCookTime !== undefined && applyChanges) {
          await prisma.recipe.update({
            where: { id: existing.id },
            data: {
              prepTime: sourcePrepTime,
              cookTime: sourceCookTime,
              timeIsEstimated: recipe.timeIsEstimated === true,
            },
          });
        }

        // Migrate retired-host images and importer-managed local images when
        // source content changes (for example, a corrected .webp asset).
        // Preserve editor-selected custom images that differ from imagePath.
        if (
          sourceImage &&
          !isRemoteImage &&
          (isLegacyCookbookImage || isImporterManagedLocalImage) &&
          imageUrl(sourceImage) &&
          existing.image !== imageUrl(sourceImage)
        ) {
          if (applyChanges) {
            await prisma.recipe.update({
              where: { id: existing.id },
              data: {
                image: imageUrl(sourceImage),
                imagePath: sourceImage,
              },
            });
            updatedImages++;
          } else {
            plannedImageUpdates++;
          }
        }

        skipped++;
        continue;
      }

      let slug = baseSlug;
      let counter = 2;

      while (await prisma.recipe.findUnique({ where: { slug } })) {
        slug = `${baseSlug}-${counter}`;
        counter++;
      }

      if (applyChanges) {
        await prisma.$transaction(async (tx) => {

  
            const relativeDirectory = path.relative(RECIPES_DIR, path.dirname(file));
            const cuisineDirectory = relativeDirectory.split(path.sep)[0];
            const categoryName = typeof recipe.category === "string" && recipe.category.trim()
              ? recipe.category.trim()
              : cuisineDirectory && cuisineDirectory !== "."
                ? cuisineDirectory.replace(/[-_]+/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase())
                : "Uncategorized";
            const categorySlug = makeSlug(categoryName);
  
              const category = await tx.category.upsert({
                where: { slug: categorySlug },
                update: { name: categoryName },
                create: { name: categoryName, slug: categorySlug },
              });
  
            const categoryId = category.id;
  
          const created = await tx.recipe.create({
            data: {
              ...(sourceId !== undefined &&
              !(await tx.recipe.findUnique({ where: { githubId: sourceId } }))
                ? { githubId: sourceId, githubSourceCreated: true }
                : {}),
              title,
              slug,
              description:
                typeof recipe.description === "string"
                  ? recipe.description
                  : undefined,
              servings: sourceServings,
              yieldLabel: sourceYieldLabel,
              image: imageUrl(recipe.image),
              imagePath:
                typeof recipe.image === "string" ? recipe.image : undefined,
              time:
                typeof recipe.time === "string" ? recipe.time : undefined,
              prepTime:
                Number.isInteger(recipe.prepTime) && recipe.prepTime >= 0
                  ? recipe.prepTime
                  : undefined,
              cookTime:
                Number.isInteger(recipe.cookTime) && recipe.cookTime >= 0
                  ? recipe.cookTime
                  : undefined,
              timeIsEstimated: recipe.timeIsEstimated === true,
              difficulty:
                typeof recipe.difficulty === "string"
                  ? recipe.difficulty
                  : undefined,
              categoryId,
              servingSuggestions: recipe.servingSuggestions ?? undefined,
              chefTips: recipe.chefTips ?? undefined,
            },
          });
  
          if (Array.isArray(recipe.ingredients)) {
            for (
              let sectionIndex = 0;
              sectionIndex < recipe.ingredients.length;
              sectionIndex++
            ) {
              const section = recipe.ingredients[sectionIndex];
  
              if (!section || typeof section !== "object") continue;
  
              const sectionTitle =
                typeof section.title === "string" && section.title.trim()
                  ? section.title.trim()
                  : `Ingredients ${sectionIndex + 1}`;
  
              const ingredientSection = await tx.ingredientSection.create({
                data: {
                  title: sectionTitle,
                  position: sectionIndex,
                  recipeId: created.id,
                },
              });
  
              if (Array.isArray(section.items)) {
                for (
                  let itemIndex = 0;
                  itemIndex < section.items.length;
                  itemIndex++
                ) {
                  const item = section.items[itemIndex];
                  if (typeof item !== "string" || !item.trim()) continue;
  
                  await tx.ingredientItem.create({
                    data: {
                      text: item.trim(),
                      position: itemIndex,
                      sectionId: ingredientSection.id,
                    },
                  });
                }
              }
            }
          }
  
          if (Array.isArray(recipe.instruction)) {
            for (
              let sectionIndex = 0;
              sectionIndex < recipe.instruction.length;
              sectionIndex++
            ) {
              const section = recipe.instruction[sectionIndex];
  
              if (!section || typeof section !== "object") continue;
  
              const sectionTitle =
                typeof section.title === "string" && section.title.trim()
                  ? section.title.trim()
                  : `Instructions ${sectionIndex + 1}`;
  
              const instructionSection = await tx.instructionSection.create({
                data: {
                  title: sectionTitle,
                  position: sectionIndex,
                  recipeId: created.id,
                },
              });
  
              if (Array.isArray(section.steps)) {
                for (
                  let stepIndex = 0;
                  stepIndex < section.steps.length;
                  stepIndex++
                ) {
                  const step = section.steps[stepIndex];
                  if (typeof step !== "string" || !step.trim()) continue;
  
                  await tx.instructionStep.create({
                    data: {
                      text: step.trim(),
                      position: stepIndex,
                      sectionId: instructionSection.id,
                    },
                  });
                }
              }
            }
          }
  
        });
      } else {
        planned++;
        console.log(`Would import: ${title}`);
      }

      if (applyChanges) {
        imported++;
        console.log(`Imported: ${title}`);
      }
    } catch (error) {
      console.error(`Failed: ${file}`);
      console.error(error);
      failed++;
    }
  }

  console.log("");
  console.log("Import complete!");
  console.log(`Imported: ${imported}`);
  console.log(`Existing images migrated: ${updatedImages}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
  console.log(`Pending content review: ${pendingContent}`);
  console.log(`Would import: ${planned}`);
  console.log(`Image updates planned: ${plannedImageUpdates}`);
  console.log(`Existing serving counts updated: ${updatedServings}`);
  console.log(`Serving updates planned: ${plannedServingUpdates}`);
  console.log(`Existing yield labels updated: ${updatedYieldLabels}`);
  console.log(`Yield label updates planned: ${plannedYieldLabelUpdates}`);
  console.log(`Existing source IDs linked: ${linkedSourceIds}`);
  console.log(`Source ID links planned: ${plannedSourceIdLinks}`);
  if (!applyChanges) console.log("No database changes were made.");
  if (failed > 0) process.exitCode = 1;
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
