# Tasks: investigate-generated-source-drift-normalization

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; verify OpenSpec owns requirement facts, GSD owns execution evidence, and architecture docs own durable direction.
- [x] This change does not create a second interpretation of the same fact; verify drift classes reference prior residual-readiness evidence.
- [x] Forbidden behavior has a test or explicit N/A reason; for this planning/evidence change, record N/A for runtime tests and enforce no `packages/**` or `examples/**` writes.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable for this non-output investigation; if execution changes output scope, stop and re-scope.
- [x] Issue analysis governance is applied to baseline sync, evidence sufficiency, capability-effect attribution, promotion, archive, and workflow-routing issues.

## Issue Analysis Governance

- [x] Classify the driving issue as Baseline Sync Gate + Evidence Sufficiency + Capability Effect Attribution.
- [x] Map each drift class to affected gates, including baseline sync, delta, capability effect, promotion, archive, and future visual evidence.
- [x] Record observed evidence, root cause or `unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the investigation resolved.
- [x] Route durable updates to OpenSpec, GSD phase artifacts, architecture docs, or a later implementation change.

## Decision Governance

- [x] Confirm this change claims generator capability governance but does not implement an output-affecting capability.
- [x] Map semantic generated-source drift to owner stage and generator problem-space category, or record `unclassified` with blocking status.
- [x] Verify update eligibility is not treated as baseline acceptance.
- [x] Keep generated-source readiness, visual safety, visual delta, capability effect, baseline replacement, and promotion claims separate.
- [x] Confirm no prior decision is hard-coded as a universal prerequisite beyond the current proposal's explicit source decision.

## Characterize

- [x] Inventory accepted generated source and Font Metrics candidate generated source for Experiment 01 and Experiment 02.
- [x] Record changed, added, removed, and excluded files, including `.next` and `node_modules` exclusion rationale.
- [x] Classify differences into metadata/path drift, dependency lock drift, expected capability output drift, semantic unrelated drift, and `unclassified` drift.
- [x] Identify owner stage for each high-impact drift class.
- [x] Record missing or incomparable evidence with impact and exact recovery command or owner.

## Select

- [x] Decide which drift classes are eligible for `ignore`, `normalize`, `accept`, `reject`, or `split-investigation`.
- [x] Decide whether generated-source baseline sync can proceed, remains blocked, or requires tooling implementation.
- [x] Decide whether capability selection can resume after this investigation or remains blocked.
- [x] Record rejected alternatives, especially direct baseline replacement and direct output capability implementation.
- [x] Confirm stop, split, or re-scope conditions are actionable.

## Contract

- [x] Produce a generated-source drift normalization report under the GSD phase with drift inventory, taxonomy, per-class decisions, owner routing, allowed claims, forbidden claims, and next safe action.
- [x] Update the `generated-source-drift-normalization` delta spec if execution reveals missing acceptance rules.
- [x] Update the `residual-mismatch-baseline-readiness` delta spec only for reusable routing-contract changes.
- [x] Record compatibility, unsupported, degraded, or split-investigation behavior for unclassified drift.

## Implementation

- [x] Update planning artifacts and verify proposal, design, specs, and tasks stay synchronized.
- [x] Add or update GSD phase artifacts only; do not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` only if the investigation changes the next OpenSpec candidate or capability queue wording.
- [x] If future tooling is required, specify a separate implementation change rather than writing code in this change.

## Verification

- [x] Run `openspec validate investigate-generated-source-drift-normalization --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Run `git status --short -- packages examples` and verify no business-code, generated evidence, screenshot, or baseline files changed.
- [x] Verify the drift normalization report contains inventory, taxonomy, decision policy, baseline-sync outcome, owner routing, allowed claims, and forbidden claims.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, and relevant OpenSpec specs agree on the drift-normalization decision.
- [x] Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`, or regenerate them if registry changes occur.
- [x] Confirm specs, docs, GSD phase artifacts, evidence policy, and generated runtime instructions are synchronized or record accepted drift.
- [x] Confirm effect drift is absent: this is explicitly non-output, and any output-affecting follow-up is blocked on later visual evidence.
- [x] Confirm any implementation follow-up has an owner, scope, and non-overlapping write boundary.
