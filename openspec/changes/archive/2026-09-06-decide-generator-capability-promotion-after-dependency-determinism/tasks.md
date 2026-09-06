# Tasks: decide-generator-capability-promotion-after-dependency-determinism

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable because this change must not alter generated output; if output changes, stop and split.
- [x] Issue analysis governance is applied because the change affects promotion, baseline-sync, and evidence sufficiency.

## Generator Capability Work Mode

- [x] Declare mode as `promotion-readiness`.
- [x] Record why `implementation-iteration`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If execution needs `packages/**` changes, accepted baseline writes, new output-affecting evidence, or holdout runs, stop and split.

## Characterize

- [x] Read architecture roadmap and capability-system review documents.
- [x] Read archived evidence for Font Metrics implementation and readiness decisions.
- [x] Read archived evidence for Responsive Constraints implementation and readiness decisions.
- [x] Read archived evidence for Layout Stack implementation and region attribution decisions.
- [x] Read generated-source drift normalization and dependency determinism evidence.
- [x] Record open high-impact `unclassified` findings and blockers per capability.

## Select

- [x] For Font Metrics, choose exactly one decision: `promote`, `defer`, `kill`, `baseline-sync-required`, or `holdout-required`.
- [x] For Responsive Constraints, choose exactly one decision: `promote`, `defer`, `kill`, `baseline-sync-required`, or `holdout-required`.
- [x] For Layout Stack, choose exactly one decision: `promote`, `defer`, `kill`, `baseline-sync-required`, or `holdout-required`.
- [x] Record rejected decision states and why they are invalid for each capability.
- [x] Select one concrete next change, or record that no follow-up is needed only if every capability decision is terminal.

## Contract

- [x] Produce `capability-promotion-decision.md` in the GSD phase with the required decision matrix.
- [x] Record allowed claims and forbidden claims for each capability.
- [x] Update OpenSpec spec contracts only if execution discovers a missing durable requirement.
- [x] Preserve accepted baseline, generated-source, visual-diff, and promotion claim boundaries.

## Implementation

- [x] Do not edit `packages/**` business code.
- [x] Do not update accepted baselines, accepted screenshots, provider source artifacts, or experiment evidence.
- [x] Update planning artifacts and roadmap state only as needed to record the decision and next concrete change.
- [x] Keep all evidence references traceable to archived changes or existing artifacts.

## Verification

- [x] Run `npx openspec validate decide-generator-capability-promotion-after-dependency-determinism --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**`, accepted baseline, accepted screenshot, provider artifact, or experiment evidence file changed.
- [x] Run Agent Fabric handoff completion checks only after the decision matrix is complete.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` promotion criteria.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm the result does not restart a generic evaluation loop.
- [x] Confirm next work is one concrete lifecycle action, not broad capability-system planning.
