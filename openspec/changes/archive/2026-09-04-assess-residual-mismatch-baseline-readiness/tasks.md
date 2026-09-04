# Tasks: assess-residual-mismatch-baseline-readiness

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; verify OpenSpec owns requirement facts, GSD owns execution evidence, and architecture docs own durable direction.
- [x] This change does not create a second interpretation of the same fact; verify readiness findings point back to evidence paths and prior archived decisions.
- [x] Forbidden behavior has a test or explicit N/A reason; for this planning/evidence change, record N/A for runtime tests and enforce no `packages/**` or `examples/**` writes.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant; verify Agent Fabric drift checks pass.
- [x] Completion claims are backed by fresh verification evidence in GSD `VERIFICATION.md`.
- [x] Visual diff hard gate is classified as not-applicable for this non-output assessment; if execution changes output scope, stop and re-scope before continuing.
- [x] Issue analysis governance is applied to evidence sufficiency, baseline sync, capability selection, promotion, and workflow-routing issues.

## Issue Analysis Governance

- [x] Classify the driving issue as Evidence Gap + Baseline Sync Gate + Capability Selection Gate.
- [x] Map findings to affected gates: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, and future output implementation visual evidence gate.
- [x] Record observed evidence, root cause or `unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking readiness resolved.
- [x] Route durable updates to OpenSpec specs, GSD phase artifacts, architecture docs, or a split follow-up change.

## Decision Governance

- [x] Confirm this change claims generator capability governance but does not implement an output-affecting capability.
- [x] Map each residual finding to an owner stage and one of the thirteen generator problem-space categories, or record `unclassified` with blocking/non-blocking rationale.
- [x] Verify high-impact `unclassified` findings block `ready-to-select-output-capability` until classified, scoped out, or split.
- [x] Keep visual safety, visual delta, capability effect, baseline replacement, and promotion claims separate.
- [x] Confirm no prior decision is hard-coded as a universal prerequisite beyond the current proposal's explicit source decision.

## Characterize

- [x] Inventory Experiment 01 evidence: accepted target screenshot, Font Metrics candidate generated screenshot, visual diff artifact, verification report, generated-source comparison output, viewport, threshold, command, timestamp, and artifact roots.
- [x] Inventory Experiment 02 evidence: accepted target screenshot, Font Metrics candidate generated screenshot, visual diff artifact, verification report, generated-source comparison output, viewport, threshold, command, timestamp, and artifact roots.
- [x] Record missing, stale, unavailable, or user-only evidence with impact and exact recovery command or owner.
- [x] Review Font Metrics `visual-delta-capability-effect.md`, post-Font selection `selection-report.md`, and roadmap current state.
- [x] Identify impacted project boundaries and verify no protected implementation scope is crossed.

## Select

- [x] Classify residual findings into owner stages and problem-space categories or keep them as `unclassified` blockers.
- [x] Decide generated-source baseline readiness as `accept`, `reject`, or `split-investigation`, with rationale and claim boundaries.
- [x] Refresh the candidate scorecard for Layout Stack, Responsive Constraints, Asset and Vector Handling, Token and Theme Emission, and Typography stabilization using residual evidence.
- [x] Decide final readiness: `ready-to-select-output-capability`, `no-selection`, or `split-investigation`.
- [x] Record rejected alternatives and why direct output capability implementation remains unsafe or becomes safe.

## Contract

- [x] Produce a residual mismatch and baseline-readiness report under the GSD phase with evidence inventory, attribution table, baseline readiness, scorecard, final decision, allowed claims, and forbidden claims.
- [x] Update the `residual-mismatch-baseline-readiness` delta spec if execution reveals missing acceptance rules.
- [x] Update the `generator-capability-selection-post-font-metrics` delta spec only for reusable post-Font selection-contract changes.
- [x] Record compatibility, unsupported, degraded, or split-investigation behavior for missing evidence and unresolved `unclassified` findings.

## Implementation

- [x] Update planning artifacts and verify proposal, design, specs, and tasks stay synchronized.
- [x] Add or update GSD phase artifacts only; do not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` only if the readiness decision changes the next OpenSpec candidate or capability queue wording.
- [x] If provider credentials, network, or token-only commands are required, stop and give the exact command for the user to run.

## Verification

- [x] Run `openspec validate assess-residual-mismatch-baseline-readiness --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Run `git status --short -- packages examples` and verify no business-code, generated evidence, screenshot, or baseline files changed.
- [x] Verify the readiness report contains evidence inventory, residual attribution, baseline readiness, scorecard, final decision, allowed claims, and forbidden claims.
- [x] Verify skipped checks include reasons and do not support output implementation, visual improvement, baseline replacement, or promotion claims.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, and relevant OpenSpec specs agree on the readiness decision.
- [x] Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`, or regenerate them if registry changes occur.
- [x] Confirm OpenSpec specs, docs, GSD phase artifacts, evidence policy, and generated runtime instructions are synchronized or record accepted drift.
- [x] Confirm effect drift is absent: this is explicitly non-output, and any output-affecting follow-up is blocked on later visual evidence.
- [x] Confirm any split-investigation output has an owner, evidence gap, and next safe action.
