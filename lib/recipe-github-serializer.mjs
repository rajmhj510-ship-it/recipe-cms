const REQUIRED_TEXT = ["title", "category", "time", "difficulty", "description"];

function nonEmpty(value, field) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`Recipe cannot be published: ${field} is missing.`);
  }
  return value.trim();
}

function safeImagePath(value) {
  const image = nonEmpty(value, "image");
  let decoded;
  try { decoded = decodeURIComponent(image); } catch { throw new Error("Recipe cannot be published: image path encoding is invalid."); }
  if (!image.startsWith("/cookbook/images/") || image.includes("\\") || decoded.includes("\\") ||
      decoded.split("/").some((part) => part === "." || part === "..") ||
      image.includes("?") || image.includes("#")) {
    throw new Error("Recipe cannot be published: image must use a safe local /cookbook/images/ path.");
  }
  return image;
}

function serializeSections(sections, childField, label) {
  if (!Array.isArray(sections) || sections.length === 0) {
    throw new Error(`Recipe cannot be published: ${label} must contain at least one section.`);
  }
  return sections.map((section, index) => {
    if (!section || typeof section !== "object" || Array.isArray(section)) {
      throw new Error(`Recipe cannot be published: invalid ${label} section ${index + 1}.`);
    }
    const title = nonEmpty(section.title, `${label} section ${index + 1} title`);
    if (!Array.isArray(section[childField]) || section[childField].length === 0) {
      throw new Error(`Recipe cannot be published: ${label} section ${index + 1} is empty.`);
    }
    const values = section[childField].map((item) => nonEmpty(typeof item === "string" ? item : item?.text, `${label} item`));
    return { title, [childField]: values };
  });
}

export function serializeRecipeForCookbook(snapshot) {
  if (!snapshot || typeof snapshot !== "object") throw new Error("Recipe snapshot is missing.");
  if (!Number.isSafeInteger(snapshot.githubId) || snapshot.githubId <= 0) {
    throw new Error("Recipe cannot be published: it has no verified GitHub source ID. ID allocation requires a repository-wide source scan.");
  }
  const category = snapshot.category?.name;
  for (const field of REQUIRED_TEXT) {
    nonEmpty(field === "category" ? category : snapshot[field], field);
  }
  const servings = Number.isSafeInteger(snapshot.servings) && snapshot.servings > 0
    ? `${snapshot.servings} servings`
    : nonEmpty(snapshot.yieldLabel, "servings/yield label");
  const result = {
    id: snapshot.githubId,
    title: snapshot.title.trim(),
    description: snapshot.description.trim(),
    category: category.trim(),
    time: snapshot.time.trim(),
    difficulty: snapshot.difficulty.trim(),
    servings,
    image: safeImagePath(snapshot.image),
    ingredients: serializeSections(snapshot.ingredientSections, "items", "ingredients"),
    instruction: serializeSections(snapshot.instructionSections, "steps", "instructions"),
  };
  if (snapshot.chefTips != null) {
    if (!Array.isArray(snapshot.chefTips) || snapshot.chefTips.some((tip) => typeof tip !== "string" || !tip.trim())) {
      throw new Error("Recipe cannot be published: chef tips must be non-empty strings.");
    }
    result.chefTips = snapshot.chefTips.map((tip) => tip.trim());
  }
  if (snapshot.servingSuggestions != null) {
    const suggestions = snapshot.servingSuggestions;
    if (!suggestions || typeof suggestions !== "object" || Array.isArray(suggestions) ||
        !Array.isArray(suggestions.items) || suggestions.items.some((item) => typeof item !== "string" || !item.trim())) {
      throw new Error("Recipe cannot be published: serving suggestions must contain non-empty string items.");
    }
    result.servingSuggestions = {
      title: typeof suggestions.title === "string" && suggestions.title.trim()
        ? suggestions.title.trim() : "Serving Suggestions",
      items: suggestions.items.map((item) => item.trim()),
    };
  }
  return result;
}
