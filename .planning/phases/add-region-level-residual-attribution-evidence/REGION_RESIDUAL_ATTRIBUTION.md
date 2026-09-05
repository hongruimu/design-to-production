# Region Residual Attribution Evidence

## Scope

This phase adds derived attribution evidence from existing Experiment 02 visual artifacts. It does not modify generated output, generated screenshots, accepted screenshots, accepted evidence, accepted baselines, or any `project-generator` implementation.

## Inputs

| Input | Path |
| --- | --- |
| Target screenshot | `examples/experiment-02-generalization-challenge/evidence/accepted/source/figma-frame.png` |
| Generated screenshot | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/screenshots/home-workflow.png` |
| Visual report | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/verification-report.json` |
| Diff image | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/diff/home-workflow.png` |
| Design IR | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/design-ir.json` |
| Derived report | `.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json` |

## Method

- Read the target and generated PNG screenshots from the existing accepted/candidate artifacts.
- Read the existing verification report for artifact identity, viewport, render scale, and pixelmatch threshold.
- Read Design IR sections and source bounds as the authoritative region boundary source.
- Map logical Design IR bounds into screenshot coordinates using the recorded render scale.
- Recompute residual pixels inside clipped region/component bounds with the same pixelmatch threshold.
- Record missing, stale, ambiguous, or unaligned bounds as `unclassified` instead of forcing ownership.

## Summary

| Metric | Value |
| --- | ---: |
| Total mismatch pixels | 17,534 |
| Attributed region mismatch pixels | 17,534 |
| Unattributed mismatch pixels | 0 |
| Regions analyzed | 10 |
| Components analyzed | 164 |
| Unclassified findings | 0 |
| Can feed capability scoring | yes, as evidence-only input |

## Top Residual Regions

| Rank | Region | Kind | Mismatch Pixels | Area Pixels | Ratio | Candidate Hint |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | Pricing (`1:22594`) | pricing | 3,648 | 331,920 | 0.01099 | Layout Stack |
| 2 | Features (`1:16053`) | feature-section | 3,432 | 425,520 | 0.00807 | Layout Stack |
| 3 | Social proof (`1:22447`) | social-proof | 2,829 | 189,360 | 0.01494 | Unclassified |
| 4 | Testimonials (`1:22569`) | testimonial | 2,475 | 154,080 | 0.01606 | Layout Stack |
| 5 | FAQ (`1:22716`) | faq | 2,174 | 221,040 | 0.00984 | Unclassified |

## Interpretation

- Region-level evidence is now available and removes the previous aggregate-only blocker for capability scoring.
- The strongest evidence concentrates in repeated/grid-like page sections: Pricing, Features, and Testimonials.
- Some high-residual sections remain `Unclassified` at the candidate-hint layer because the current heuristic intentionally does not force capability ownership for section kinds without a defined mapping.
- Component-level evidence is available for bounded text, button, and asset records; it remains supporting evidence, not a root-cause proof.

## Allowed Claims

- Region/component-level residual attribution evidence is produced from existing visual artifacts.
- The report can be used as an evidence-only input for a later governed capability scoring or selection change.

## Forbidden Claims

- Do not claim generated output changed or improved.
- Do not claim stable mismatch reduction.
- Do not claim Layout Stack, Typography, Responsive Constraints, or any other capability is selected, implemented, promoted, or globally improved.
- Do not claim accepted baseline replacement is justified.
- Do not use this derived report as Visual Diff Hard Gate proof for a future output-affecting generator change.

## Next Safe Use

Use this report in the next governed capability-selection change to compare residual concentration by region and candidate hint. If that change selects a generator capability, it must still require fresh generated output, browser render, and visual diff evidence before implementation completion or promotion claims.
