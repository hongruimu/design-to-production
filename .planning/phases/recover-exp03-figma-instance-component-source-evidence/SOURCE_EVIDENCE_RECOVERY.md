# Source Evidence Recovery

## Scope

- Change: `recover-exp03-figma-instance-component-source-evidence`
- Work mode: `implementation-iteration`
- Boundary: `packages/source-adapters/**` and `packages/design-understanding/**` plus Experiment 03 source-preparation/source-consumption evidence.
- Forbidden: `packages/project-generator/**`, generated pages, screenshots, visual diffs, accepted baselines, thresholds, and visual improvement or promotion claims.

## Raw Figma Provider Evidence

- Node tree: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json`
- Focus nodes inspected: 125
- Source-backed nodes: 37
- Component-property-backed nodes: 0
- Shallow instances: 21
- Empty containers: 67
- Component references: 56
- Blocked raw nodes: 88

## Design IR Source-Consumption Evidence

- Source-consumption report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`
- Viewport targets covered: 14
- Sections summarized: 110
- Child-bearing sections: 56
- Component-property-backed sections: 0
- Shallow instance sections: 21
- Empty container sections: 54
- Text-backed sections: 28
- Asset-backed sections: 0
- Component-referenced sections: 56
- Blocker findings: 75

## Recovery States

- Recovered: 35
- Partially recovered: 0
- Provider-blocked: 21
- Still unavailable: 54
- Unclassified: 0

## Family Summary

| Family | Total | Source-backed | Property-backed | Shallow instance | Empty container | Unclassified |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| header | 14 | 7 | 0 | 7 | 0 | 0 |
| footer | 14 | 0 | 0 | 14 | 0 | 0 |
| hero | 8 | 0 | 0 | 0 | 8 | 0 |
| feature | 26 | 0 | 0 | 0 | 26 | 0 |
| cta | 12 | 0 | 0 | 0 | 12 | 0 |
| faq | 4 | 0 | 0 | 0 | 4 | 0 |
| repeated-content | 28 | 28 | 0 | 0 | 0 | 0 |
| other | 4 | 0 | 0 | 0 | 4 | 0 |

## Decision

- Current source artifacts now expose structured recovery status in Design IR coverage.
- Repeated content has source-backed evidence; Header/Footer are split between recovered header evidence and provider-blocked shallow instances; Hero/Feature/CTA/FAQ remain dominated by still-unavailable provider-returned empty containers.
- This change improves diagnosis and preserves component/source provenance, but it does not prove visual mismatch improvement or fallback retirement.
- Remaining blocked families should be handled by a follow-up provider/component-definition depth recovery or explicit unrecoverable-source-gap decision before downstream generator work.

## Allowed Claims

- Experiment 03 Design IR now records source evidence recovery summaries for covered section families.
- Provider/source-understanding blockers are classified as provider-blocked, still-unavailable, or unclassified evidence gaps.

## Forbidden Claims

- No visual mismatch improvement is claimed.
- No raster fallback reduction is claimed.
- No project-generator capability promotion is claimed.
- No accepted baseline replacement is claimed.
- No final broad Experiment 03 acceptance or global generator improvement is claimed.
