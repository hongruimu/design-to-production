# Tasks: create-font-metrics-deterministic-baseline-sync-candidate

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh or explicitly reusable verification evidence.
- [x] Visual Diff Hard Gate is required for candidate-ready and cannot be replaced by unit tests or generated-source comparator checks.
- [x] Issue analysis governance is applied because the change affects baseline-sync, generated-source drift, dependency determinism, and evidence sufficiency.

## Generator Capability Work Mode

- [x] Declare mode as `baseline-sync`.
- [x] Record why `implementation-iteration`, `promotion-readiness`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, baseline-sync acceptance, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If candidate creation requires `packages/**` business-code changes, accepted artifact writes, provider refresh, or unrelated capability scope, stop and split.

## Characterize

- [x] Read the archived `sync-font-metrics-baseline-after-dependency-determinism` decision and evidence.
- [x] Identify the exact old Font Metrics candidate artifacts and post-dependency deterministic candidate artifacts being compared.
- [x] Identify which files and regions are allowed to drift for a Font Metrics-only candidate.
- [x] Record open high-impact `unclassified` generated-source, dependency, or visual drift findings.

## Select

- [x] Select the smallest deterministic candidate-production path that can isolate Font Metrics behavior from unrelated generator evolution.
- [x] Reject direct acceptance of old dependency-nondeterministic candidates.
- [x] Reject direct acceptance of current candidates if they include Responsive Constraints, Layout Stack, or unrelated semantic generated-source drift.
- [x] Choose exactly one candidate decision: `candidate-ready`, `candidate-blocked`, or `split-required`.

## Contract

- [x] Produce a Font Metrics deterministic candidate decision artifact in the GSD phase.
- [x] Record candidate artifact paths, workflow commands, dependency determinism result, generated-source drift classification, visual evidence, and protected-scope review.
- [x] Record allowed claims and forbidden claims.
- [x] Preserve baseline acceptance, promotion, and stable mismatch-reduction boundaries.

## Implementation

- [x] Do not edit `packages/**` business code unless this change is stopped and split.
- [x] Do not update accepted baseline, accepted screenshot, accepted generated-source, provider, or evidence artifacts.
- [x] Produce candidate-scoped generated artifacts and visual/source/dependency evidence only when the candidate path is scope-clean. N/A: combined candidate path is not scope-clean; decision is `split-required`, with no new candidate artifacts written.
- [x] If token-dependent provider commands are required, stop and give the exact command for the user to run.
- [x] Update planning artifacts and roadmap state to reflect the candidate decision.

## Verification

- [x] Run `npx openspec validate create-font-metrics-deterministic-baseline-sync-candidate --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**` files changed unless a split implementation change is created.
- [x] Verify accepted artifacts did not change.
- [x] Verify Visual Diff Hard Gate evidence exists for any `candidate-ready` decision. N/A: decision is `split-required`; existing visual evidence was reviewed and source contamination blocks candidate-ready.
- [x] Run Agent Fabric handoff completion checks only after candidate evidence and decision are complete.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` baseline-sync and promotion sequence.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm candidate evidence does not claim promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.
- [x] Confirm next work is concrete and mode-specific.
