# Tasks: add-font-metrics-baseline-sync-drift-decision-path

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as not-applicable for this non-output implementation; if execution changes output or accepted visuals, stop and split.
- [x] Issue analysis governance is applied because this change affects generated-source drift, baseline-sync, accepted baseline replacement, promotion boundaries, and evidence sufficiency.

## Generator Capability Work Mode

- [x] Declare mode as `implementation-iteration`.
- [x] Record why `baseline-sync`, `promotion-readiness`, and `discovery-probe` are excluded from this change.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, baseline-sync acceptance, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If execution needs accepted artifact mutation, provider refresh, default generator output changes, or broad semantic drift policy changes, stop and split.

## Characterize

- [x] Read `sync-font-metrics-baseline-from-replay-candidates` decision and verification evidence.
- [x] Read `add-font-metrics-only-baseline-candidate-replay-seam` evidence and candidate replay reports.
- [x] Identify exactly why current baseline update eligibility remains blocked.
- [x] Identify existing generated-source drift classifications and where an explicit decision can be consumed.
- [x] Record open `unclassified` or semantic unrelated drift items and their blocking status.

## Select

- [x] Select the smallest implementation seam for explicit Font Metrics baseline-sync drift decisions.
- [x] Reject global reclassification of `semantic-output-drift` as non-blocking.
- [x] Reject manual accepted artifact copying as an implementation shortcut.
- [x] Record stop/split conditions before implementation.

## Contract

- [x] Define the decision shape, required fields, allowed classifications, forbidden classifications, and fail-closed behavior.
- [x] Define how the decision binds to experiment id, candidate run id, profile, roots, changed paths, evidence, owner, and claims.
- [x] Update OpenSpec specs for Font Metrics baseline-sync and generated-source drift normalization.
- [x] Preserve official baseline update checks and exact accepted artifact manifest requirements.

## Implementation

- [x] Implement decision parsing/validation in a focused module if package code is needed; do not put decision logic directly into `index.ts`.
- [x] Wire the validated decision only into the baseline-sync candidate evaluation/update path.
- [x] Ensure missing/invalid decision, uncovered paths, unrelated semantic drift, dependency instability, or high-impact `unclassified` drift remains blocking.
- [x] Do not edit `packages/project-generator/**` unless stopped and split into a separate output-affecting change.
- [x] Do not update accepted baseline/evidence/provider artifacts in this change.

## Verification

- [x] Add or update focused tests for valid scoped Font Metrics drift decisions and fail-closed invalid cases.
- [x] Run relevant package tests for changed modules.
- [x] Run `npx openspec validate add-font-metrics-baseline-sync-drift-decision-path --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no accepted artifacts changed.
- [x] Verify no generated output or `packages/project-generator/**` files changed unless the change was explicitly split.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` Next OpenSpec Candidate.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm the result aligns with `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md` implementation-iteration boundaries.
- [x] Confirm the result does not claim baseline acceptance, promotion, stable mismatch reduction, holdout readiness, or global generator improvement.
- [x] Confirm next work is concrete and mode-specific.
