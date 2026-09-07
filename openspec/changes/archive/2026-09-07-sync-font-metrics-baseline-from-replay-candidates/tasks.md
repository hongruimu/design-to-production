# Tasks: sync-font-metrics-baseline-from-replay-candidates

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, evidence gate, or explicit N/A reason: official baseline update commands fail closed while update eligibility is ineligible.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant; no template/policy edits were required.
- [x] Completion claims are backed by fresh or explicitly reusable verification evidence.
- [x] Visual Diff Hard Gate is required for any accepted visual baseline/screenshot/evidence update and cannot be replaced by unit tests, generated-source comparator checks, OpenSpec validation, or Agent Fabric checks.
- [x] Issue analysis governance is applied if execution finds non-trivial evidence, gate, baseline, promotion, or workflow routing issues.

## Generator Capability Work Mode

- [x] Declare mode as `baseline-sync`.
- [x] Record why `implementation-iteration`, `promotion-readiness`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, baseline-sync, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If execution needs `packages/**` changes, provider refresh, holdout evidence, default generator behavior changes, or baseline scope beyond Font Metrics replay candidates, stop and split.

## Characterize

- [x] Read archived evidence from `add-font-metrics-only-baseline-candidate-replay-seam`.
- [x] Read prior baseline-sync split decisions and dependency determinism evidence.
- [x] Locate and record candidate roots for `font-metrics-replay-exp01-v3` and `font-metrics-replay-exp02-v2`.
- [x] Identify current accepted generated-source, visual baseline, screenshot, manifest, and evidence artifact scope for Experiment 01/02.
- [x] Record whether replay evidence is sufficient or fresh replay commands are required.
- [x] Record open high-impact `unclassified` generated-source or visual drift findings.

## Select

- [x] Choose one baseline-sync decision: `accept`, `reject`, or `split-investigation`.
- [x] If `accept`, list exact accepted artifact writes before writing them. N/A: decision is `split-investigation`, accepted writes are none.
- [x] If `reject` or `split-investigation`, record the concrete blocker and next action without writing accepted artifacts: see `.planning/phases/sync-font-metrics-baseline-from-replay-candidates/font-metrics-replay-baseline-sync-decision.md`.
- [x] Record rejected decision states and why they are invalid.

## Contract

- [x] Produce a Font Metrics replay baseline-sync decision artifact in the GSD phase.
- [x] Record candidate provenance, accepted artifact scope, generated-source drift classification, dependency determinism result, and visual evidence.
- [x] Record allowed claims and forbidden claims.
- [x] Preserve promotion, holdout, global generator improvement, and stable mismatch-reduction boundaries.

## Implementation

- [x] Do not edit `packages/**` business code.
- [x] Do not refresh provider source artifacts unless a separate provider-refresh scope is created or user-run command output is supplied.
- [x] Update accepted baseline/evidence files only if the baseline-sync decision is `accept` and exact files are listed first. N/A: decision is `split-investigation`, accepted writes are none.
- [x] Update planning artifacts and roadmap state to reflect the baseline-sync decision.

## Verification

- [x] Run `npx openspec validate sync-font-metrics-baseline-from-replay-candidates --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**` files changed.
- [x] Verify accepted artifact changes, if any, match the accepted baseline-sync manifest exactly. N/A: no accepted artifacts changed.
- [x] Run Agent Fabric handoff completion checks only after baseline-sync evidence and decision are complete.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` baseline-sync and promotion boundaries.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm the result aligns with `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md` baseline-sync mode.
- [x] Confirm baseline-sync does not claim promotion, stable mismatch reduction, holdout readiness, or global generator improvement.
- [x] Confirm next work is concrete and mode-specific.
