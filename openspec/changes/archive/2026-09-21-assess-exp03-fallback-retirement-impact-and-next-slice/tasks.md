# Tasks: assess-exp03-fallback-retirement-impact-and-next-slice

## Change Guardrails

### Generator Capability Work Mode

- [x] Record mode `promotion-readiness`, why this mode applies, and why other modes are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Keep implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction as separate claims.
- [x] Stop and split if the work requires `packages/**` edits, generated output changes, provider refresh/token access, visual threshold changes, accepted baseline mutation, discovery-probe ranking, or new screenshots.

## Characterize

- [x] Read `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/RETIRE_FALLBACK_IMPLEMENTATION.md`.
- [x] Read `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/VERIFICATION.md` and `SUMMARY.md`.
- [x] Read Experiment 03 visual evidence report and generated-source manifest from the archived implementation evidence.
- [x] Record current baseline: 7 retired desktop-width fallback sections, 96 remaining `visual-region-fallback` nodes, 14/14 visual targets passed, max mismatch `0.007827812643958012`, and no promotion/stable-mismatch/baseline/final-acceptance claims.
- [x] Identify residual blockers: mobile/small-width visual risk, unsupported internal component semantics, remaining fallback-backed sections, and any high-impact `unclassified` findings.

## Select

- [x] Define candidate next slices from evidence, including mobile announcement fallback retirement, internal component semantics, unsupported layout/style semantics, upstream source-understanding enrichment, no-selection, and more-evidence-required.
- [x] Score or rank candidates using semantic impact, fallback-budget impact, visual risk, source fact availability, implementation scope, cross-design relevance, migration safety, and `unclassified` risk.
- [x] Select exactly one next safe slice, or return `no-selection` / `more-evidence-required` with blockers.
- [x] Record rejected alternatives and why they are deferred or unsafe.

## Contract

- [x] Define required Design IR/source facts, generator seam expectations, legacy fallback expectations, evidence gates, and stop/split conditions for the selected follow-up.
- [x] Define allowed and forbidden claims for the selected follow-up.
- [x] Update the `generator-capability-selection` delta spec if the assessment reveals missing selection-contract requirements.
- [x] Run `openspec validate assess-exp03-fallback-retirement-impact-and-next-slice --strict`.

## Implementation

- [x] Write the assessment artifact under `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/`.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` so `Next OpenSpec Candidate` reflects the current real next step.
- [x] Update `.planning/ROADMAP.md` status/summary for this phase if required by GSD workflow.
- [x] Keep `packages/**`, generated output, provider artifacts, accepted baselines, screenshots/source, and thresholds unchanged.

## Verification

- [x] Run OpenSpec status/validation.
- [x] Run Agent Fabric doctor/generate checks.
- [x] Run handoff ready/complete checks when evidence is complete.
- [x] Run `git diff --check`.
- [x] Record allowed and forbidden claims in `VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm roadmap `Next OpenSpec Candidate` no longer points to this assessment after completion.
- [x] Confirm specs, roadmap, GSD evidence, and claim boundaries agree.
- [x] Confirm Visual Diff Hard Gate, Semantic Coverage Gate, and Raster Fallback Budget are not bypassed by visual similarity alone.
- [x] Confirm no runtime instruction regeneration is required, or run Agent Fabric generate/check if required.
