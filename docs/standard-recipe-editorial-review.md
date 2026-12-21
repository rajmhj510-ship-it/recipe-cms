# Standard Recipe Editorial Review Standard

## Purpose

This standard defines how cookbook records are reviewed before they are considered publication-ready. Passing JSON/schema validation is necessary but does not prove that a recipe is accurate, authentic, safe, or reproducible.

Review the source recipe JSON in `content/cookbook/data/<cuisine>/`. Do not edit production database records as part of editorial review. Proposed corrections belong in a Git branch and pull request.

## Review outcomes

Use one of these outcomes for each recipe:

- **PASS** — all critical fields are supported, internally consistent, and reproducible.
- **PASS WITH NOTES** — safe to publish, with non-blocking editorial improvements documented.
- **NEEDS EDITORIAL REVIEW** — a factual, culinary, quantity, timing, authenticity, or safety question remains unresolved.
- **BLOCKED** — essential recipe content is missing, contradictory, unsafe, or cannot be substantiated.

A recipe is not a PASS merely because it parses, has an image, or has non-empty ingredient and instruction arrays.

## Required review dimensions

| Dimension | Review questions | Blocking examples |
|---|---|---|
| Identity and classification | Is the dish name recognizable? Is cuisine/category appropriate? Is a regional or modern variation labeled honestly? | Wrong dish, misleading origin claim |
| Ingredients and quantities | Are all ingredients named clearly? Are quantities and units usable? Do quantities fit the yield and method? Are optional ingredients marked? | Missing key ingredient, implausible or contradictory quantities |
| Method and sequence | Are steps ordered? Are heat, equipment, visual cues and doneness described where needed? Can a competent home cook reproduce it? | Missing essential step, impossible sequence |
| Yield and scaling | Is serving/yield information present where needed? Do quantities appear coherent for the stated yield? | Serving count conflicts materially with ingredient quantities |
| Timing | Are preparation, active cooking, passive soaking/resting/marinating/proofing/chilling separated? Are estimates supported by explicit instructions or a reliable source? | Invented or contradictory timing presented as fact |
| Technique and authenticity | Are traditional methods and ingredients represented accurately? Are substitutions and adaptations disclosed? | Unsupported “authentic/traditional” claim or incorrect defining technique |
| Food safety | Are raw animal products, allergens, cross-contamination and safe doneness handled responsibly? | Unsafe handling or clearly unsafe doneness guidance |
| Description and metadata | Does the description match the actual ingredients and method? Are difficulty and tags defensible? | Description promises ingredients or techniques absent from recipe |
| Image and rights | Does the image depict this dish? Is it a local asset? Are provenance and usage rights known? | Unrelated image, placeholder, or unlicensed asset |
| Editorial quality | Is language clear, concise, consistent and free of unexplained jargon? | Ambiguous instructions that prevent safe/reliable execution |

## Content and JSON formatting conventions

Apply these conventions consistently to every recipe record:

- Serialize JSON as UTF-8, two-space indentation, and exactly one trailing newline. Preserve Unicode characters; do not escape them unnecessarily.
- Keep the established top-level recipe fields and the `ingredients` and `instruction` arrays. Each section must have a descriptive `title` and an array of non-empty strings in `items` or `steps`, respectively.
- Use descriptive section titles without leading step numbers (such as `Step 1 –` or `1.`) and without a trailing colon. Array order already defines the sequence.
- Use one instruction step per `steps` entry. Do not place multiple numbered steps, bullet lists, or newline-separated substeps inside one string. Keep each step as a clear, complete instruction.
- Use quantity-first ingredient formatting whenever a measurable amount is supplied (for example, `½ lime, juiced` or `1 tbsp ginger, grated`). Put optionality and preparation notes after the ingredient amount/name, not before the quantity.
- For unmeasured ingredients, use clear descriptions such as `Salt, to taste`, `Water as needed`, or `Fresh coriander, for garnish`.
- Use consistent spelling, unit symbols, spacing, temperature notation, and punctuation within each recipe. Do not change a quantity or method merely to make formatting uniform.
- Ingredient section headings should be descriptive and should not end with a colon. Do not use duplicate generic section headings when a descriptive heading is available.
- Keep non-ingredient information (for example, frying temperatures, equipment, and serving notes) in the appropriate instruction or metadata field rather than disguising it as an ingredient.

These are presentation rules, not permission to infer missing quantities, yields, timings, or techniques.

## Evidence rules

1. Prefer authoritative culinary references, established cookbooks, recognized culinary institutions, and well-documented regional sources.
2. For regional or traditional dishes, seek more than one credible source where traditions vary. Record regional variation instead of forcing a single universal version.
3. Do not treat search-result snippets, unsourced blogs, AI-generated text, or popularity as proof of authenticity.
4. A source can support a technique or ingredient, but it does not automatically validate this recipe's exact quantities or yield.
5. Record the source title, publisher/author, URL, access date, and the specific claim it supports in the review record.
6. If evidence is unavailable or contradictory, mark the item NEEDS EDITORIAL REVIEW. Do not guess.

## Quantity and method checks

- Normalize units only when conversion is unambiguous. Preserve the original value in review notes when conversion could change meaning.
- Use quantity-first ordering whenever an ingredient has a measurable amount: write `1 tbsp salt`, `250 g paneer`, or `2 medium onions`, not `salt – 1 tbsp` or `paneer 250 g`.
- For unmeasured ingredients, lead with the ingredient name and state its use clearly: `Salt, to taste`, `Neutral oil, for deep-frying`, or `Fresh coriander, for garnish`.
- Keep units beside the amount, use a consistent unit style, and place preparation details after the ingredient (for example, `1 tbsp ginger, grated`).
- State alternatives and optionality unambiguously, and ensure the method uses the same choice and amount (for example, `2 tbsp ghee or neutral oil` must not become an unlisted fat in the method).
- Distinguish weight, volume, count, and “to taste” quantities. Do not silently convert between weight and volume.
- Check that ingredient names are specific enough to buy and prepare (for example, distinguish fresh herbs from dried herbs when it matters).
- Ensure every ingredient is used in the instructions, and investigate every instruction ingredient that is absent from the ingredient list.
- Check that optional ingredients are explicitly optional in both ingredients and method.
- Identify omitted temperatures, pan sizes, equipment, resting times, and doneness cues only when they materially affect reproducibility.
- Never add a quantity, temperature, yield, or cooking duration solely to make the recipe look complete.

## Timing policy

Keep distinct concepts distinct:

- Preparation time: hands-on preparation.
- Cooking time: active cooking or baking.
- Passive time: soaking, marinating, proofing, chilling, resting, cooling or setting.
- Total elapsed time: the complete timeline, including passive time when known.

Do not count passive time as active cooking. Do not infer a duration from generic phrases such as “cook until done.” If a source provides a range, preserve it as a range. Label estimates explicitly and record their basis. Avoid publishing a precise total when the underlying stages are unknown.

## Food-safety review

Flag recipes involving raw or undercooked meat, poultry, seafood, eggs, unpasteurized dairy, fermentation, preservation, or high-risk storage for careful review. Do not invent safety temperatures. Where a numerical temperature is necessary, use current authoritative food-safety guidance appropriate to the food and jurisdiction, and cite it in the review record. Include allergen clarity where relevant, without claiming that a recipe is allergen-free unless cross-contact is controlled.

## Review record template

Create one record per reviewed recipe in the PR description or the project's approved editorial tracking location:

```yaml
recipe_id:
recipe_title:
source_file:
reviewer:
review_date:
outcome: PASS | PASS WITH NOTES | NEEDS EDITORIAL REVIEW | BLOCKED
dimensions:
  identity: PASS | REVIEW | BLOCKED
  ingredients_quantities: PASS | REVIEW | BLOCKED
  method_reproducibility: PASS | REVIEW | BLOCKED
  yield_scaling: PASS | REVIEW | BLOCKED
  timing: PASS | REVIEW | BLOCKED
  authenticity_technique: PASS | REVIEW | BLOCKED
  food_safety: PASS | REVIEW | BLOCKED
  description_metadata: PASS | REVIEW | BLOCKED
  image_rights: PASS | REVIEW | BLOCKED
findings:
  - severity: critical | major | minor | note
    field_or_step:
    issue:
    proposed_change:
    evidence:
      - title:
        publisher_or_author:
        url:
        accessed:
    confidence: high | medium | low
unresolved_questions:
```

## Change-control rules

- Preserve the original source record in Git history; make corrections on a review branch.
- Keep editorial changes separate from automatic formatting or schema repairs.
- Do not rewrite recipe content in bulk using generated text.
- Do not invent provenance, citations, quantities, timings, temperatures, or safety claims.
- Make small, reviewable batches grouped by cuisine or clearly defined recipe set.
- Run `npm run cookbook:validate` and `npm run test:cookbook-validator` after content changes.
- Review image references and run the cookbook image audit when image paths or assets change.
- Import only after editorial review and validation. Use the importer's dry-run first; never run `--apply` against production without a separately reviewed import plan.

## Definition of publication-ready

A recipe is publication-ready only when its content is complete, its method is reproducible, quantities and yield are coherent, timing is honestly represented, safety concerns are addressed, image rights are understood, evidence supports material claims, and all required automated checks pass. Automated validation and editorial approval are separate gates.
