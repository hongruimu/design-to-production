# Tasks: select-next-generator-capability-from-region-attribution

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable with a reason.
- [x] Issue analysis governance is applied because this affects capability selection, evidence sufficiency, and promotion claim boundaries.

## Characterize

- [x] Inventory region attribution inputs, top residual regions, component evidence summary, candidate hints, and remaining `unclassified` findings.
- [x] Inventory prior Responsive Constraints implementation status, generated-source drift status, baseline-sync status, and promotion boundary.
- [x] Confirm no generated output, accepted evidence, accepted baselines, screenshots, or `packages/**` files are modified.

## Select

- [x] Define the candidate pool for this post-region-attribution decision.
- [x] Score candidates using visual-fidelity impact, recurrence, cross-design relevance, observability/testability, semantic readiness, and migration safety.
- [x] Review high-impact `unclassified` findings and decide whether they block selection.
- [x] Choose exactly one outcome: `select-for-implementation`, `more-evidence-required`, `split-upstream-downstream`, `reject-candidates`, or `kill-candidate`.

## Contract

- [x] Record the selected or rejected candidate decision with evidence references.
- [x] Record follow-up implementation requirements if a capability is selected.
- [x] Record allowed claims and forbidden claims, including no promotion, no stable mismatch reduction, and no accepted baseline replacement.

## Implementation

- [x] Update planning/GSD decision artifacts only.
- [x] Do not edit `packages/**` business code.
- [x] Do not modify generated project source, screenshots, accepted evidence, accepted baselines, or probe outputs.

## Verification

- [x] Run `npx openspec validate select-next-generator-capability-from-region-attribution --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Record verification evidence in GSD phase artifacts.

## Architecture Drift Check

- [x] Confirm the selection decision follows `docs/architecture/project-generator-system-roadmap.md`.
- [x] Confirm the weighted scoring follows `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- [x] Confirm OpenSpec, GSD, ROADMAP, STATE, and Agent Fabric generated runtime files remain synchronized.
- [x] Confirm this decision cannot satisfy future output-affecting implementation Visual Diff Hard Gate evidence by itself.
