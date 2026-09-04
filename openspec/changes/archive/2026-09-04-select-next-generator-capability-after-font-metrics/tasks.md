# Tasks: select-next-generator-capability-after-font-metrics

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as required or not-applicable; if required, skipped or follow-up visual diff evidence blocks completion.
- [x] Issue analysis governance is applied when non-trivial issues affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency; otherwise record `N/A + reason`.

## Issue Analysis Governance

- [x] Classify the non-trivial issue driving this change: unsafe next-capability selection after Font Metrics without baseline, delta, capability-effect, and promotion boundary reconciliation.
- [x] Map the issue to Workflow Routing Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate, and Promotion Gate.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to the right owner: OpenSpec, GSD, Agent Fabric, architecture docs, or inline response.

## Decision Governance

- [x] Confirm this change claims generator capability governance but does not modify `packages/project-generator/**`; Visual Diff Hard Gate is `not-applicable` with reason.
- [x] Map residual mismatch findings to the thirteen generator problem-space categories or record `unclassified` with blocking/non-blocking rationale.
- [x] Verify open high-impact `unclassified` findings block candidate selection until classified, explicitly scoped out, or resolved by evidence.
- [x] Keep implementation success and capability promotion evaluated separately.
- [x] Confirm the change does not hard-code any prior decision change as a universal prerequisite.

## Characterize

- [x] Review Font Metrics archived OpenSpec artifacts and GSD evidence; record implementation, visual safety, visual delta, capability-effect, baseline-sync, and promotion status.
- [x] Review current project-generator roadmap and architecture docs for stale next-candidate wording or drift.
- [x] Review available Experiment 01/02 residual visual evidence and record concrete artifact paths or skipped-evidence reasons.
- [x] Identify impacted project boundaries and required reads; verify no protected implementation scope is crossed.
- [x] Record `unclassified` findings or explain why none block selection.

## Select

- [x] Score at least `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and Typography stabilization using approved weighted criteria.
- [x] Record rejected alternatives and why they are not the next smallest safe slice.
- [x] Decide `selected`, `deferred`, or `no-selection` and verify the decision is supported by evidence.
- [x] Confirm stop, split, or re-scope conditions for missing evidence, high-impact `unclassified` findings, baseline instability, or upstream/downstream ownership.

## Contract

- [x] Produce a post-Font Metrics capability-selection decision record with prior capability state, residual attribution, scorecard, selected/deferred/killed candidates, Design IR facts, generator seam expectations, fallback expectations, visual evidence requirements, kill criteria, allowed claims, and forbidden claims.
- [x] Update the `generator-capability-selection-post-font-metrics` delta spec if execution reveals missing acceptance rules.
- [x] Update the existing `generator-capability-selection` delta spec only for reusable selection-contract changes.
- [x] Record compatibility, unsupported, degraded, or legacy behavior expectations for the selected follow-up implementation candidate, if any.

## Implementation

- [x] Update planning artifacts and verify proposal, design, specs, and tasks stay synchronized.
- [x] Add or update a selection report under the GSD phase or docs if needed to preserve the decision evidence.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` so the next OpenSpec candidate reflects the post-Font Metrics state.
- [x] Do not modify `packages/**`, generated project artifacts, screenshots, accepted baselines, or experiment evidence in this selection change.

## Verification

- [x] Run `openspec validate select-next-generator-capability-after-font-metrics --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Run `git status --short -- packages examples` and verify no business-code, generated evidence, screenshot, or baseline files changed.
- [x] Verify the selection report, if produced, contains scorecard, residual attribution, baseline-sync status, and allowed/forbidden claims.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/project-generator.md` agree on the post-Font Metrics next-step decision.
- [x] Confirm OpenSpec specs, docs, GSD phase artifacts, evidence policy, and generated runtime instructions are synchronized or record accepted drift.
- [x] Confirm effect drift is absent: this is explicitly non-output, and any output-affecting follow-up is blocked on Visual Diff Hard Gate evidence.
- [x] Confirm skipped checks include a reason and do not support capability implementation, visual improvement, baseline replacement, or promotion claims.
