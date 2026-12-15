# Recipe time estimates

The cookbook estimator derives active preparation and cooking durations only from explicit timed instruction cues. It does not invent durations from ingredient counts or generic cooking methods. Passive activities such as soaking, marinating, proofing, chilling, resting, and draining are excluded where their cues can be recognized; ambiguous durations without a nearby preparation or cooking cue are ignored.

Sequential timed preparation steps are added together. Mutually exclusive methods in one instruction, pressure-cooker/regular-pot alternatives, and separately titled cooking sections such as "Option A" and "Option B" are treated as alternatives rather than sequential work. The estimator uses the longer method for each recognized alternative group.

The estimator is dry-run by default. `npm run cookbook:estimate-times` reports missing values that can be filled from explicit cues. `npm run cookbook:estimate-times -- --write` fills missing values but does not overwrite valid editor-entered values. Existing values marked `timeIsEstimated: true` can be recalculated with `npm run cookbook:estimate-times -- --refresh-estimates`; add `--write` to save those changes. During refresh, unsupported generated fields are removed instead of retaining unsupported values. Review the complete diff before committing any generated data.

When cookbook JSON is re-imported, the importer refreshes database rows already marked `timeIsEstimated: true` and fills rows with no saved timing. It can also clear generated fields that no longer have reliable cues. Rows with editor-maintained timing (`timeIsEstimated: false`) are preserved unchanged.

Generated values are heuristic estimates, not tested or verified cooking times. Values marked `timeIsEstimated: true` must remain labeled as estimates in public recipe views. Editor-entered timing values without that flag are preserved.
