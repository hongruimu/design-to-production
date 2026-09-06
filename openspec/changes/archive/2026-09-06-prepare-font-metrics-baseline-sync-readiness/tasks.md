# Tasks: prepare-font-metrics-baseline-sync-readiness

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable because this change must not modify generated output or claim visual-fidelity/mismatch improvement.
- [x] Issue analysis governance is applied because this change affects baseline-sync readiness, evidence sufficiency, workflow routing, and claim boundaries.

## Generator Capability Work Mode

- [x] Declare mode as `promotion-readiness`.
- [x] Record why `implementation-iteration`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If evidence requires mutation, stop before execution and split into a mode-specific change.

## Issue Analysis Governance

- [x] Classify non-trivial issues with one or more problem types, or record that no trigger occurred.
- [x] Map each non-trivial issue to affected gates, including baseline sync, promotion readiness, generated-source drift, Visual Diff Hard Gate non-applicability, archive readiness, or workflow routing when relevant.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to the right owner: OpenSpec, GSD, Agent Fabric, architecture docs, or inline response.

## Decision Governance

- [x] Confirm `proposal.md#decision-context` records the archived readiness decision that selected Font Metrics baseline-sync readiness as the next action.
- [x] Confirm Font Metrics maps to Typography and text layout plus generated-source baseline readiness governance.
- [x] Record open high-impact `unclassified` drift or evidence findings as blockers until classified, scoped out, or resolved by evidence.
- [x] Keep implementation success, baseline-sync readiness, baseline mutation, promotion, and stable mismatch reduction separate.
- [x] Do not hard-code Font Metrics baseline-sync as universally approved; this change only evaluates readiness.

## Characterize

- [x] Inventory archived Font Metrics implementation evidence and promotion-readiness evidence.
- [x] Inventory current generated-source comparator and dependency-drift evidence relevant to Font Metrics.
- [x] Inventory existing visual safety, visual delta, and capability-effect evidence without creating new generated output.
- [x] Record missing evidence, exact recovery command or owner, confidence impact, and whether each gap blocks readiness.

## Select

- [x] Confirm the smallest safe slice is Font Metrics baseline-sync readiness evaluation only.
- [x] Reject direct baseline mutation, Font Metrics promotion, and generator behavior changes for this change.
- [x] Confirm stop, split, or re-scope conditions are actionable.

## Contract

- [x] Update the `residual-mismatch-baseline-readiness` spec with a Font Metrics-specific non-mutating readiness contract.
- [x] Define decision outcomes: `ready-for-baseline-sync`, `blocked-by-drift`, and `needs-more-evidence`.
- [x] Define evidence requirements for generated-source drift, dependency determinism, visual evidence review, and claim boundaries.
- [x] Define that any future baseline mutation must happen in a separate `baseline-sync` change.

## Implementation

- [x] Create a GSD readiness report under `.planning/phases/prepare-font-metrics-baseline-sync-readiness/`.
- [x] Apply the readiness contract to archived Font Metrics evidence and current comparator semantics.
- [x] Update `.planning/ROADMAP.md` and relevant architecture docs with the readiness decision and next safe action.
- [x] Update OpenSpec tasks as each step completes.
- [x] Do not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence.

## Verification

- [x] Run `npx openspec validate prepare-font-metrics-baseline-sync-readiness --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**`, generated output, accepted baseline, screenshot, provider artifact, or experiment evidence file changed.

## Architecture Drift Check

- [x] Confirm the readiness decision aligns with `docs/architecture/project-generator-system-roadmap.md`.
- [x] Confirm the change follows `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md` promotion-readiness mode.
- [x] Confirm the result does not bypass Visual Diff Hard Gate, baseline-sync, promotion, holdout, or generated-source drift requirements.
- [x] Confirm future next steps are mode-specific and do not require repeated prompt caveats.
