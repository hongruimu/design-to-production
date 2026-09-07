# Proposal: sync-font-metrics-baseline-from-replay-candidates

## Problem

Font Metrics baseline-sync is still unresolved after dependency determinism because earlier candidates either mixed in non-Font-Metrics semantic output drift or were produced before deterministic generated runtime dependency policy existed. The new `font-metrics-baseline-candidate` replay seam produced scoped Experiment 01/02 candidates that exclude Responsive Constraints and Layout Stack output while preserving Font Metrics behavior, but those candidates have not yet been evaluated as accepted baseline replacements.

Without this change, Font Metrics remains stuck between implementation completion and baseline-sync readiness. If accepted artifacts are updated without this governed decision, the project could hide semantic generated-source drift, collapse baseline replacement into promotion, or claim stable mismatch reduction without the required evidence.

## Change Classification

- Risk level: medium
- Change type: baseline-sync + verification + evidence governance
- Minimum loop applicability: Characterize replay candidate evidence and accepted baseline scope; Select `accept`, `reject`, or `split-investigation`; Contract exact allowed writes and forbidden claims; Compile is limited to accepted artifact synchronization only if the baseline-sync decision permits it; Prove requires visual evidence, generated-source drift classification, dependency determinism checks, OpenSpec validation, Agent Fabric checks, and architecture drift review.

## Affected Foundations

- Layered problem space plus `unclassified`: baseline-sync must classify replay candidate drift as Font Metrics-related, non-blocking metadata/dependency drift, or blocking semantic/`unclassified` drift.
- Authoritative Design IR contract: replay candidates must not invent Design IR facts or reclassify design intent to justify accepted artifacts.
- Deterministic generator compilation seam: candidates must come from the explicit `font-metrics-baseline-candidate` profile, not manual generated project edits or mixed default generator output.
- Visual evidence and regression acceptance: visual evidence is a hard gate for accepted visual artifact updates, but passing visual evidence is not promotion or stable mismatch-reduction proof.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `add-font-metrics-only-baseline-candidate-replay-seam`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync
- Problem-space category: Typography / Font Metrics and Fallback
- Open `unclassified` findings: must be collected during execution from replay candidate source and visual evidence; high-impact `unclassified` drift blocks accepted baseline replacement
- Evidence consumed: `font-metrics-replay-exp01-v3`, `font-metrics-replay-exp02-v2`, archived Font Metrics implementation evidence, dependency determinism evidence, prior baseline-sync split decisions, current accepted baselines, and generated-source drift reports
- Allowed implementation claim: Font Metrics replay candidate baseline-sync decision recorded; accepted artifacts updated only if exact candidate scope is accepted
- Forbidden implementation claim: Font Metrics promotion, stable mismatch reduction, global generator improvement, accepted baseline replacement without a passing baseline-sync decision, or reuse of this result for Responsive Constraints/Layout Stack promotion
- Promotion evidence required: separate future promotion-readiness or holdout decision after baseline-sync; not part of this change

## Generator Capability Work Mode

- Mode: baseline-sync
- Why this mode: the next blocker is whether deterministic Font Metrics-only replay candidates can replace accepted baseline artifacts, not whether new generator behavior should be implemented or selected.
- Why other modes are excluded: `implementation-iteration` is excluded because `packages/**` business code must not change; `promotion-readiness` is excluded because this change is scoped to accepted baseline synchronization rather than capability promotion; `discovery-probe` is excluded because candidates already exist and are being evaluated against baseline-sync gates.
- Allowed actions: inspect replay candidate evidence, classify source drift, verify dependency determinism, verify visual evidence, decide `accept`/`reject`/`split-investigation`, update accepted artifacts only after an explicit accepted scope is recorded, and update planning/archive artifacts.
- Forbidden actions: modify `packages/**`, change default generator behavior, refresh provider artifacts without explicit user-run command output, promote Font Metrics, claim stable mismatch reduction, claim global generator improvement, or update accepted artifacts when drift remains blocking or unclassified.
- Required evidence gates: candidate provenance, generated-source drift classification, dependency determinism, visual diff hard gate for any accepted visual artifact change, protected-scope review, exact accepted artifact manifest, OpenSpec validation, Agent Fabric doctor/generation checks, and architecture drift review.
- Allowed claims: baseline-sync decision outcome; exact accepted artifact updates if accepted; no accepted artifact updates if rejected or split.
- Forbidden claims: promotion, stable mismatch reduction, global generator improvement, holdout coverage, accepted baseline replacement outside the explicit accepted scope, or readiness for all future design files.
- Output-affecting: yes if accepted generated source, screenshots, baselines, or evidence artifacts are updated; no `packages/**` output behavior may change.
- Visual Diff Hard Gate: required before any accepted visual baseline/screenshot artifact update.
- Stop/split conditions: missing replay artifacts, missing visual evidence, dependency nondeterminism, semantic unrelated drift, high-impact `unclassified` drift, provider-refresh requirement, need for `packages/**` changes, or accepted scope beyond Font Metrics.

## Goals

- Evaluate `font-metrics-replay-exp01-v3` and `font-metrics-replay-exp02-v2` as deterministic Font Metrics-only baseline-sync candidates.
- Produce a durable baseline-sync decision: `accept`, `reject`, or `split-investigation`.
- If accepted, update only the exact accepted artifacts listed in the decision manifest.
- Preserve separation between implementation completion, baseline replacement, promotion, and stable mismatch-reduction claims.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not implement new generator capability behavior.
- Do not promote Font Metrics or any other capability.
- Do not claim stable mismatch reduction, global generator improvement, or accepted baseline replacement without the scoped baseline-sync decision.
- Do not refresh Figma/provider source artifacts unless a separate provider-refresh scope or user-run command output is supplied.

## Proposed Change

Create a governed `baseline-sync` change that reviews the deterministic Font Metrics-only replay candidates against accepted baseline requirements. The change must classify generated-source drift, confirm exact generated dependency manifests, verify visual diff evidence, and decide whether any accepted artifacts may be replaced. Accepted writes are allowed only after the decision artifact names the exact files and candidate provenance.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-font-metrics-fallback`: adds a requirement for deterministic replay candidate baseline-sync evaluation before accepted Font Metrics baseline replacement.

## Minimum Slice Rationale

This is the smallest safe slice because the project already has a dedicated replay seam and candidate evidence. The change does not add generator behavior, broaden capability selection, or evaluate unrelated capabilities. If the replay candidates still contain blocking source or visual drift, the change stops with a `reject` or `split-investigation` decision instead of mutating baselines.

## Affected Projects

- `project-generator`: affected only through accepted generated artifacts and Font Metrics capability contract; no `packages/project-generator/**` implementation edits are allowed.
- `delivery-runner`: affected only as provenance for replay workflow evidence; no implementation edits are allowed.
- OpenSpec/GSD planning artifacts: updated to record the baseline-sync decision and evidence.

## Success Criteria

- OpenSpec change contains proposal, design, tasks, and delta spec for `project-generator-font-metrics-fallback`.
- GSD handoff is initialized for `sync-font-metrics-baseline-from-replay-candidates`.
- Execution path requires replay candidate evidence inspection, generated-source drift classification, dependency determinism verification, visual diff hard gate, and exact accepted artifact manifest before accepted writes.
- Claims explicitly forbid promotion, stable mismatch reduction, and global generator improvement.
- `openspec validate sync-font-metrics-baseline-from-replay-candidates --strict`, `openspec status --change sync-font-metrics-baseline-from-replay-candidates`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` pass after initialization.

## Drift Expectations

- Architecture drift: none expected; this change follows the roadmap baseline-sync lane.
- Spec drift: expected delta under `project-generator-font-metrics-fallback` only.
- Agent-read drift: none expected unless Agent Fabric generation detects stale runtime files.
- Evidence drift: execution will either reuse cited replay evidence or require fresh user-run workflow evidence before baseline-sync completion.
- Baseline drift: allowed only if the execution decision is `accept` and exact accepted files are listed first.

## Open Questions

- None blocking for initialization. Execution must determine whether existing replay artifacts are sufficient or fresh replay commands are required.
