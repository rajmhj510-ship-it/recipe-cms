# Recipe time estimates

The cookbook estimator derives active preparation and cooking durations from explicit time cues in instruction steps. It does not count passive activities such as soaking, marinating, proofing, chilling, resting, or draining as active preparation or cooking time when those cues can be recognized.

Sequential timed preparation steps are added together. Mutually exclusive methods expressed in one instruction (for example, baking or frying), pressure-cooker/regular-pot alternatives, and separately titled cooking sections such as "Option A" and "Option B" are treated as alternatives rather than sequential work. The estimator uses the longer method for each recognized alternative group.

The estimator only fills missing values. Valid editor-entered prep and cook times with `timeIsEstimated: false` are preserved. Generated values are marked with `timeIsEstimated: true` and must be described as estimates, not tested or verified cooking times.

Run `npm run test:recipe-time-estimator` to exercise the timing rules. Run `npm run cookbook:estimate-times` for a dry-run scan and `npm run cookbook:estimate-times -- --write` to save missing estimates. Review any generated data diff before committing.
