function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value).sort().map((key) => [key, stable(value[key])]),
    );
  }
  return value;
}

function same(left, right) {
  return JSON.stringify(stable(left ?? null)) === JSON.stringify(stable(right ?? null));
}

function cleanSections(sections, childKey) {
  if (!Array.isArray(sections)) return [];
  return sections.map((section) => ({
    title: String(section?.title ?? "").trim(),
    items: Array.isArray(section?.[childKey])
      ? section[childKey].map((item) => String(item ?? "").trim()).filter(Boolean)
      : [],
  }));
}

function sourceYield(servings) {
  if (Number.isInteger(servings) && servings > 0) {
    return { servings, yieldLabel: null };
  }
  if (typeof servings !== "string" || !servings.trim()) {
    return { servings: null, yieldLabel: null };
  }
  const value = servings.trim();
  const numeric = value.match(/^(?:servings?|serves)\s*:?\s*(\d+)$/i)
    ?? value.match(/^(\d+)\s+(?:portions?|servings?)$/i);
  if (numeric) return { servings: Number(numeric[1]), yieldLabel: null };
  return {
    servings: null,
    yieldLabel: value.replace(/^(?:yield|makes|servings?|serves)\s*:?\s*/i, "").trim() || null,
  };
}

export function buildCookbookContentSyncPlan(databaseRows, sourceRecords) {
  const sourceById = new Map();
  for (const source of sourceRecords) {
    if (!Number.isInteger(source.id)) {
      throw new Error(`Source recipe has no integer ID: ${source.file ?? source.title ?? "unknown"}`);
    }
    if (sourceById.has(source.id)) {
      throw new Error(`Duplicate source recipe ID: ${source.id}`);
    }
    sourceById.set(source.id, source);
  }

  const databaseById = new Map();
  for (const row of databaseRows) {
    if (row.githubId == null) continue;
    if (databaseById.has(row.githubId)) {
      throw new Error(`Duplicate database githubId: ${row.githubId}`);
    }
    databaseById.set(row.githubId, row);
  }

  const matched = [];
  const missingDatabase = [];
  const unmatchedDatabase = [];
  for (const source of sourceRecords) {
    const row = databaseById.get(source.id);
    if (!row) {
      missingDatabase.push({ sourceId: source.id, title: source.title, file: source.file });
      continue;
    }

    const expectedYield = sourceYield(source.servings);
    const comparisons = [
      ["title", row.title ?? null, source.title ?? null, "source-content"],
      ["description", row.description ?? null, source.description ?? null, "source-content"],
      ["category", row.category?.name ?? null, source.category ?? null, "source-content"],
      ["ingredients", cleanSections(row.ingredientSections, "items"), cleanSections(source.ingredients, "items"), "source-content"],
      ["instructions", cleanSections(row.instructionSections, "steps"), cleanSections(source.instruction, "steps"), "source-content"],
      ["servingSuggestions", row.servingSuggestions ?? null, source.servingSuggestions ?? null, "editorial-review"],
      ["chefTips", row.chefTips ?? null, source.chefTips ?? null, "editorial-review"],
      ["servings", row.servings ?? null, expectedYield.servings, "yield-review"],
      ["yieldLabel", row.yieldLabel ?? null, expectedYield.yieldLabel, "yield-review"],
    ];
    const changes = comparisons
      .filter(([, current, desired]) => !same(current, desired))
      .map(([field, current, desired, ownership]) => ({ field, ownership, current, source: desired }));

    matched.push({
      databaseId: row.id,
      sourceId: source.id,
      title: source.title,
      file: source.file,
      changes,
    });
  }

  for (const row of databaseRows) {
    if (row.githubId != null && !sourceById.has(row.githubId)) {
      unmatchedDatabase.push({
        databaseId: row.id,
        title: row.title,
        githubId: row.githubId,
        slug: row.slug,
      });
    }
  }

  const changed = matched.filter((row) => row.changes.length > 0);
  const changedFields = {};
  for (const row of changed) {
    for (const change of row.changes) {
      changedFields[change.field] = (changedFields[change.field] ?? 0) + 1;
    }
  }

  return {
    mode: "read-only-dry-run",
    databaseRecipeCount: databaseRows.length,
    sourceRecipeCount: sourceRecords.length,
    matchedCount: matched.length,
    changedRecipeCount: changed.length,
    unchangedRecipeCount: matched.length - changed.length,
    missingDatabaseCount: missingDatabase.length,
    unmatchedDatabaseCount: unmatchedDatabase.length,
    changedFields,
    matched,
    missingDatabase,
    unmatchedDatabase,
    safety: {
      writesPerformed: false,
      identityRule: "Exact githubId match only; no title or slug guessing.",
      excludedDatabaseFields: ["image", "imagePath", "prepTime", "cookTime", "timeIsEstimated", "difficulty", "time", "featured", "favorite", "slug"],
      automaticApply: false,
    },
  };
}
