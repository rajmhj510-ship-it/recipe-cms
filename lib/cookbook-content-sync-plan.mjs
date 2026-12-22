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

  const sourcesBySlug = new Map();
  for (const source of sourceRecords) {
    const slug = String(source.file ?? "").split("/").pop().replace(/\\.json$/i, "")
      .normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
    sourcesBySlug.set(slug, [...(sourcesBySlug.get(slug) ?? []), source]);
  }

  const matched = [];
  const missingDatabase = [];
  const unmatchedDatabase = [];
  const unlinkedDatabase = [];
  const unlinkedSlugCandidates = [];
  const ambiguousUnlinkedDatabase = [];
  const identityConflicts = [];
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
    if (row.githubId == null) {
      unlinkedDatabase.push({ databaseId: row.id, title: row.title, slug: row.slug });
      const slug = String(row.slug ?? "").normalize("NFKD")
        .replace(/[\\u0300-\\u036f]/g, "").toLowerCase()
        .replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
      const candidates = sourcesBySlug.get(slug) ?? [];
      if (candidates.length === 1) {
        const source = candidates[0];
        const occupants = databaseById.get(source.id);
        unlinkedSlugCandidates.push({
          databaseId: row.id,
          title: row.title,
          slug: row.slug,
          candidateSourceId: source.id,
          candidateSourceTitle: source.title,
          candidateSourceFile: source.file,
          candidateTargetOccupied: Boolean(occupants),
          candidateTargetDatabaseId: occupants?.id ?? null,
        });
      } else if (candidates.length > 1) {
        ambiguousUnlinkedDatabase.push({
          databaseId: row.id,
          title: row.title,
          slug: row.slug,
          candidates: candidates.map((source) => ({
            sourceId: source.id, title: source.title, file: source.file,
          })),
        });
      }
      continue;
    }

    if (!sourceById.has(row.githubId)) {
      unmatchedDatabase.push({
        databaseId: row.id,
        title: row.title,
        githubId: row.githubId,
        slug: row.slug,
      });
    }

    const slug = String(row.slug ?? "").normalize("NFKD")
      .replace(/[\\u0300-\\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, " ").trim().replace(/\\s+/g, " ");
    const candidates = sourcesBySlug.get(slug) ?? [];
    if (candidates.length === 1 && candidates[0].id !== row.githubId) {
      identityConflicts.push({
        databaseId: row.id,
        title: row.title,
        slug: row.slug,
        currentSourceId: row.githubId,
        candidateSourceId: candidates[0].id,
        candidateSourceTitle: candidates[0].title,
        candidateSourceFile: candidates[0].file,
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
    unlinkedDatabaseCount: unlinkedDatabase.length,
    unlinkedSlugCandidateCount: unlinkedSlugCandidates.length,
    ambiguousUnlinkedDatabaseCount: ambiguousUnlinkedDatabase.length,
    identityConflictCount: identityConflicts.length,
    changedFields,
    matched,
    missingDatabase,
    unmatchedDatabase,
    unlinkedDatabase,
    unlinkedSlugCandidates,
    ambiguousUnlinkedDatabase,
    identityConflicts,
    safety: {
      writesPerformed: false,
      identityRule: "Exact githubId match only; no title or slug guessing.",
      excludedDatabaseFields: ["image", "imagePath", "prepTime", "cookTime", "timeIsEstimated", "difficulty", "time", "featured", "favorite", "slug"],
      automaticApply: false,
      unlinkedRowsRequireManualIdentityReview: true,
      identityConflictsRequireManualReview: true,
    },
  };
}
