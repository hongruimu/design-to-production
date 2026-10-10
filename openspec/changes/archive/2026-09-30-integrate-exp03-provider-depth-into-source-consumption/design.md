# Design: integrate-exp03-provider-depth-into-source-consumption

## Goal

Create a small Experiment 03 decision milestone that determines whether recovered Figma provider-depth evidence can move Synkra source-consumption from fallback-heavy visual evidence toward source-backed semantic Design IR evidence.

The change intentionally stops before downstream generator work. Its output is a decision report, not a generated page.

## Current Evidence Baseline

- Experiment 03 visual pass is degraded because 103/110 measured sections use visual-region fallback.
- Source-consumption after internal component extraction records 110 sections, 7 source-backed sections, 103 fallback-backed sections, 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, and 75 remaining internal-component semantic unavailable findings.
- Provider instance/component recovery classified 35 sections recovered, 21 provider-blocked shallow instances, 54 still-unavailable empty provider-returned containers, and 0 unclassified.
- Provider-depth probe recovered 20/20 probed nodes, 854 descendants, and 180 text descendants from token-backed provider requests.

## Proposed Flow

1. **Provider-depth input boundary**
   - Accept provider-depth artifacts from a deterministic local path or existing summary artifact.
   - Keep token execution user-run and secret-safe.
   - Do not require committing raw provider JSON. Summaries and derived evidence may be committed when they are small and deterministic.

2. **Source-preparation integration**
   - Extend source-adapter evidence handling so provider-depth component-definition/direct-node summaries can be associated with Experiment 03 source artifacts by node id, recovered source node id, family, recovery method, and provenance.
   - Preserve missing-provider-data states instead of silently falling back to screenshots.

3. **Source-consumption integration**
   - Extend design-understanding consumption so provider-depth facts can influence section source evidence summaries, text/action/component counts, blocker classification, and family-level readiness.
   - Keep visual-region fallback as degraded evidence until source-backed semantic facts exist.

4. **Decision report**
   - Emit a report that compares pre-integration and post-integration metrics.
   - Classify the outcome as `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.
   - Update the project-generator roadmap only with the next real candidate implied by the decision.

## Scope Boundary

### Allowed

- `packages/source-adapters/**`
- `packages/design-understanding/**`
- Experiment 03 source-preparation/source-consumption artifacts and reports
- OpenSpec specs/tasks/design/proposal
- GSD phase evidence
- Architecture roadmap updates limited to the next candidate and decision summary

### Forbidden

- `packages/project-generator/**`
- Generated app source changes
- Browser screenshot, visual diff, accepted baseline, or threshold updates
- Token storage
- Large raw Figma JSON commits without explicit user approval
- Promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement claims

## Decision Metrics

The report must include, at minimum:

- total configured Experiment 03 page/viewport artifacts evaluated
- total sections evaluated
- source-backed sections before/after
- fallback-backed sections before/after
- provider-depth-backed sections before/after
- recovered descendants and text descendants consumed
- text DOM readiness before/after
- component recognition before/after
- action facts before/after
- asset classification before/after
- remaining provider-blocked, still-unavailable, unsupported, unrecoverable, and `unclassified` counts
- family-level status for Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other sections

## Go/No-Go Rules

- Choose `go-generator-slice` only if provider-depth facts are consumed into Design IR/source-consumption evidence and at least one target family gains enough source-backed text/action/component/layout facts to support a bounded downstream generator slice.
- Choose `no-go-current-route` if provider-depth artifacts are consumed but do not materially improve source-backed semantic evidence or leave the same fallback-heavy blocker profile.
- Choose `provider-data-required` if the code path is ready but the needed token-backed provider artifacts are missing, stale, invalid, or insufficient to evaluate the decision.

## Drift Controls

- The change must not convert visual-region fallback into semantic source evidence.
- The change must not use benchmark-specific special cases that depend on Experiment 03 identity rather than provider-depth evidence structure.
- The change must not weaken source-drift classification or semantic coverage requirements.
- The change must not defer the milestone decision into another generic assessment unless provider credentials or artifacts are genuinely unavailable.

## Verification

- Run targeted package tests for modified `source-adapters` and `design-understanding` modules.
- Run Experiment 03 source-consumption or the closest deterministic source evidence refresh available without generating pages.
- Run `openspec validate integrate-exp03-provider-depth-into-source-consumption --strict`.
- Run `agent-fabric doctor --target .`.
- Run `agent-fabric generate --target . --runtime all --check`.
- Record exact commands, paths, blocker states, and allowed/forbidden claims in GSD verification artifacts.
