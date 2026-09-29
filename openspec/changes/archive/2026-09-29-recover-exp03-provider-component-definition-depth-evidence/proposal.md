# Proposal: recover-exp03-provider-component-definition-depth-evidence

## Problem

The archived `recover-exp03-figma-instance-component-source-evidence` change made Experiment 03 source evidence gaps explicit: across 110 section instances, 35 are recovered, 21 are provider-blocked shallow instances, 54 are still-unavailable empty provider-returned containers, and 0 remain unclassified. Repeated content is source-backed, but Footer remains provider-blocked and Hero/Feature/CTA/FAQ remain dominated by empty provider-returned containers.

A downstream `project-generator` change would still have to infer key semantic structure from visual-region fallback screenshots unless the system first determines whether Figma provider component definitions, direct section node refresh, or related provider-backed depth evidence can recover the missing source structure.

## Change Classification

- Risk level: medium
- Change type: contract | implementation | verification
- Minimum loop applicability: Characterize the provider-blocked/still-unavailable families, Select the smallest provider-backed depth recovery seam, Contract component-definition/direct-node evidence and blocker states, Compile source-adapter/design-understanding seams only when evidence can be recovered, and Prove with provider/source-consumption evidence plus protected-scope checks.

## Affected Foundations

- Layered problem space plus `unclassified`: keeps provider-blocked shallow instances, still-unavailable empty containers, unrecoverable source gaps, and unsupported provider evidence distinct.
- Authoritative Design IR contract: only provider-backed component-definition/direct-node facts may enrich Design IR; screenshot fallback cannot be treated as semantic source evidence.
- Deterministic generator compilation seam: prepares reliable upstream facts for future generator compilation but does not change generated output in this change.
- Visual evidence and regression acceptance: not applicable because this change must not generate pages or affect output; visual/mismatch claims remain forbidden.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `archive/2026-09-22-recover-exp03-figma-instance-component-source-evidence`
- Decision status: selected
- Candidate capability: `recover-exp03-provider-component-definition-depth-evidence`
- Problem-space category: source evidence recovery / component recognition prerequisite / Design IR source traceability
- Open `unclassified` findings: none from the prior recovery run, but high-impact blocked classes remain: 21 provider-blocked shallow instances and 54 still-unavailable empty provider-returned containers.
- Evidence consumed: `.planning/phases/recover-exp03-figma-instance-component-source-evidence/SOURCE_EVIDENCE_RECOVERY.md`, Experiment 03 source-preparation/source-consumption artifacts, `docs/architecture/project-generator-system-roadmap.md`, and archived OpenSpec/GSD evidence.
- Allowed implementation claim: provider-backed component-definition/direct-node depth evidence was recovered or blockers were explicitly classified as provider-access-required, provider-response-omitted-children, component-definition-unavailable, unsupported-component-evidence, or unrecoverable-source-gap.
- Forbidden implementation claim: generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
- Promotion evidence required: a later output-affecting generator/promotion change with Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, source-drift classification, and holdout/baseline evidence.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this is a bounded upstream provider/source-understanding implementation slice required before downstream semantic generator work.
- Why other modes are excluded: it does not evaluate promotion readiness, does not update accepted baselines, and does not run isolated discovery probes for ranking candidates.
- Allowed actions: inspect current Experiment 03 recovery evidence, implement focused provider/component-definition or direct-node-depth evidence seams in `packages/source-adapters/**` and/or `packages/design-understanding/**`, add tests, refresh provider/source-consumption evidence when source artifacts or user-run token output are available, and record GSD/OpenSpec evidence.
- Forbidden actions: edit `packages/project-generator/**`, generate pages, mutate generated app output, update accepted baselines, mutate screenshots/source baselines, relax thresholds, store provider secrets, or use visual fallback screenshots as semantic evidence.
- Required evidence gates: provider/source evidence report, before/after recovery counts, targeted package tests, Experiment 03 provider/source-consumption evidence or explicit token-required blocker, protected-scope checks, OpenSpec validation/status, Agent Fabric doctor/generate, handoff checks, and `git diff --check`.
- Allowed claims: provider-backed depth evidence recovered for scoped families, or recovery blockers classified with provenance.
- Forbidden claims: visual mismatch improvement, raster fallback reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable
- Stop/split conditions: Figma token/provider access is required; component definitions are unavailable from Figma APIs; provider response omits children; scope pressure reaches `project-generator`; page generation or visual evidence becomes necessary; or broad Design IR rewrite is required.

## Goals

- Determine whether provider-backed component definitions or direct section node refresh can recover deeper source structure for provider-blocked and still-unavailable Experiment 03 families.
- Preserve recovered provider-backed component-definition/direct-node facts with provenance and secret-safe metadata.
- Surface depth recovery status in Design IR/source-consumption evidence for Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks.
- Produce a clear next-slice decision: downstream generator work is allowed only if enough source evidence is recovered; otherwise classify the exact provider/source blocker.

## Non-Goals

- Do not modify `packages/project-generator/**`.
- Do not generate pages or visual evidence.
- Do not update accepted baselines, screenshots/source baselines, thresholds, or generated app output.
- Do not use screenshots or visual-region fallback as semantic source evidence.
- Do not claim visual mismatch improvement, fallback reduction, promotion, stable mismatch reduction, final broad Experiment 03 acceptance, accepted baseline replacement, or global generator improvement.

## Proposed Change

Add a provider/component-definition depth recovery contract and implementation plan for Experiment 03 source evidence. The change will use the previous recovery status as the starting point and will attempt the smallest safe upstream seam: component-definition lookup, direct node depth refresh, or explicit blocker classification. It will keep recovered facts source-backed, traceable, and separate from generated-output success.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `figma-api-source-baseline`: define provider-backed component-definition/direct-node depth recovery and blocker classification requirements.
- `figma-to-design-ir-generation-quality`: define Design IR consumption/reporting requirements for recovered depth evidence and unresolved provider blockers.

## Minimum Slice Rationale

- Why this is the smallest safe change: prior evidence already identified specific blocked classes; this slice only tries to recover or classify those upstream provider/source gaps.
- Why broader work is deferred: downstream generator changes would still be forced to infer semantics from screenshots until source evidence depth is proven or explicitly declared unrecoverable.
- What would make this change stop, split, or be re-scoped: token access requirement, provider API limitation, unrecoverable component definitions, pressure into `project-generator`, or need for visual/page output.

## Affected Projects

- Project: `source-adapters`
  - Reason: may need provider-backed component-definition/direct-node-depth retrieval and source evidence reports.
  - Boundary impact: write scope limited to `packages/source-adapters/**`.
- Project: `design-understanding`
  - Reason: may need to consume recovered depth evidence and report family-level recovery/blocker status.
  - Boundary impact: write scope limited to `packages/design-understanding/**`.

## Success Criteria

- Provider-blocked and still-unavailable sections from the previous change are characterized with current evidence.
- The smallest safe recovery seam is selected and rejected alternatives are recorded.
- If provider token access is needed, the workflow stops with an exact user-run command and records `provider-access-required` rather than falling back to screenshots.
- Recovered depth evidence or blockers are represented in source and Design IR/source-consumption evidence.
- Protected scopes remain unchanged: no `packages/project-generator/**`, generated output, accepted baselines, screenshots/source baselines, provider secrets, or visual thresholds.
- OpenSpec validation/status, Agent Fabric doctor/generate, targeted tests, source evidence workflow, handoff checks, and `git diff --check` pass or blockers are explicitly recorded.

## Issue Analysis Governance

- Required: yes
- Reason: this change exists because evidence sufficiency blocks downstream generator work and affects Semantic Coverage Gate, Raster Fallback Budget interpretation, and next-slice routing.
- Problem Type: provider source evidence depth gap / source-understanding evidence sufficiency / next-slice routing blocker
- Affected Gate: Source Evidence Gate, Semantic Coverage Gate, Raster Fallback Budget interpretation, downstream generator selection gate
- Allowed Claims: source evidence depth recovered or provider/source blockers classified.
- Forbidden Claims: generated output improvement, visual mismatch reduction, fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Visual Diff Hard Gate

- Required: no
- Reason: generated page output must not change in this source-adapter/design-understanding-only change.
- Required evidence when `yes`: N/A.
- Blocking rule: if implementation requires output-affecting `project-generator` work or visual/mismatch claims, stop and split into a later output-affecting change that must satisfy Visual Diff Hard Gate.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/project-generator-system-roadmap.md` only if the outcome changes the next real candidate.
- OpenSpec specs expected to change: `figma-api-source-baseline`, `figma-to-design-ir-generation-quality`.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: Experiment 03 source-preparation/source-consumption evidence may change; accepted baselines and visual evidence must not change.

## Open Questions

- Whether Figma API responses available through the existing source adapter can retrieve component definitions or whether a token-backed user command is required.
- Whether still-unavailable Hero/Feature/CTA/FAQ nodes are empty because the selected nodes are instances/components, provider response depth is limited, or the source design has flattened/rasterized content.
