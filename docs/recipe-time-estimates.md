# Recipe time estimates

The cookbook's `prepTime` and `cookTime` fields are integer minutes. When source material does not provide explicit timings, the cookbook estimator derives conservative working estimates from ingredient counts and instruction text. It excludes passive activities such as overnight soaking, marinating, proofing, chilling, resting, and draining from active preparation/cooking time where they can be recognized.

Sequential timed preparation steps are added together. Mutually exclusive methods expressed in one step, pressure-cooker/regular-pot alternatives, and separately titled cooking sections such as "Option A" and "Option B" use the longest method rather than adding alternative methods together.

These values are estimates, not tested or verified timings. The original `time` string is retained as supplied and may include passive elapsed time. Recipe records with generated values set `timeIsEstimated: true`; the public recipe detail and list views label those values as estimated.

Run `npm run cookbook:estimate-times` for a dry-run summary. Run `npm run cookbook:estimate-times -- --write` to add missing numeric values and recalculate values already marked as estimated. Existing valid numeric values without `timeIsEstimated: true` are preserved. Review the generated diff before committing.

The importer fills only missing database timing fields from cookbook JSON. It does not overwrite timing values already entered by an editor.
