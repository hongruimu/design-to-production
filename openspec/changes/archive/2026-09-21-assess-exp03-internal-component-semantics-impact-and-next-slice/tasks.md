# Tasks: assess-exp03-internal-component-semantics-impact-and-next-slice

## Change Guardrails

- [x] Source-of-truth ownership remains: OpenSpec owns requirements, GSD owns assessment evidence, architecture roadmap owns durable next-step direction, and Agent Fabric owns bridge/drift validation.
- [x] Verify this change creates no second interpretation of archived metrics by citing exact archived evidence paths and source-consumption reports.
- [x] Record N/A for forbidden behavior tests because this planning-only change forbids `packages/**`, generated output, provider artifacts, baselines, screenshots/source, and thresholds.
- [x] Confirm affected templates/policies/docs do not require runtime workflow changes; if they do, stop and split.
- [x] Back completion claims with fresh validation and GSD assessment evidence.
- [x] Classify Visual Diff Hard Gate as not-applicable for this non-output assessment and record that any selected output-affecting follow-up must pass it.
- [x] Apply issue-analysis governance because this change affects evidence sufficiency, gates, claim boundaries, and next workflow routing.

## Generator Capability Work Mode

- [x] Declare exactly one mode: `promotion-readiness`.
- [x] Record why `promotion-readiness` applies and why `implementation-iteration`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, stable mismatch reduction, fallback reduction, and visual improvement are separate claims and not claimed here.
- [x] Stop before execution if the assessment needs `packages/**`, page generation, screenshots, provider refresh/token access, baseline mutation, threshold edits, or probe outputs.

## Issue Analysis Governance

- [x] Classify the assessment problem types: evidence sufficiency, semantic coverage interpretation, raster fallback budget interpretation, `unclassified` blocker handling, generator capability selection, and claim-boundary governance.
- [x] Map the problem to affected gates: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, generated-source drift boundary, and next-slice selection gate.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence in GSD assessment artifacts.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to OpenSpec spec delta, GSD assessment evidence, and architecture roadmap only; do not route to package implementation.

## Decision Governance

- [x] Confirm `proposal.md#decision-context` records the consumed archived internal-component semantics decision context.
- [x] Map each considered candidate to a generator problem-space category or keep it `unclassified` with blocking/non-blocking rationale.
- [x] Treat high-impact remaining `unclassified` findings as blockers when they can change candidate ranking, owner-stage attribution, visual target, fallback budget, verification gates, or kill criteria.
- [x] Keep selected implementation slice, implementation completion, promotion, baseline sync, and stable mismatch reduction separate.
- [x] Avoid hard-coding this assessment as a universal prerequisite outside the post-Experiment 03 internal-component semantics context.

## Characterize

- [x] Read `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/INTERNAL_COMPONENT_SEMANTICS.md`, `VERIFICATION.md`, and `SUMMARY.md`.
- [x] Read refreshed Experiment 03 Design IR/source-consumption artifacts and record source paths or skipped-evidence reasons.
- [x] Record baseline metrics: 110 sections, 7 source-backed sections, 103 fallback-backed sections, 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, 75 remaining internal-component unavailable findings, component recognition `77/77`, and text DOM readiness `56/63`.
- [x] Identify remaining unsupported or `unclassified` structures and classify whether they block downstream compile selection.
- [x] Confirm project boundary is planning-only and protected scopes are not crossed.

## Select

- [x] Define candidate next slices, including at minimum downstream compile of covered internal component facts, additional upstream extraction, asset/vector semantics extraction, layout/style semantics extraction, discovery-probe, no-selection, and more-evidence-required.
- [x] Score candidates by expected semantic coverage movement, fallback-budget impact, compile determinism, Visual Diff risk, source-drift risk, recurrence, migration safety, and remaining `unclassified` blockers.
- [x] Select exactly one outcome: `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.
- [x] Record rejected alternatives and why they are not the next smallest safe slice.
- [x] Record stop/split/re-scope conditions for the selected follow-up.

## Contract

- [x] Update `openspec/changes/assess-exp03-internal-component-semantics-impact-and-next-slice/specs/generator-capability-selection/spec.md` with the post-internal-component assessment requirement.
- [x] Define the GSD assessment artifact contract: evidence sources, metrics, candidate table, decision outcome, allowed claims, forbidden claims, and next candidate.
- [x] Record compatibility expectations: no runtime API, Design IR schema, generated app, baseline, provider, or threshold mutation.
- [x] Run `openspec validate assess-exp03-internal-component-semantics-impact-and-next-slice --strict`.

## Implementation

- [x] Create GSD assessment evidence under `.planning/phases/assess-exp03-internal-component-semantics-impact-and-next-slice/` without editing `packages/**`.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` so Next OpenSpec Candidate reflects the assessment decision.
- [x] Update `.planning/ROADMAP.md` phase status/summary if required by the workflow.
- [x] Update OpenSpec tasks when assessment evidence exists.
- [x] Keep generated output, provider artifacts, accepted baselines, screenshots/source, thresholds, and package code unchanged.

## Verification

- [x] Run `openspec validate assess-exp03-internal-component-semantics-impact-and-next-slice --strict` and `openspec status --change assess-exp03-internal-component-semantics-impact-and-next-slice`.
- [x] Run `agent-fabric handoff ready --target . --change assess-exp03-internal-component-semantics-impact-and-next-slice --phase assess-exp03-internal-component-semantics-impact-and-next-slice --check` before execution and completion checks after evidence exists.
- [x] Run `openspec validate --all --strict`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and `git diff --check`.
- [x] Record Visual Diff Hard Gate as not-applicable with required fields and explicit future-follow-up requirement.
- [x] Record protected-scope evidence proving no `packages/**`, generated output, provider artifacts, accepted baselines, screenshots/source, or thresholds changed.
- [x] Record allowed and forbidden claims in `VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, GSD assessment evidence, roadmap, and architecture docs agree.
- [x] Confirm `docs/architecture/project-generator-system-roadmap.md` names the current real next OpenSpec candidate or records why no selection is safe.
- [x] Confirm AGENTS/runtime required reads do not need regeneration; if they do, run Agent Fabric generate/check.
- [x] Confirm effect drift is absent: this is non-output and does not claim visual or fallback improvement.
- [x] Confirm skipped checks include reasons and do not hide missing evidence for a selected output-affecting follow-up.
