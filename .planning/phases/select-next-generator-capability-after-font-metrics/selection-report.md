# Post-Font Metrics Generator Capability Selection Report

## Decision

- **Decision status:** `no-output-capability-selected`.
- **Next safe requirement:** produce residual visual mismatch attribution and baseline-sync readiness before implementing another output-affecting `project-generator` capability.
- **Reason:** Font Metrics is implemented and visually safe for covered Experiment 01/02 evidence, but it is not promoted; the available evidence does not isolate remaining mismatch regions well enough to select `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, or `Token and Theme Emission` without mixing causes.
- **Project boundary:** planning artifacts and architecture roadmap only; no `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence are modified by this selection change.

## Prior Capability State

| Gate | Status | Evidence | Decision Impact |
| --- | --- | --- | --- |
| Implementation | complete | `.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md` | Font Metrics seam exists and can be used as prior capability context. |
| Visual safety | bounded pass | Experiment 01 and 02 candidate mismatches are below `0.01`. | Covered fixtures are safe; this does not prove future improvement. |
| Visual delta | mixed | Experiment 01 improved by `-0.00035802242359920383`; Experiment 02 is neutral. | Improvement is not stable enough for promotion. |
| Capability effect | bounded | Typography output signals exist, but region-level attribution is absent. | Cannot claim typography as the proven cause of all visual deltas. |
| Baseline sync | deferred | Both wrapper commands failed at `generated-source` baseline hash alignment while candidates are visually eligible. | New output-affecting work would mix unresolved baseline drift with new deltas. |
| Promotion | not promoted | Font Metrics archive status is `implementation-complete-not-promoted`. | The next change must not treat Font Metrics as a stable promoted baseline. |

## Residual Attribution

The available evidence proves full-page visual safety and aggregate mismatch deltas, but it does not include region-level visual diff attribution. Residual mismatch therefore cannot be deterministically assigned to a single next generator capability.

| Finding | Stage | Problem-Space Category | Candidate Capability | Confidence | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Remaining Experiment 01 full-page mismatch after Font Metrics | `project-generator` or upstream/downstream unknown | `unclassified` | unknown | low | blocks output-capability selection | `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/artifacts/verification-report.json`, visual diff image path recorded in Font Metrics evidence. |
| Remaining Experiment 02 full-page mismatch after Font Metrics | `project-generator` or upstream/downstream unknown | `unclassified` | unknown | low | blocks output-capability selection | `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/artifacts/verification-report.json`, visual diff image path recorded in Font Metrics evidence. |
| Generated-source baseline hash mismatch | `project-generator` or acceptance baseline workflow unknown | Framework adapter emission / `unclassified` | baseline-sync readiness | medium | blocks baseline replacement and promotion | Font Metrics `visual-delta-capability-effect.md` records `generated-source / eligible` for both experiments. |

### `unclassified` Rationale

The `unclassified` findings are high-impact because they directly affect which output-producing capability should be implemented next. They are not safe to ignore: choosing a layout, responsive, asset, token, or typography follow-up without attribution would turn the scorecard into intuition and weaken future visual-delta claims.

## Candidate Scorecard

Weights follow `docs/architecture/project-generator-capability-system-adversarial-review.md`: visual-fidelity impact 30%, recurrence 20%, cross-design relevance 20%, observability/testability 15%, semantic readiness 10%, migration safety 5%.

| Candidate | Visual Impact /30 | Recurrence /20 | Cross-Design /20 | Observability /15 | Semantic Readiness /10 | Migration Safety /5 | Total /100 | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Layout Stack | 18 | 14 | 18 | 8 | 5 | 3 | 66 | deferred |
| Responsive Constraints | 14 | 12 | 16 | 7 | 4 | 3 | 56 | deferred |
| Asset and Vector Handling | 12 | 10 | 14 | 9 | 6 | 4 | 55 | deferred |
| Token and Theme Emission | 8 | 12 | 18 | 10 | 7 | 4 | 59 | deferred |
| Typography stabilization | 10 | 16 | 18 | 13 | 8 | 4 | 69 | deferred as output capability; keep as evidence/baseline follow-up |

### Scorecard Interpretation

- Typography stabilization ranks highest because it has the strongest current evidence trail, but it should not be another output-affecting typography implementation until baseline sync and capability-effect attribution are settled.
- Layout Stack remains promising because layout mismatches are likely cross-design and foundational, but the evidence does not prove the residual mismatch belongs to layout rather than typography, assets, tokens, upstream IR, or comparison scaling.
- Token and Theme Emission is cross-design and observable, but current mismatch evidence does not show it is the smallest visual-impact slice.
- Responsive Constraints should wait until layout and typography evidence are separated; otherwise viewport behavior and layout primitive defects will be conflated.
- Asset and Vector Handling should wait for explicit evidence separating asset fidelity from layout and style issues.

## Issue Analysis Record

```text
Problem: Selecting the next output-affecting generator capability after Font Metrics could be unsupported by available evidence.
Problem Type: Evidence sufficiency / capability selection governance.
Affected Gate: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, Visual Diff Hard Gate follow-up contract.
Evidence Observed: Font Metrics is implementation-complete-not-promoted; Exp01 improved slightly, Exp02 was neutral; baseline-source hash sync is deferred; no region-level residual attribution exists.
First-Principles Impact: A generator capability should compile explicit design facts into deterministic output and prove effect through visual evidence. Without attribution, selection optimizes for intuition rather than measured mismatch causes.
Root Cause: The previous change proved a typography seam and bounded visual safety, but did not produce residual mismatch attribution or baseline-sync acceptance.
Adversarial Objections: Layout Stack may be foundational; however, foundational importance is not evidence. Typography may deserve promotion; however, one improved and one neutral fixture is insufficient. Baseline sync may be mechanical; however, unresolved source hash drift would contaminate future visual-delta comparisons.
Decision: Do not select an output-affecting generator capability in this change. Select the next safe requirement as residual mismatch attribution plus baseline-sync readiness.
Minimal Fix: Update roadmap and planning artifacts to remove stale Font Metrics-as-next wording and require attribution before implementation.
Durable Fix: Future capability implementation changes must consume an attribution report that maps residuals to problem-space layers or preserves high-impact `unclassified` blockers.
Verification Evidence: OpenSpec validation, Agent Fabric doctor, generated runtime drift check, git diff check, and packages/examples clean status.
Allowed Claims: This change records a post-Font Metrics selection decision and follow-up contract.
Forbidden Claims: Do not claim a new generator capability was implemented, Font Metrics was promoted, baseline replacement was approved, or visual mismatch was reduced by this planning-only change.
```

## Follow-Up Contract

The next requirement should be planning/evidence-oriented unless the user explicitly accepts the risk of implementing against incomplete attribution.

Required follow-up outputs:

- Residual visual mismatch attribution report for Experiment 01 and Experiment 02.
- Baseline-sync decision for generated-source hash changes: accept, reject, or split investigation.
- Candidate capability scorecard refreshed from residual regions, not aggregate full-page mismatch alone.
- Explicit `unclassified` list with blocking/non-blocking status.
- For any selected output-affecting implementation, a Visual Diff Hard Gate with target/generated screenshots, diff report, threshold, viewport, command, timestamp, and pass/fail result.

## Allowed Claims

- This phase completed a post-Font Metrics selection review.
- No output-affecting generator capability is selected for immediate implementation because evidence is insufficient.
- The next safe work item is residual mismatch attribution and baseline-sync readiness.
- Layout Stack and other candidates remain eligible but deferred pending evidence.

## Forbidden Claims

- Do not claim `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, or Typography stabilization is selected for implementation by this change.
- Do not claim Font Metrics is stable, promoted, or universally mismatch-reducing.
- Do not claim accepted baselines should be replaced.
- Do not claim this planning-only change improves visual mismatch.

