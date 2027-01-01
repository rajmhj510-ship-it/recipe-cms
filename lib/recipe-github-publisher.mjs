import { serializeRecipeForCookbook } from "./recipe-github-serializer.mjs";

const API_ROOT = "https://api.github.com";

export class RecipeGitHubPublishConflict extends Error {
  constructor(message) { super(message); this.name = "RecipeGitHubPublishConflict"; }
}

function assertSafeRepository(repository) {
  if (typeof repository !== "string" || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository) || repository.includes("..")) {
    throw new RecipeGitHubPublishConflict("GitHub repository configuration is invalid.");
  }
  return repository;
}

function assertSafeSlug(slug) {
  if (typeof slug !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new RecipeGitHubPublishConflict("Recipe slug is not safe for a cookbook source path.");
  return slug;
}

function safeDataPath(value) {
  if (typeof value !== "string" || !value.startsWith("data/") || value.includes("\\") || /%2e|%2f|%5c/i.test(value)) return false;
  let decoded;
  try { decoded = decodeURIComponent(value); } catch { return false; }
  return !decoded.includes("\\") && !decoded.split("/").some((part) => part === "." || part === "..");
}

function safeCuisineIndexPath(value) {
  return typeof value === "string" &&
    /^data\/[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(value) &&
    value !== "data/index.json";
}

function parseJson(text, label) {
  try { return JSON.parse(text); } catch { throw new RecipeGitHubPublishConflict(label + " contains invalid JSON."); }
}

export async function createRecipeGitHubPullRequest({ token, repository, eventId, snapshot, isNew = false, fetchImpl = fetch }) {
  if (!token || !repository || !eventId) throw new Error("GitHub publisher configuration is incomplete.");
  assertSafeRepository(repository);
  const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  async function api(path, options = {}, allow404 = false) {
    const response = await fetchImpl(API_ROOT + path, { ...options, headers: { ...headers, ...(options.body ? { "Content-Type": "application/json" } : {}), ...(options.headers || {}) }, cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    if (allow404 && response.status === 404) return null;
    if (!response.ok) { const error = new Error("GitHub API request failed (" + response.status + ")."); error.status = response.status; throw error; }
    return body;
  }
  async function getFile(path, ref) {
    const encoded = path.split("/").map(encodeURIComponent).join("/");
    const result = await api("/repos/" + repository + "/contents/" + encoded + "?ref=" + encodeURIComponent(ref));
    if (result.type !== "file" || typeof result.content !== "string") throw new RecipeGitHubPublishConflict("Expected a text source file at " + path + ".");
    return { content: Buffer.from(result.content, "base64").toString("utf8"), sha: result.sha };
  }
  async function createBlob(content) {
    const result = await api("/repos/" + repository + "/git/blobs", { method: "POST", body: JSON.stringify({ content, encoding: "utf-8" }) });
    return result.sha;
  }
  const serialized = serializeRecipeForCookbook(snapshot);
  const slug = assertSafeSlug(snapshot.slug);
  const mainRef = await api("/repos/" + repository + "/git/ref/heads/main");
  const baseSha = mainRef.object.sha;
  const baseCommit = await api("/repos/" + repository + "/git/commits/" + baseSha);
  const baseTree = await api("/repos/" + repository + "/git/trees/" + baseCommit.tree.sha + "?recursive=1");
  if (baseTree.truncated) throw new RecipeGitHubPublishConflict("GitHub source tree was truncated; refusing an incomplete source scan.");
  const treePaths = new Set((baseTree.tree || []).filter((entry) => entry.type === "blob").map((entry) => entry.path));
  const masterFile = await getFile("content/cookbook/data/index.json", baseSha);
  const master = parseJson(masterFile.content, "Master cuisine index");
  if (!Array.isArray(master)) throw new RecipeGitHubPublishConflict("Master cuisine index must be an array.");
  const cuisineIndexes = new Map();
  const registeredCategories = new Set();
  const registeredPaths = new Set();
  for (const cuisine of master) {
    if (!cuisine || typeof cuisine.category !== "string" || !cuisine.category.trim() || !safeCuisineIndexPath(cuisine.file) || !safeDataPath(cuisine.file)) throw new RecipeGitHubPublishConflict("Master cuisine index contains an invalid entry.");
    const categoryKey = cuisine.category.trim().toLowerCase();
    const fullPath = "content/cookbook/" + cuisine.file;
    if (registeredCategories.has(categoryKey) || registeredPaths.has(fullPath)) {
      throw new RecipeGitHubPublishConflict("Master cuisine index contains a duplicate category or cuisine file path.");
    }
    registeredCategories.add(categoryKey);
    registeredPaths.add(fullPath);
  }
  for (const cuisine of master) {
    const fullPath = "content/cookbook/" + cuisine.file;
    const file = await getFile(fullPath, baseSha);
    const entries = parseJson(file.content, fullPath);
    if (!Array.isArray(entries)) throw new RecipeGitHubPublishConflict(fullPath + " must contain an array.");
    cuisineIndexes.set(fullPath, { cuisine, entries });
  }

  // Index IDs are the allocator's source of truth only if every recipe JSON
  // file is indexed exactly once. Fail closed on orphaned files, duplicate
  // IDs, duplicate paths, or index references missing from the source tree.
  const indexedRecipePaths = new Set();
  const indexedRecipeIds = new Set();
  for (const [indexPath, index] of cuisineIndexes) {
    const cuisineSlug = index.cuisine.file.split("/").pop().replace(/\.json$/i, "");
    for (const entry of index.entries) {
      if (!entry || !Number.isSafeInteger(entry.id) || entry.id <= 0 ||
          !safeDataPath(entry.file) || !entry.file.startsWith("data/" + cuisineSlug + "/") ||
          !/^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(entry.file.slice(("data/" + cuisineSlug + "/").length))) {
        throw new RecipeGitHubPublishConflict(indexPath + " contains an invalid recipe index entry.");
      }
      const recipePath = "content/cookbook/" + entry.file;
      if (indexedRecipeIds.has(entry.id)) {
        throw new RecipeGitHubPublishConflict("Cookbook source indexes contain a duplicate recipe ID.");
      }
      if (indexedRecipePaths.has(recipePath)) {
        throw new RecipeGitHubPublishConflict("Cookbook source indexes contain a duplicate recipe file path.");
      }
      if (!treePaths.has(recipePath)) {
        throw new RecipeGitHubPublishConflict("Cookbook source index references a missing recipe JSON file.");
      }
      indexedRecipeIds.add(entry.id);
      indexedRecipePaths.add(recipePath);
    }
  }
  const sourceDataJsonPaths = [...treePaths].filter((path) =>
    path.startsWith("content/cookbook/data/") &&
    /\.json$/i.test(path) &&
    path.split("/").length > 4
  );
  const sourceRecipePaths = sourceDataJsonPaths.filter((path) =>
    /^content\/cookbook\/data\/[^/]+\/[^/]+\.json$/.test(path)
  );
  if (sourceRecipePaths.length !== sourceDataJsonPaths.length ||
      sourceRecipePaths.some((path) => !indexedRecipePaths.has(path)) ||
      indexedRecipePaths.size !== sourceRecipePaths.length) {
    throw new RecipeGitHubPublishConflict("Cookbook source tree contains a recipe JSON path outside the registered cuisine layout or an orphaned/unindexed recipe file; refusing source ID allocation or publishing.");
  }
  const allMatches = [];
  for (const [indexPath, index] of cuisineIndexes) for (const entry of index.entries) if (entry.id === serialized.id) allMatches.push({ indexPath, entry });
  if (allMatches.length > 1) throw new RecipeGitHubPublishConflict("The GitHub source ID appears more than once in cuisine indexes.");
  const existing = allMatches[0] || null;
  if (isNew && existing) throw new RecipeGitHubPublishConflict("The allocated GitHub source ID is already in use.");
  if (!isNew && !existing) throw new RecipeGitHubPublishConflict("The existing GitHub source ID is missing from all cuisine indexes.");
  let oldRecipePath = null;
  if (existing) {
    if (!safeDataPath(existing.entry.file)) throw new RecipeGitHubPublishConflict("Existing cuisine index has an unsafe recipe file path.");
    const oldCuisine = cuisineIndexes.get(existing.indexPath)?.cuisine;
    if (!oldCuisine) throw new RecipeGitHubPublishConflict("Existing recipe cuisine index is not registered in the master index.");
    const oldCuisineSlug = oldCuisine.file.split("/").pop().replace(/\.json$/i, "");
    const oldRecipePrefix = "data/" + oldCuisineSlug + "/";
    const oldRecipeName = existing.entry.file.startsWith(oldRecipePrefix) ? existing.entry.file.slice(oldRecipePrefix.length) : "";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(oldRecipeName)) {
      throw new RecipeGitHubPublishConflict("Existing recipe file path does not belong to its registered cuisine index.");
    }
    oldRecipePath = "content/cookbook/" + existing.entry.file;
    if (!treePaths.has(oldRecipePath)) throw new RecipeGitHubPublishConflict("The indexed source recipe file is missing from main.");
    const oldRecipe = parseJson((await getFile(oldRecipePath, baseSha)).content, oldRecipePath);
    if (oldRecipe.id !== serialized.id) throw new RecipeGitHubPublishConflict("Existing recipe JSON ID does not match its cuisine index.");
  }
  const targetCuisine = [...cuisineIndexes.entries()].find(([, value]) => value.cuisine.category.trim().toLowerCase() === serialized.category.trim().toLowerCase());
  if (!targetCuisine) throw new RecipeGitHubPublishConflict("Recipe category is not registered in the master cuisine index.");
  const targetIndexPath = targetCuisine[0];
  const targetIndex = targetCuisine[1];
  const cuisineSlug = targetIndex.cuisine.file.split("/").pop().replace(/\.json$/i, "");
  const relativeRecipePath = "data/" + cuisineSlug + "/" + slug + ".json";
  const newRecipePath = "content/cookbook/" + relativeRecipePath;
  const publicImagePath = "public" + serialized.image;
  if (!treePaths.has(publicImagePath)) throw new RecipeGitHubPublishConflict("The selected local cookbook image does not exist in the current GitHub source tree.");
  if (newRecipePath !== oldRecipePath && treePaths.has(newRecipePath)) throw new RecipeGitHubPublishConflict("The destination recipe JSON path is already occupied.");
  const indexEntry = { id: serialized.id, title: serialized.title, category: serialized.category, file: relativeRecipePath, image: serialized.image, time: serialized.time, difficulty: serialized.difficulty, description: serialized.description, servings: serialized.servings };
  const changedIndexes = new Map();
  if (existing) {
    const oldIndex = cuisineIndexes.get(existing.indexPath);
    if (existing.indexPath === targetIndexPath) {
      const position = oldIndex.entries.findIndex((entry) => entry.id === serialized.id);
      oldIndex.entries[position] = indexEntry;
      changedIndexes.set(targetIndexPath, oldIndex.entries);
    } else {
      oldIndex.entries = oldIndex.entries.filter((entry) => entry.id !== serialized.id);
      targetIndex.entries.push(indexEntry);
      changedIndexes.set(existing.indexPath, oldIndex.entries);
      changedIndexes.set(targetIndexPath, targetIndex.entries);
    }
  } else { targetIndex.entries.push(indexEntry); changedIndexes.set(targetIndexPath, targetIndex.entries); }
  const branchName = "recipe-sync/" + String(eventId).replace(/[^a-zA-Z0-9-]/g, "-");
  const existingBranch = await api("/repos/" + repository + "/git/ref/heads/" + branchName, {}, true);
  if (existingBranch) {
    const openPulls = await api("/repos/" + repository + "/pulls?state=open&head=" + encodeURIComponent(repository.split("/")[0] + ":" + branchName));
    if (Array.isArray(openPulls) && openPulls.length === 1) {
      const pull = openPulls[0];
      if (pull.base?.ref !== "main" || pull.head?.repo?.full_name !== repository ||
          pull.head?.sha !== existingBranch.object?.sha) {
        throw new RecipeGitHubPublishConflict("The existing publishing branch pull request does not match the expected repository, base branch, or commit.");
      }
      return { branchName, pullRequestNumber: pull.number, pullRequestUrl: pull.html_url, publishedCommitSha: pull.head.sha };
    }
    throw new RecipeGitHubPublishConflict("A publishing branch exists without exactly one matching open pull request; manual review is required.");
  }
  const changedFiles = new Map();
  changedFiles.set(newRecipePath, JSON.stringify(serialized, null, 2) + "\n");
  for (const [indexPath, entries] of changedIndexes) changedFiles.set(indexPath, JSON.stringify(entries, null, 2) + "\n");
  const treeEntries = [];
  for (const [path, content] of changedFiles) treeEntries.push({ path, mode: "100644", type: "blob", sha: await createBlob(content) });
  if (oldRecipePath && oldRecipePath !== newRecipePath) treeEntries.push({ path: oldRecipePath, mode: "100644", type: "blob", sha: null });
  const newTree = await api("/repos/" + repository + "/git/trees", { method: "POST", body: JSON.stringify({ base_tree: baseCommit.tree.sha, tree: treeEntries }) });
  const commit = await api("/repos/" + repository + "/git/commits", { method: "POST", body: JSON.stringify({ message: "chore(cookbook): sync admin recipe " + serialized.id, tree: newTree.sha, parents: [baseSha] }) });
  await api("/repos/" + repository + "/git/refs", { method: "POST", body: JSON.stringify({ ref: "refs/heads/" + branchName, sha: commit.sha }) });
  const body = "Automated draft PR for outbox event " + eventId + " and cookbook recipe ID " + serialized.id + ".\n\nPlease review the recipe JSON and cuisine index changes. This PR is not auto-merged.";
  const pull = await api("/repos/" + repository + "/pulls", { method: "POST", body: JSON.stringify({ title: "Review admin recipe sync: " + serialized.title, head: branchName, base: "main", draft: true, body }) });
  return { branchName, pullRequestNumber: pull.number, pullRequestUrl: pull.html_url, publishedCommitSha: commit.sha };
}

export async function verifyRecipeGitHubSourceOnMain({ token, repository, snapshot, fetchImpl = fetch }) {
  if (!token || !repository) throw new Error("GitHub verification configuration is incomplete.");
  assertSafeRepository(repository);
  const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
  async function api(path) {
    const response = await fetchImpl(API_ROOT + path, { headers, cache: "no-store" });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 404) throw new RecipeGitHubPublishConflict("Merged source verification could not find a required GitHub resource.");
      throw new Error("GitHub verification request failed (" + response.status + ").");
    }
    return body;
  }
  async function readFile(path, ref) {
    const encoded = path.split("/").map(encodeURIComponent).join("/");
    const file = await api("/repos/" + repository + "/contents/" + encoded + "?ref=" + encodeURIComponent(ref));
    if (file.type !== "file" || typeof file.content !== "string") throw new RecipeGitHubPublishConflict("Merged source file is missing: " + path);
    try {
      return JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
    } catch {
      throw new RecipeGitHubPublishConflict("Merged source file contains invalid JSON: " + path);
    }
  }
  const expected = serializeRecipeForCookbook(snapshot);
  const main = await api("/repos/" + repository + "/git/ref/heads/main");
  const verifiedMainSha = main.object.sha;
  const commit = await api("/repos/" + repository + "/git/commits/" + verifiedMainSha);
  const tree = await api("/repos/" + repository + "/git/trees/" + commit.tree.sha + "?recursive=1");
  if (tree.truncated) throw new RecipeGitHubPublishConflict("GitHub source tree was truncated; refusing an incomplete merge verification scan.");
  const treePaths = new Set((tree.tree || []).filter((item) => item.type === "blob").map((item) => item.path));
  if (!treePaths.has("public" + expected.image)) {
    throw new RecipeGitHubPublishConflict("Merged recipe image is missing from the current GitHub source tree.");
  }
  const master = await readFile("content/cookbook/data/index.json", verifiedMainSha);
  if (!Array.isArray(master)) throw new RecipeGitHubPublishConflict("Master cuisine index is invalid after merge.");
  const matches = [];
  const registeredCategories = new Set();
  const registeredPaths = new Set();
  const cuisineIndexes = new Map();
  for (const cuisine of master) {
    if (!cuisine || typeof cuisine.category !== "string" || !cuisine.category.trim() ||
      !safeCuisineIndexPath(cuisine.file) || !safeDataPath(cuisine.file)) {
      throw new RecipeGitHubPublishConflict("Master cuisine index contains an invalid file reference.");
    }
    const categoryKey = cuisine.category.trim().toLowerCase();
    const indexPath = "content/cookbook/" + cuisine.file;
    if (registeredCategories.has(categoryKey) || registeredPaths.has(indexPath)) {
      throw new RecipeGitHubPublishConflict("Master cuisine index contains a duplicate category or cuisine file path.");
    }
    registeredCategories.add(categoryKey);
    registeredPaths.add(indexPath);
  }
  for (const cuisine of master) {
    const indexPath = "content/cookbook/" + cuisine.file;
    const entries = await readFile(indexPath, verifiedMainSha);
    if (!Array.isArray(entries)) throw new RecipeGitHubPublishConflict(indexPath + " is invalid after merge.");
    cuisineIndexes.set(indexPath, { cuisine, entries });
  }
  const indexedRecipePaths = new Set();
  const indexedRecipeIds = new Set();
  for (const [indexPath, index] of cuisineIndexes) {
    const cuisineSlug = index.cuisine.file.split("/").pop().replace(/\.json$/i, "");
    for (const item of index.entries) {
      const prefix = "data/" + cuisineSlug + "/";
      const filename = typeof item?.file === "string" && item.file.startsWith(prefix) ? item.file.slice(prefix.length) : "";
      if (!item || !Number.isSafeInteger(item.id) || item.id <= 0 || !safeDataPath(item.file) ||
          !/^[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(filename)) {
        throw new RecipeGitHubPublishConflict(indexPath + " contains an invalid recipe index entry after merge.");
      }
      const recipePath = "content/cookbook/" + item.file;
      if (indexedRecipeIds.has(item.id)) throw new RecipeGitHubPublishConflict("Cookbook source indexes contain a duplicate recipe ID after merge.");
      if (indexedRecipePaths.has(recipePath)) throw new RecipeGitHubPublishConflict("Cookbook source indexes contain a duplicate recipe file path after merge.");
      if (!treePaths.has(recipePath)) throw new RecipeGitHubPublishConflict("Cookbook source index references a missing recipe JSON file after merge.");
      indexedRecipeIds.add(item.id);
      indexedRecipePaths.add(recipePath);
      if (item.id === expected.id) matches.push({ entry: item, indexPath });
    }
  }
  const sourceDataJsonPaths = [...treePaths].filter((path) =>
    path.startsWith("content/cookbook/data/") && /\.json$/i.test(path) && path.split("/").length > 4
  );
  const sourceRecipePaths = sourceDataJsonPaths.filter((path) =>
    /^content\/cookbook\/data\/[^/]+\/[^/]+\.json$/.test(path)
  );
  if (sourceRecipePaths.length !== sourceDataJsonPaths.length ||
      sourceRecipePaths.some((path) => !indexedRecipePaths.has(path)) ||
      indexedRecipePaths.size !== sourceRecipePaths.length) {
    throw new RecipeGitHubPublishConflict("Cookbook source tree contains a recipe JSON path outside the registered cuisine layout or an orphaned/unindexed recipe file after merge.");
  }
  if (matches.length !== 1) throw new RecipeGitHubPublishConflict("Merged source ID is missing or duplicated across cuisine indexes.");
  const { entry, indexPath } = matches[0];
  const expectedCuisine = master.find((cuisine) =>
    cuisine.category.trim().toLowerCase() === expected.category.trim().toLowerCase()
  );
  if (!expectedCuisine || indexPath !== "content/cookbook/" + expectedCuisine.file) {
    throw new RecipeGitHubPublishConflict("Merged recipe is listed under the wrong cuisine index.");
  }
  const cuisineSlug = expectedCuisine.file.split("/").pop().replace(/\.json$/i, "");
  const expectedRelativePath = "data/" + cuisineSlug + "/" + assertSafeSlug(snapshot.slug) + ".json";
  if (!safeDataPath(entry.file) || entry.file !== expectedRelativePath) {
    throw new RecipeGitHubPublishConflict("Merged cuisine index contains an unsafe or unexpected recipe path.");
  }
  const expectedFields = { id: expected.id, title: expected.title, category: expected.category, image: expected.image, time: expected.time, difficulty: expected.difficulty, description: expected.description, servings: expected.servings };
  for (const [key, value] of Object.entries(expectedFields)) if (entry[key] !== value) throw new RecipeGitHubPublishConflict("Merged cuisine index field does not match the saved recipe: " + key + ".");
  const recipe = await readFile("content/cookbook/" + entry.file, verifiedMainSha);
  if (JSON.stringify(recipe) !== JSON.stringify(expected)) throw new RecipeGitHubPublishConflict("Merged recipe JSON does not exactly match the saved admin snapshot.");
  return { verified: true, mainSha: main.object.sha, sourcePath: "content/cookbook/" + entry.file };
}
