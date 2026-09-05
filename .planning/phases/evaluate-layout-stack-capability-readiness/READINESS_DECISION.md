# Readiness Decision: evaluate-layout-stack-capability-readiness

## Decision Summary

- Candidate: `Layout Stack`
- Readiness outcome: `more-evidence-required`
- Decision status: evaluation complete, implementation not authorized
- Reason: existing Layout Stack probe evidence is safe and comparable, but it does not prove that current residual mismatch is recurring, generator-owned Layout Stack mismatch rather than Responsive Constraints, Typography, Asset/Vector, Token/Theme, source/Design IR, verification scaling, or generated-source drift.
- Next safe requirement: run residual mismatch attribution after the Responsive Constraints implementation and generated-source comparator tightening, then re-score Layout Stack against other candidates with region-level visual/source evidence.

## Evidence Characterization

| Evidence | What it proves | What it does not prove |
| --- | --- | --- |
| `.planning/phases/select-next-generator-capability-after-font-metrics/SUMMARY.md` | Post-Font Metrics selection ended in `no-output-capability-selected`; residual mismatch was high-impact `unclassified`. | It does not select Layout Stack or any output-affecting capability. |
| `.planning/phases/assess-residual-mismatch-baseline-readiness/SUMMARY.md` | Residual/baseline readiness previously required split investigation before output capability selection. | It does not establish Layout Stack ownership for residual mismatch. |
| `.planning/phases/run-first-governed-capability-discovery-probe-batch/SUMMARY.md` | Typography, Layout Stack, and Responsive Constraints all gained governed visual/source evidence; Responsive Constraints won the batch ranking. | Probe ranking does not implement, promote, replace baseline, or prove stable mismatch reduction. |
| `.planning/phases/add-layout-stack-probe-mode/VERIFICATION.md` | `layout-stack-probe` passed with dependency preflight, `expected-capability-drift`, browser screenshot, visual diff evidence, and mismatch ratio `0 <= 0.01`. | Passing a single Experiment 01 isolated probe does not show recurring Layout Stack-owned residual mismatch or cross-design impact. |
| `.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md` | Responsive Constraints is implemented as a bounded seam; Experiment 02 visual/responsive evidence is safe and neutral; generated-source baseline replacement remains deferred. | Responsive implementation does not promote a capability, replace accepted baseline, or prove the next residual issue belongs to Layout Stack. |
| `.planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md` | Comparator evidence can separate candidate generated-source drift and dependency drift for gates. | Comparator evidence does not by itself explain visual mismatch ownership. |
| `.planning/phases/tighten-format-only-drift-classification/SUMMARY.md` | Code-like source drift now fails closed unless stronger equivalence proof exists. | This makes evidence safer, but does not select the next generator capability. |
| `docs/architecture/project-generator-system-roadmap.md` | Layout Stack may be evaluated only after evidence shows recurring layout primitive/component-structure mismatch not better explained by other categories. | Roadmap order is provisional and not a selection approval. |

## Attribution Records

| ID | Stage | Category | Candidate Capability | Confidence | Evidence | Reason | Impact | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| LS-01 | `project-generator` | Layout primitives / component composition | `Layout Stack` | medium for safe probe execution; low for next implementation readiness | `.planning/phases/add-layout-stack-probe-mode/VERIFICATION.md` | The isolated probe can change layout-stack candidate output and pass visual/source gates on Experiment 01. | Supports candidate comparability, not implementation selection. | classified as candidate evidence only |
| RC-01 | `project-generator` | Responsive behavior / geometry and constraints | `Responsive Constraints` | high for bounded implementation safety on Experiment 02; low for promotion | `.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md` | Responsive seam is implemented and covered by visual/responsive evidence, but visual delta is neutral and baseline replacement is deferred. | Reduces urgency to jump directly to Layout Stack; suggests residual attribution should be re-run after Responsive. | classified, implementation-complete-not-promoted |
| GS-01 | `delivery-runner` / candidate gate | Framework adapter emission / generated-source drift | Generated-source comparator and dependency determinism | high for safer gate classification | `.planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md`, `.planning/phases/tighten-format-only-drift-classification/SUMMARY.md` | Source drift classification is now safer and more conservative. | Enables better future selection evidence, but does not identify Layout Stack mismatch ownership. | classified as evidence infrastructure |
| U-01 | unknown | `unclassified` | unknown | high impact | `.planning/phases/select-next-generator-capability-after-font-metrics/SUMMARY.md`, current lack of post-Responsive region-level residual attribution | Existing residual mismatch was previously unclassified, and no fresh post-Responsive region-level attribution proves Layout Stack ownership. | Blocks selecting Layout Stack for implementation in this change. | blocking `unclassified` |

## Unclassified Findings

- `U-01`: post-Font Metrics residual mismatch remains insufficiently attributed after later Responsive and generated-source work. It could still belong to layout primitives, responsive constraints, typography, assets, tokens, upstream IR/source understanding, verification scaling, or generated-source drift.
- Blocking impact: yes, because it can change candidate ranking, owner-stage attribution, follow-up contract, kill criteria, and visual target.
- Required next step: produce a residual mismatch attribution report using current generator behavior after Responsive Constraints and comparator tightening, preferably with region-level or category-level evidence across Experiment 01/02 and any available holdout.

## Candidate Comparison

| Candidate / Explanation | Evidence For | Evidence Against Immediate Selection | Decision |
| --- | --- | --- | --- |
| `Layout Stack` | Safe governed probe exists; visual mismatch `0 <= 0.01` in the isolated Experiment 01 layout probe; source drift is `expected-capability-drift`. | Probe is isolated and single-design; no current residual report proves recurring Layout Stack-owned mismatch after Responsive Constraints; roadmap forbids selecting it because it appears foundational. | Do not select yet; require more evidence. |
| Responsive Constraints follow-up | Responsive Constraints was the probe-batch winner and now has bounded implementation evidence on Experiment 02. | Implementation visual delta is neutral, not promoted; further work should not continue blindly without residual attribution. | Use as part of current baseline for attribution, not as automatic next capability. |
| Typography stabilization | Typography probe passed and Font Metrics already addressed the lane. | Prior Font Metrics result was Experiment 01 slight improvement / Experiment 02 neutral; Typography is less likely to be the next broad mismatch driver without new evidence. | Defer unless residual attribution reopens typography. |
| Asset and Vector Handling | Could explain visual differences involving images/icons/vector fidelity. | No current evidence in this change isolates residual mismatch to assets over layout/responsive/source/verification causes. | Keep as candidate; not selected. |
| Token and Theme Emission | Could matter for cross-page consistency and design-system reuse. | Current experiments do not show cross-page token reuse as the highest next mismatch driver. | Keep for later, likely after Experiment 03/design-system evidence. |
| Source ingest / design-understanding / Design IR gap | Architecture allows non-generator ownership and warns against hidden generator inference. | If missing layout intent is not in IR, implementing Layout Stack in generator would be premature. | Must be ruled out before Layout Stack implementation. |
| Verification scaling gap | Visual evidence can be affected by scale, viewport, screenshot comparison, or rendering setup. | Current evidence is enough for safety checks but not enough for regional owner attribution. | Include in residual attribution. |
| Generated-source drift | Comparator is now stricter and safer. | Source drift evidence is necessary but not sufficient for visual ownership. | Keep as gate input, not capability selection proof. |

## Readiness Outcome

Outcome: `more-evidence-required`

Layout Stack is not ready to become the next implementation candidate from the current evidence alone. The strongest positive evidence is that `layout-stack-probe` can safely run and produce comparable visual/source evidence. The strongest blocking evidence is that the project still lacks post-Responsive, region-level residual mismatch attribution showing that the next meaningful visual gap is recurring, generator-owned Layout Stack behavior and not a different capability or upstream/downstream issue.

## Follow-Up Contract If Revisited

Before selecting Layout Stack for implementation, the follow-up selection or implementation change must provide:

- Residual mismatch attribution after current Responsive Constraints behavior is included.
- At least one concrete Layout Stack-owned mismatch record with owner stage, category, confidence, evidence, reason, impact, and status.
- Explicit Design IR facts needed by the generator, such as stack direction, grouping, spacing, alignment, wrapping, z/layer constraints, clipping, and ambiguity markers.
- A deterministic generator seam that does not depend on experiment id, file key, node id, page name, or fixture identity.
- Fallback/degraded behavior when required layout semantics are absent or ambiguous.
- Fresh Visual Diff Hard Gate evidence for any output-affecting implementation.
- Generated-source drift classification using the stricter comparator rules.
- Kill criteria if the effect is neutral, fixture-specific, upstream-owned, or hidden-intent-dependent.

## Allowed Claims

- Layout Stack readiness has been evaluated against current roadmap and evidence.
- Current evidence is sufficient to keep Layout Stack as a candidate.
- Current evidence is not sufficient to select Layout Stack for implementation.
- The next safe requirement is residual mismatch attribution after Responsive Constraints and generated-source comparator work.

## Forbidden Claims

- Layout Stack is implemented.
- Layout Stack is selected as the next implementation candidate.
- Layout Stack improves mismatch.
- Any capability is promoted.
- Any accepted baseline is replaced.
- The global generator is improved.
