# Capability Promotion Decision After Dependency Determinism

## Decision Summary

This phase closes the current roadmap item by assigning one lifecycle decision to each implemented `project-generator` capability. It does not promote any capability by itself, does not update accepted baselines, and does not change generated output.

| Capability | Problem-space category | Decision | Next concrete change | Reason |
| --- | --- | --- | --- | --- |
| Font Metrics and Fallback | Typography / Font Metrics and Fallback | `baseline-sync-required` | `sync-font-metrics-baseline-after-dependency-determinism` | Strongest available evidence: implementation is complete, Experiment 01 improved and Experiment 02 stayed visual-safe/neutral, and dependency determinism removed the previous manifest-range blocker; accepted generated-source/baseline replacement still requires explicit baseline-sync authority. |
| Responsive Constraints | Responsive Reflow / Sizing Constraints | `holdout-required` | after Font Metrics baseline-sync, create a holdout/cross-experiment verification change if still needed | Implementation and Experiment 02 responsive/visual safety exist, but there is no uncontaminated holdout or cross-experiment proof sufficient for promotion. |
| Layout Stack / Repeated Section Composition | Repeated Component Composition / Layout Stack | `defer` | no immediate implementation; reconsider after baseline-sync and holdout evidence | Implementation is bounded and visual-safe for Experiment 02, but per-region delta is neutral and capability effect is not proven. Promotion and further implementation would be premature. |

## Gate Matrix

| Gate | Font Metrics | Responsive Constraints | Layout Stack |
| --- | --- | --- | --- |
| Implementation seam | Pass: focused typography seam with fallback reporting. | Pass: bounded responsive constraints seam. | Pass: bounded repeated-section composition seam. |
| Visual safety | Pass: Exp01 mismatch `0.008882187661577817 <= 0.01`; Exp02 mismatch `0.009114063539587491 <= 0.01`. | Pass: Exp02 visual/responsive safety evidence exists. | Pass: Exp02 visual safety evidence exists. |
| Delta evidence | Partial positive: Exp01 improved, Exp02 neutral. | Insufficient for promotion: safety exists, stable improvement not proven. | Neutral: region delta total `0` pixels versus prior responsive candidate. |
| Capability effect | Plausible and strongest among current capabilities; bounded to covered experiments. | Plausible for responsive behavior, but promotion requires holdout/cross-experiment proof. | Unproven for visual improvement; implementation effect is neutral in covered evidence. |
| Generated-source drift | Blocking for accepted baseline replacement until baseline-sync accepts current generated-source drift. | Classified for implementation, not sufficient for promotion or baseline replacement. | Classified for implementation, not sufficient for promotion or baseline replacement. |
| Dependency determinism | Previous manifest-range blocker resolved by `implement-generated-runtime-dependency-determinism-policy`; generated manifests now use exact direct versions. | Direct dependency determinism no longer the current blocker. | Direct dependency determinism no longer the current blocker. |
| Baseline-sync readiness | Next required step; this phase cannot update accepted baselines. | Not next; requires stronger generalization evidence first. | Not next; neutral effect makes baseline-sync inappropriate. |
| Holdout/cross-experiment | Useful later for promotion, but baseline-sync is the immediate blocker. | Required before promotion. | Not enough effect to justify immediate holdout; defer. |
| Architecture drift | Pass with caveat: promotion still forbidden until baseline-sync and later promotion gates pass. | Pass with caveat: keep as implemented-but-not-promoted. | Pass with caveat: keep as implemented-but-not-promoted and deferred. |
| High-impact `unclassified` | None that should block baseline-sync preflight; baseline-sync must still classify generated-source drift. | Generalization uncertainty blocks promotion. | Capability effect uncertainty blocks promotion. |

## Rejected Decisions

### Font Metrics

- Rejected `promote`: accepted generated-source/baseline replacement has not happened, and promotion requires baseline-sync plus holdout/cross-experiment rationale.
- Rejected `defer`: dependency determinism removed the previous immediate blocker, and Font Metrics has the strongest visual/effect evidence among current capabilities.
- Rejected `kill`: evidence shows bounded value rather than harmful or irrelevant behavior.
- Rejected `holdout-required` as the immediate next state: holdout may still be required for later promotion, but baseline-sync is the next concrete gate.

### Responsive Constraints

- Rejected `promote`: no uncontaminated holdout or cross-experiment proof.
- Rejected `baseline-sync-required` as immediate next state: baseline-sync would not prove generalization; holdout evidence is the missing gate.
- Rejected `kill`: implementation is visual-safe and still plausibly valuable.
- Rejected `defer`: this would be less precise than the known missing gate, which is holdout/cross-experiment evidence.

### Layout Stack

- Rejected `promote`: region delta is neutral and capability effect is unproven.
- Rejected `baseline-sync-required`: there is no demonstrated positive capability effect to baseline-sync.
- Rejected `holdout-required` as immediate next state: running holdout before effect signal would spend evidence budget on a weak candidate.
- Rejected `kill`: the seam is bounded and may become useful after stronger attribution; current evidence supports defer, not removal.

## Next Concrete Change

Initialize `sync-font-metrics-baseline-after-dependency-determinism` as a `baseline-sync` work-mode change.

Minimum scope for that next change:

- Use dependency determinism evidence from `implement-generated-runtime-dependency-determinism-policy`.
- Re-run or inspect Font Metrics Experiment 01/02 candidate generated-source and visual evidence as needed.
- Decide whether accepted generated-source and visual baselines may be updated for Font Metrics.
- Do not claim stable promotion or global mismatch reduction from baseline-sync alone.
- If baseline-sync exposes unresolved semantic generated-source drift, stop and classify/split rather than accepting the baseline.

## Issue Analysis

Problem: The project had implemented multiple generator capabilities without converting evidence into lifecycle decisions.
Problem Type: Evidence Gap, Workflow Routing Gate, Baseline Drift, Promotion Gate risk.
Affected Gate: Promotion Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate, Architecture Drift Gate.
Evidence Observed: Font Metrics has the strongest bounded delta/effect evidence but still lacks accepted baseline replacement; Responsive Constraints is safe but lacks holdout; Layout Stack is safe but neutral in region delta.
First-Principles Impact: Stable generator improvement can only be claimed when a capability changes output for the right reason, remains safe, generalizes, and has accepted baseline/source state aligned.
Root Cause: Prior changes correctly stopped before overclaiming, but the roadmap now needs lifecycle state closure.
Adversarial Objections: This decision might still be too conservative because no capability is promoted; however, promoting before baseline-sync/holdout would collapse separate gates and recreate the earlier overclaim problem. This decision might also underuse Layout Stack, but current region delta gives no effect signal.
Decision: Route Font Metrics to baseline-sync, Responsive Constraints to holdout-required, and Layout Stack to defer.
Minimal Fix: record explicit lifecycle decisions and one concrete next change.
Durable Fix: use the new `generator-capability-promotion-decision` spec for future lifecycle decisions.
Verification Evidence: archived implementation summaries, visual reports, generated-source drift reports, dependency determinism report, roadmap, and architecture criteria.
Allowed Claims: lifecycle decisions are recorded; Font Metrics is the next baseline-sync candidate; Responsive needs holdout; Layout Stack is deferred.
Forbidden Claims: no capability is promoted; stable mismatch reduction is not proven; accepted baseline replacement is not authorized; global generator improvement is not proven.

## Allowed Claims

- The roadmap promotion/kill decision point is resolved for the three currently implemented capabilities.
- Font Metrics is the next concrete `baseline-sync` candidate.
- Responsive Constraints needs holdout/cross-experiment evidence before promotion.
- Layout Stack is deferred because current covered evidence is neutral.

## Forbidden Claims

- Font Metrics is promoted.
- Responsive Constraints is promoted.
- Layout Stack is promoted.
- Any accepted baseline has been replaced.
- Stable mismatch reduction has been proven.
- The generator has globally improved across design types.
