import assert from "node:assert/strict";
import { serializeRecipeForCookbook } from "../lib/recipe-github-serializer.mjs";

const valid = {
  githubId: 9001,
  title: "Test Curry",
  description: "A test recipe.",
  category: { name: "Indian" },
  time: "Prep: 10 min | Cooking: 20 min",
  difficulty: "Medium",
  servings: 4,
  yieldLabel: null,
  image: "/cookbook/images/indian/test-curry.jpg",
  ingredientSections: [{ title: "For the curry", items: ["1 tbsp oil", "2 tomatoes"] }],
  instructionSections: [{ title: "Cook", steps: ["Heat the oil.", "Add tomatoes and simmer."] }],
  chefTips: ["Taste before serving."],
  servingSuggestions: { items: ["Serve with rice."] },
};

const result = serializeRecipeForCookbook(valid);
assert.equal(result.id, 9001);
assert.equal(result.category, "Indian");
assert.equal(result.ingredients[0].items[0], "1 tbsp oil");
assert.equal(result.instruction[0].steps.length, 2);
assert.equal(result.servings, "4 servings");
assert.throws(() => serializeRecipeForCookbook({ ...valid, githubId: null }), /no verified GitHub source ID/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, image: "https://example.com/image.jpg" }), /local \/cookbook\/images/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, image: "/cookbook/images/../private.jpg" }), /safe local/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, image: "/cookbook/images/%2e%2e/private.jpg" }), /safe local/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, image: "/cookbook/images\\\\private.jpg" }), /safe local/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, time: null }), /time is missing/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, ingredientSections: [] }), /at least one section/);
assert.throws(() => serializeRecipeForCookbook({ ...valid, instructionSections: [{ title: "Empty", steps: [] }] }), /is empty/);
console.log("Recipe GitHub serializer tests passed.");
