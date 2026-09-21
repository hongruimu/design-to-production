# Tasks: extract-exp03-internal-component-semantics-for-fallback-sections

## Change Guardrails

### Generator Capability Work Mode

- [x] Record mode `implementation-iteration`, why this mode applies, and why other modes are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Keep implementation completion, promotion readiness, accepted baseline replacement, stable mismatch reduction, and downstream generator behavior as separate claims.
- [x] Stop and split if the work requires `packages/project-generator/**`, generated output changes, provider refresh/token access, visual threshold changes, accepted baseline mutation, discovery-probe ranking, or new screenshots.

## Characterize

- [x] Read `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md`.
- [x] Read current `packages/design-understanding/**` semantic extraction/classification modules and tests.
- [x] Inspect Experiment 03 Design IR/source-consumption evidence to record baseline counts for sections, fallback-backed sections, component recognition, text/action readiness, and `internal component semantics unavailable` findings.
- [x] Identify supported internal component families for this slice and unsupported structures that must remain `unclassified`.

## Select

- [x] Select the smallest source-backed internal component extraction predicate for fallback-backed sections.
- [x] Define rejected alternatives: downstream generator compilation, mobile fallback retirement, broad layout/style reconstruction, provider refresh, baseline sync, or visual-only fallback polishing.
- [x] Confirm write scope remains `packages/design-understanding/**` plus planning/evidence artifacts.

## Contract

- [x] Define internal component semantic facts: group kind, text role, action role, asset/vector hint, layout intent, provenance, confidence, ambiguity, and unresolved `unclassified` reason.
- [x] Define source-consumption evidence fields for component recognition movement, text/action readiness movement, section semantic coverage, asset-vs-raster/internal component classification, and remaining `unclassified` findings.
- [x] Preserve additive/backward-compatible Design IR behavior for existing consumers.
- [x] Run `openspec validate extract-exp03-internal-component-semantics-for-fallback-sections --strict`.

## Implementation

- [x] Implement focused `packages/design-understanding/**` modules; do not grow broad logic in `index.ts`.
- [x] Add targeted tests for supported extraction, unsupported/unclassified preservation, provenance/confidence/ambiguity, and no benchmark-specific keying.
- [x] Refresh Experiment 03 Design IR/source-consumption evidence using existing source artifacts if required by the implementation plan.
- [x] Keep `packages/project-generator/**`, generated app output, provider artifacts, accepted baselines, screenshots/source, and visual thresholds unchanged.

## Verification

- [x] Run targeted `packages/design-understanding` tests.
- [x] Run Experiment 03 source-consumption or equivalent Design IR evidence workflow without page generation.
- [x] Record Semantic Coverage Gate and Raster Fallback Budget interpretation: component recognition, text/action readiness, section semantic coverage, asset-vs-raster/internal component classification, and remaining `unclassified` findings.
- [x] Record protected-scope evidence proving no `packages/project-generator/**`, generated output, provider artifacts, accepted baselines, screenshots/source, or thresholds changed.
- [x] Run OpenSpec status/validation, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check`.
- [x] Record allowed and forbidden claims in `VERIFICATION.md` and `SUMMARY.md`.

## Architecture Drift Check

- [x] Confirm OpenSpec spec, implementation, evidence, and roadmap agree.
- [x] Confirm `docs/architecture/project-generator-system-roadmap.md` names the next real candidate after this change completes, or records why no selection is safe.
- [x] Confirm Visual Diff Hard Gate is not bypassed or misused for this non-output change.
- [x] Confirm no runtime instruction regeneration is required, or run Agent Fabric generate/check if required.
