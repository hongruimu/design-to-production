# Summary: attribute-experiment-03-residual-mismatch-after-nested-content

## Result

- Completed a planning-only residual attribution pass after nested-content recovery.
- Selected outcome: `split-upstream-downstream`.
- Next recommended implementation slice: source-backed high-residual empty section visual-region fallback for Experiment 03.
- No `packages/**`, generated output, accepted baselines, screenshots, provider artifacts, or probe outputs were intentionally changed by this phase.

## Why

- Nested-content recovery increased content coverage but did not materially change the visual matrix.
- Current visual loss is dominated by empty high-residual sections: feature grids, CTA, hero, FAQ/footer-like regions, and ambiguous editorial/main sections.
- Current source/Design IR facts are too shallow for a safe semantic component compiler as the immediate next step.

## Next

Initialize a follow-up implementation change such as `add-experiment-03-section-visual-region-fallback`.

That follow-up must remain bounded, source-backed, and auditable: no full-page screenshot substitution, no accepted baseline replacement, no promotion, and no stable mismatch-reduction claim without fresh Visual Diff Hard Gate evidence.
