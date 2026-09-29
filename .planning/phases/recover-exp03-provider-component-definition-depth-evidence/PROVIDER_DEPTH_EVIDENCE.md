# Provider Depth Evidence

## Scope

- Change: `recover-exp03-provider-component-definition-depth-evidence`
- Work mode: `implementation-iteration`
- Current safe point: `provider-depth-evidence-recovered`
- Boundary: source-adapter/design-understanding evidence only.
- Forbidden: `packages/project-generator/**`, generated pages, screenshots, visual diffs, accepted baselines, thresholds, visual improvement claims, fallback reduction claims, promotion, or baseline replacement.

## Provider Probe Result: 2026-09-29

- `component-definitions HTTP 200`
- `direct-sections HTTP 200`
- Component definitions requested: 10
- Component definitions recovered: 10
- Direct nodes requested: 10
- Direct nodes recovered: 10
- Total recovered nodes: 20/20
- Total descendants recovered: 854
- Total text descendants recovered: 180
- Blockers after valid-token probe: 0

## Family Coverage

| Family | Total | Recovered | Partially recovered | Provider blocked | Still unavailable | Unclassified |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| hero | 3 | 3 | 0 | 0 | 0 | 0 |
| feature | 1 | 1 | 0 | 0 | 0 | 0 |
| cta | 3 | 3 | 0 | 0 | 0 | 0 |
| faq | 3 | 3 | 0 | 0 | 0 | 0 |
| repeated-content | 4 | 4 | 0 | 0 | 0 | 0 |
| other | 6 | 6 | 0 | 0 | 0 | 0 |

## Decision

- Provider-backed component-definition and direct-node-depth evidence is recoverable for the probed Experiment 03 nodes.
- This proves the previous empty/shallow source evidence was at least partly an artifact selection/depth issue, not an unrecoverable design limitation.
- Raw provider JSON is not committed here because it is large; the committed evidence is the deterministic summary and reusable package seam.
- Next safe work should integrate provider-depth fetching into the Experiment 03 source-preparation/source-consumption workflow or create scoped source artifacts before downstream generator work.

## Allowed Claims

- Provider-depth evidence is recoverable for the probed component definitions and direct sections.
- Source-adapters and design-understanding now expose reusable summarization seams for provider-depth evidence.

## Forbidden Claims

- No visual mismatch improvement is claimed.
- No raster fallback reduction is claimed.
- No downstream generator readiness is claimed.
- No generator promotion is claimed.
- No accepted baseline replacement is claimed.
- No final broad Experiment 03 acceptance or global generator improvement is claimed.
