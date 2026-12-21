export function normalizeRecipeIdentity(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\\s+/g, " ");
}

function sourceFilenameSlug(source) {
  return String(source.file ?? "").split("/").pop().replace(/\\.json$/i, "");
}

export function auditRecipeSourceIdentities(databaseRows, sourceRecords) {
  const sourcesBySlug = new Map();
  const sourcesById = new Map();

  for (const source of sourceRecords) {
    const slug = normalizeRecipeIdentity(sourceFilenameSlug(source));
    sourcesBySlug.set(slug, [...(sourcesBySlug.get(slug) ?? []), source]);
    sourcesById.set(String(source.id), source);
  }

  const rowsBySourceId = new Map();
  for (const row of databaseRows) {
    if (row.githubId == null) continue;
    const key = String(row.githubId);
    rowsBySourceId.set(key, [...(rowsBySourceId.get(key) ?? []), row]);
  }

  const aligned = [];
  const mismatched = [];
  const unlinked = [];
  const ambiguous = [];
  const unmatchedLinked = [];

  for (const row of databaseRows) {
    const candidates = sourcesBySlug.get(normalizeRecipeIdentity(row.slug)) ?? [];

    if (row.githubId != null && !sourcesById.has(String(row.githubId))) {
      unmatchedLinked.push({
        databaseId: row.id,
        title: row.title,
        githubId: row.githubId,
      });
    }

    if (candidates.length > 1) {
      ambiguous.push({
        databaseId: row.id,
        title: row.title,
        slug: row.slug,
        candidates: candidates.map((source) => ({
          id: source.id,
          title: source.title,
          file: source.file,
        })),
      });
      continue;
    }

    if (candidates.length !== 1) continue;
    const source = candidates[0];
    const candidate = {
      databaseId: row.id,
      title: row.title,
      slug: row.slug,
      currentGithubId: row.githubId,
      candidateGithubId: source.id,
      sourceTitle: source.title,
      sourceFile: source.file,
      currentSourceTitle: sourcesById.get(String(row.githubId))?.title ?? null,
    };

    if (row.githubId == null) {
      unlinked.push(candidate);
    } else if (String(row.githubId) === String(source.id)) {
      aligned.push(candidate);
    } else {
      const occupants = rowsBySourceId.get(String(source.id)) ?? [];
      const otherOccupants = occupants.filter((occupant) => occupant.id !== row.id);
      mismatched.push({
        ...candidate,
        targetOccupied: otherOccupants.length > 0,
        targetOccupants: otherOccupants.map((occupant) => ({
          databaseId: occupant.id,
          title: occupant.title,
          githubId: occupant.githubId,
        })),
      });
    }
  }

  const mismatchedDatabaseIds = new Set(mismatched.map((row) => row.databaseId));
  const externalTargetOccupantsById = new Map();
  for (const mismatch of mismatched) {
    for (const occupant of mismatch.targetOccupants) {
      if (mismatchedDatabaseIds.has(occupant.databaseId)) continue;
      externalTargetOccupantsById.set(occupant.databaseId, {
        ...occupant,
        slug: databaseRows.find((row) => row.id === occupant.databaseId)?.slug ?? null,
        currentSourceTitle: sourcesById.get(String(occupant.githubId))?.title ?? null,
      });
    }
  }
  const externalTargetOccupants = [...externalTargetOccupantsById.values()]
    .sort((a, b) => Number(a.databaseId) - Number(b.databaseId));

  return {
    databaseRowCount: databaseRows.length,
    sourceRecordCount: sourceRecords.length,
    linkedRowCount: databaseRows.filter((row) => row.githubId != null).length,
    aligned,
    mismatched,
    unlinked,
    ambiguous,
    unmatchedLinked,
    externalTargetOccupants,
    counts: {
      aligned: aligned.length,
      mismatched: mismatched.length,
      mismatchedTargetOccupied: mismatched.filter((row) => row.targetOccupied).length,
      mismatchedTargetFree: mismatched.filter((row) => !row.targetOccupied).length,
      unlinked: unlinked.length,
      ambiguous: ambiguous.length,
      unmatchedLinked: unmatchedLinked.length,
      externalTargetOccupants: externalTargetOccupants.length,
    },
  };
}
