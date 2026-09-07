# Tasks: sync-font-metrics-baseline-after-dependency-determinism

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded. N/A: no business-code behavior changed; forbidden baseline writes are recorded as zero accepted writes.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh or explicitly reusable verification evidence.
- [x] Visual Diff Hard Gate is required for accepted visual baseline changes and cannot be replaced by unit tests or generated-source comparator checks.
- [x] Issue analysis governance is applied because the change affects accepted baselines, generated-source drift, promotion boundaries, and evidence sufficiency.

## Generator Capability Work Mode

- [x] Declare mode as `baseline-sync`.
- [x] Record why `implementation-iteration`, `promotion-readiness`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, baseline-sync, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If execution needs `packages/**` changes, provider refresh, holdout evidence, or baseline scope beyond Font Metrics, stop and split.

## Characterize

- [x] Read Font Metrics implementation evidence and previous baseline-sync readiness decisions.
- [x] Read generated runtime dependency determinism evidence.
- [x] Identify accepted Font Metrics generated-source, visual baseline, manifest, and evidence artifact scope.
- [x] Identify candidate run ids and whether existing evidence is reusable or fresh workflow runs are required.
- [x] Record open high-impact `unclassified` generated-source or visual drift findings.

## Select

- [x] Choose one baseline-sync decision: `accept`, `reject`, or `split-investigation`.
- [x] If `accept`, list exact accepted artifact writes before writing them. N/A: decision is `split-investigation`, accepted writes are none.
- [x] If `reject` or `split-investigation`, record the concrete blocker and next action without writing accepted artifacts.
- [x] Record rejected decision states and why they are invalid.

## Contract

- [x] Produce a Font Metrics baseline-sync decision artifact in the GSD phase.
- [x] Record accepted artifact scope, candidate evidence, generated-source drift classification, dependency determinism result, and visual evidence.
- [x] Record allowed claims and forbidden claims.
- [x] Preserve promotion and stable mismatch-reduction boundaries.

## Implementation

- [x] Do not edit `packages/**` business code.
- [x] Do not refresh provider source artifacts unless a separate provider-refresh scope is created or user-run command output is supplied.
- [x] Update accepted baseline/evidence files only if the baseline-sync decision is `accept` and exact files are listed first. N/A: decision is `split-investigation`, no accepted files changed.
- [x] Update planning artifacts and roadmap state to reflect the baseline-sync decision.

## Verification

- [x] Run `npx openspec validate sync-font-metrics-baseline-after-dependency-determinism --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**` files changed.
- [x] Verify accepted artifact changes, if any, match the accepted baseline-sync scope exactly. N/A: no accepted artifacts changed because decision is `split-investigation`.
- [x] Run Agent Fabric handoff completion checks only after baseline-sync evidence and decision are complete.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` baseline-sync and promotion boundaries.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm baseline-sync does not claim promotion, stable mismatch reduction, or global generator improvement.
- [x] Confirm next work is concrete and mode-specific.
