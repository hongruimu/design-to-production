# Tasks: resolve-font-metrics-runtime-dependency-baseline-drift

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
- [x] If evidence requires code or baseline mutation, stop before execution and split into a mode-specific change.

## Issue Analysis Governance

- [x] Classify dependency/runtime drift and any unresolved owner-stage ambiguity.
- [x] Map affected gates: generated-source drift, baseline sync, promotion readiness, archive readiness, and workflow routing.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to OpenSpec, GSD, Agent Fabric, architecture docs, or inline response as appropriate.

## Characterize

- [x] Read `prepare-font-metrics-baseline-sync-readiness` report and conservative comparator outputs.
- [x] Extract Experiment 01 `package.json` and `package-lock.json` drift evidence.
- [x] Determine whether the drift is owned by `project-generator`, `agent-environment`, both, or remains `unclassified`.
- [x] Record whether existing evidence is sufficient to decide authorization.

## Select

- [x] Confirm this is a decision-only follow-up and the smallest safe slice.
- [x] Evaluate outcomes: `authorized-dependency-migration`, `dependency-normalization-required`, `implementation-adjustment-required`, or `needs-more-evidence`.
- [x] Record rejected alternatives and next safe mode.

## Contract

- [x] Update `residual-mismatch-baseline-readiness` with dependency drift authorization outcomes.
- [x] Define evidence required before Font Metrics baseline-sync can cite this decision.
- [x] Define that authorized dependency migration still does not mutate baselines or promote Font Metrics.

## Implementation

- [x] Create a GSD decision report under `.planning/phases/resolve-font-metrics-runtime-dependency-baseline-drift/`.
- [x] Apply the decision contract to existing package manifest and lockfile evidence.
- [x] Update `.planning/ROADMAP.md` and relevant architecture docs with the decision and next safe action.
- [x] Update OpenSpec tasks as each step completes.
- [x] Do not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence.

## Verification

- [x] Run `npx openspec validate resolve-font-metrics-runtime-dependency-baseline-drift --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**`, generated output, accepted baseline, screenshot, provider artifact, or experiment evidence file changed.

## Architecture Drift Check

- [x] Confirm the decision aligns with `docs/architecture/project-generator-system-roadmap.md`.
- [x] Confirm the change follows promotion-readiness mode.
- [x] Confirm future next steps are mode-specific and do not require repeated prompt caveats.
