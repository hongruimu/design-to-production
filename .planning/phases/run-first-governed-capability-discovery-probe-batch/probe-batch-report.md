# Probe Batch Report: run-first-governed-capability-discovery-probe-batch

## Current Decision

- **Decision:** `select-for-implementation`
- **Selected candidate:** `responsive-constraints`
- **Reason:** all three planned probes now have governed visual/source evidence, and Responsive Constraints is the strongest next implementation candidate because it is the only first-batch candidate tied to Experiment 02 mobile/generalization behavior after Typography and Layout evidence proved safe but not independently mismatch-improving.
- **Ranking:** Responsive Constraints first, Layout Stack second, Typography Stabilization third.
- **Baseline replacement:** none.
- **Promotion:** none.

## Ranking Table

| Rank | Candidate | Evidence | Decision Rationale | Boundary |
| --- | --- | --- | --- | --- |
| 1 | Responsive Constraints | `passed`; source `expected-capability-drift`; visual mismatch `0 <= 0.01`; viewport `390x844`; Experiment 02 mobile baseline | Best next implementation candidate because it targets the remaining responsive/generalization problem-space and completes the three-candidate evidence set without touching default generator behavior. | Selected for a later implementation change only; no promotion or mismatch-improvement claim. |
| 2 | Layout Stack | `passed`; source `expected-capability-drift`; visual mismatch `0 <= 0.01`; viewport `1440x4083`; Experiment 01 baseline | Safe and isolated, but current evidence is less tied to the Experiment 02 responsive/generalization gap and does not prove a stronger capability effect than Responsive. | Keep as fallback or follow-up after responsive seams clarify container/layout constraints. |
| 3 | Typography Stabilization | `passed`; source `expected-capability-drift`; visual mismatch `0.00006497129017334748 <= 0.01`; viewport `1440x4083`; Experiment 01 baseline | Safe but lower priority because Font Metrics already addressed the typography lane and this probe introduces a small visual delta rather than a clearer next-system capability. | Keep for later typography polish, not the next output capability. |

## Issue Analysis

Problem: ranking could overclaim capability improvement because all probes pass safety gates but do not prove stable mismatch reduction.
Problem Type: `Evidence Gap`, `Capability Effect Attribution`, `Promotion Gate`, and `Gate Bypass Risk`.
Affected Gate: Visual Diff Hard Gate, Delta Gate, Capability Effect Gate, Baseline Sync Gate, Promotion Gate, future implementation selection.
Evidence Observed: all three probes have `passed` reports, `expected-capability-drift` source classification, visual mismatch under `0.01`, and no blockers; Typography/Layout are on Experiment 01 desktop, Responsive is on Experiment 02 mobile.
First-Principles Impact: Visual safety means a candidate can be explored without breaking covered fixtures; it does not prove default generator improvement. The next implementation candidate should be selected by problem-space relevance plus safe isolated evidence, not by raw mismatch alone.
Root Cause: the first probe batch produces candidate-ranking evidence, not a full implementation delta or promotion proof.
Adversarial Objections: raw mismatch would rank Layout and Responsive as tied; cross-experiment probes are not perfectly comparable; Responsive has only one mobile viewport; no candidate has proven stable improvement over generated-output baseline.
Decision: select `responsive-constraints` for a later implementation change, while explicitly forbidding promotion, baseline replacement, and stable mismatch-improvement claims from this batch.
Minimal Fix: record a bounded `select-for-implementation` decision with required follow-up evidence gates.
Durable Fix: require the next Responsive implementation change to prove safety, delta, capability effect, source drift constraints, and holdout or cross-experiment behavior before any promotion.
Verification Evidence: probe reports and visual reports listed below; OpenSpec and Agent Fabric checks must pass before archive.
Allowed Claims: `responsive-constraints` is the selected next implementation candidate.
Forbidden Claims: Responsive is not implemented, promoted, baseline-replacing, stable, or proven to reduce mismatch.

## Runner Prerequisite

- `add-deterministic-governed-probe-runner` is archived at `openspec/changes/archive/2026-09-04-add-deterministic-governed-probe-runner/`.
- `add-typography-stabilization-probe-mode` added the first candidate intervention mode.
- `add-layout-stack-probe-mode` added the second candidate intervention mode.
- `add-responsive-constraints-probe-mode` added the third candidate intervention mode.
- The active batch consumed the runner via `npm run probe:governed`.

## Candidate Probe Attempts

| Candidate | Manifest | Status | Dependency | Source Diff | Visual Diff | Blocker |
| --- | --- | --- | --- | --- | --- | --- |
| Typography Stabilization | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/manifest.json` | `passed` | `passed` | `expected-capability-drift` | `passed`, mismatch `0.00006497129017334748` <= `0.01` | none |
| Layout Stack | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/manifest.json` | `passed` | `passed` | `expected-capability-drift` | `passed`, mismatch `0` <= `0.01` | none |
| Responsive Constraints | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json` | `passed` | `passed` | `expected-capability-drift` | `passed`, mismatch `0` <= `0.01` | none |

## Evidence Artifacts

| Candidate | Probe Report | Source Diff Report | Visual Report |
| --- | --- | --- | --- |
| Typography Stabilization | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/reports/probe-report.json` | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/reports/source-diff-classification.json` | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/typography-stabilization/experiment-01-cruip-simple-light/typography-stabilization-probe-20260904/reports/visual-diff.json` |
| Layout Stack | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/probe-report.json` | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/source-diff-classification.json` | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/layout-stack/experiment-01-cruip-simple-light/layout-stack-probe-20260904/reports/visual-diff.json` |
| Responsive Constraints | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/probe-report.json` | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/source-diff-classification.json` | `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/reports/visual-diff.json` |

## Required Follow-Up Contract

A later Responsive implementation change must record:

- Required Design IR facts: viewport dimensions, section bounds, content/container bounds, source artifact dimensions, token facts, and ambiguity markers for unresolved layout intent.
- Generator seam expectations: responsive constraints must be compiled through a deterministic generator seam, not manual generated-source edits.
- Fallback expectations: if responsive facts are missing, generated output must fail closed or use conservative container constraints without promotion claims.
- Visual evidence requirements: at least Experiment 02 mobile evidence plus any chosen desktop/holdout evidence; Visual Diff Hard Gate remains mandatory.
- Source drift constraints: expected responsive/container CSS or generated structure only; typography, asset, dependency, or unrelated semantic drift blocks promotion.
- Kill criteria: horizontal overflow, missing mobile screenshot, missing source classification, broad unclassified drift, baseline writes, or inability to attribute effect to responsive constraints.

## Allowed Claims

- Typography, Layout Stack, and Responsive Constraints candidate probe evidence was collected through the governed runner.
- Responsive Constraints is selected for a later implementation change.
- The probe batch can complete as an evidence/ranking change after validation passes.

## Forbidden Claims

- Do not claim Responsive Constraints is implemented or promoted.
- Do not claim stable visual mismatch reduction.
- Do not update accepted baselines or generated-source baselines.
- Do not claim default `project-generator` behavior changed or improved.
- Do not treat any probe artifact as accepted production output.

## Next Safe Action

Archive this probe batch after handoff completion, then initialize a separate Responsive Constraints implementation change using the follow-up contract above.
