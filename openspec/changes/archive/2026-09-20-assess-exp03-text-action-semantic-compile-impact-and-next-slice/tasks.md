## Change Guardrails

- [x] Preserve planning-only scope; do not edit `packages/**` business code.
- [x] Do not regenerate pages, screenshots, visual diffs, provider artifacts, accepted baselines, accepted generated source, or thresholds.
- [x] Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation success.
- [x] Use work mode `promotion-readiness` because this evaluates archived generator evidence and selects a next safe action without implementation.

## Characterize

- [x] Read `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`, `VERIFICATION.md`, and `SUMMARY.md`.
- [x] Record archived visual evidence status, max mismatch, visual target count, generated-source drift classification, and command/report paths.
- [x] Record semantic impact: applied sections, emitted text facts, emitted action facts, retained visual-region fallback sections, Semantic Coverage Gate status, and Raster Fallback Budget status.
- [x] Identify residual `unclassified` or unsupported semantic/fallback gaps that could alter next-slice ranking.

## Select

- [x] Evaluate candidate next actions: expand text/action compilation, component-structure compilation, asset/vector handling, layout composition, upstream source-understanding, governed discovery probe, no-selection, or more-evidence-required.
- [x] Select the next smallest safe slice or explicitly record `no-selection` / `more-evidence-required`.
- [x] Record rejected alternatives and why they are too broad, insufficiently evidenced, wrong owner stage, or wrong work mode.

## Contract

- [x] Update delta spec for `generator-capability-selection` with post Text/Action compile impact assessment requirements.
- [x] Define required output fields for the assessment decision.
- [x] Run `openspec validate assess-exp03-text-action-semantic-compile-impact-and-next-slice --strict`.

## Implementation

- [x] Write GSD assessment evidence for the phase.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` so `Next OpenSpec Candidate` reflects the current real next step.
- [x] Update `.planning/ROADMAP.md` status/summary for this phase if required by GSD workflow.
- [x] Keep `packages/**` unchanged.

## Verification

- [x] Run OpenSpec status/validation.
- [x] Run Agent Fabric doctor/generate checks.
- [x] Run handoff ready/complete checks when evidence is complete.
- [x] Run `git diff --check`.
- [x] Record allowed and forbidden claims in `VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm roadmap Next OpenSpec Candidate no longer points to an already-archived change.
- [x] Confirm specs, roadmap, GSD evidence, and claim boundaries agree.
- [x] Confirm no runtime instruction regeneration is required, or run Agent Fabric generate/check if required.
