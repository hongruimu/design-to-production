# Summary: assess-exp03-internal-component-semantics-impact-and-next-slice

## Outcome

Decision outcome: `split-required`.

Next safe candidate: `recover-exp03-figma-instance-component-source-evidence`.

## Why

The archived internal-component extraction is useful upstream progress, but it is too narrow for safe downstream `project-generator` implementation. Extracted facts concentrate in repeated Announcement/Cookie-like sections, some action labels are placeholder-like `Your Text`, internal asset classifications remain `0`, and many high-value sections still expose shallow or empty source children.

## Evidence

- 14 Experiment 03 page/viewport Design IR artifacts assessed.
- 110 sections total.
- 7 source-backed sections.
- 103 degraded/fallback-backed sections.
- 28 internal components extracted.
- 14 internal text facts extracted.
- 14 action labels exposed.
- 0 internal asset classifications.
- 75 remaining `internal component semantics unavailable` findings.

## Selected Next Candidate

`recover-exp03-figma-instance-component-source-evidence` should recover or preserve deeper Figma instance/component evidence for high-value reusable sections before another output-affecting generator slice is selected.

## Non-Claims

This assessment does not claim package implementation, generated output changes, raster fallback reduction, visual mismatch improvement, stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
