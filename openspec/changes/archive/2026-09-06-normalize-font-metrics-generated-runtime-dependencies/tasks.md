# Tasks: normalize-font-metrics-generated-runtime-dependencies

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable because this change must not modify generated output or claim visual-fidelity/mismatch improvement.
- [x] Issue analysis governance is applied because this change affects dependency/runtime drift, baseline-sync readiness, workflow routing, and claim boundaries.

## Generator Capability Work Mode

- [x] Declare mode as `promotion-readiness`.
- [x] Record why `implementation-iteration`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If evidence requires code, dependency manifest mutation, baseline mutation, generated output changes, or dependency pinning policy implementation, stop before execution and split into a mode-specific change.

## Issue Analysis Governance

- [x] Classify dependency/runtime drift and unresolved owner-stage ambiguity.
- [x] Map affected gates: generated-source drift, dependency determinism, baseline sync, promotion readiness, archive readiness, and workflow routing.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to OpenSpec, GSD, Agent Fabric, architecture docs, or inline response as appropriate.

## Characterize

- [x] Read `resolve-font-metrics-runtime-dependency-baseline-drift` decision report and archived OpenSpec change.
- [x] Read prior Font Metrics readiness report and conservative comparator outputs.
- [x] Extract accepted and candidate package manifest dependency maps.
- [x] Extract lockfile changed package entries and distinguish root migration from unrelated transitive drift.
- [x] Determine whether dependency evidence can be normalized from existing artifacts or requires a split implementation/pinning follow-up.

## Select

- [x] Confirm this is a non-mutating baseline-sync preflight and the smallest safe slice.
- [x] Evaluate outcomes: `ready-for-baseline-sync-preflight`, `dependency-normalization-blocked`, `implementation-adjustment-required`, or `needs-more-evidence`.
- [x] Record rejected alternatives and next safe mode.

## Contract

- [x] Update `residual-mismatch-baseline-readiness` with dependency-normalization preflight outcomes.
- [x] Define evidence required before a future Font Metrics `baseline-sync` may cite dependency normalization.
- [x] Define that dependency-normalization readiness still does not mutate baselines or promote Font Metrics.

## Implementation

- [x] Create a GSD dependency-normalization readiness report under `.planning/phases/normalize-font-metrics-generated-runtime-dependencies/`.
- [x] Apply the preflight contract to existing package manifest and lockfile evidence.
- [x] Update `.planning/ROADMAP.md` and relevant architecture docs with the readiness outcome and next safe action.
- [x] Update OpenSpec tasks as each step completes.
- [x] Do not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence.

## Verification

- [x] Run `npx openspec validate normalize-font-metrics-generated-runtime-dependencies --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**`, generated output, accepted baseline, screenshot, provider artifact, or experiment evidence file changed.

## Architecture Drift Check

- [x] Confirm the decision aligns with `docs/architecture/project-generator-system-roadmap.md`.
- [x] Confirm the change follows `promotion-readiness` mode.
- [x] Confirm future next steps are mode-specific and do not require repeated prompt caveats.
