# Post-Responsive Residual Mismatch Attribution

## Decision Summary

- Change: `attribute-residual-mismatch-after-responsive-constraints`
- Scope: post-Responsive residual mismatch attribution for Experiment 02 evidence.
- Next safe action: `more-evidence-required`
- Capability selected: none
- Reason: current post-Responsive evidence proves visual/responsive safety and full source coverage, but the remaining visual mismatch is below threshold, aggregate, and not attributable to a specific generator capability at region/semantic level.

## Evidence Inventory

| Evidence | Path | Status | Key facts |
| --- | --- | --- | --- |
| Responsive Constraints implementation verification | `.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md` | available | Experiment 02 visual and responsive checks passed; generated-source baseline replacement deferred. |
| Visual verification report | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/verification-report.json` | available | Visual diff passed; mismatch ratio `0.009114063539587491` <= max `0.01`; no blockers. |
| Responsive report | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/responsive/report.json` | available | Desktop `1440x5344` and mobile `390x844` captured; horizontal overflow `false`; blockers `[]`. |
| Baseline comparison | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/reports/baseline-comparison.json` | available | Overall status `failed` only at `generated-source`; source, section, text, asset, runtime, responsive, maintainability, visual, and terminal-decision checks passed. |
| Generalization evaluation | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/generalization/evaluation.json` | available | Final acceptance `eligible`; mismatch ratio `0.009114063539587491`; blockers `[]`; known differences `[]`. |
| Failure taxonomy | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/generalization/failure-taxonomy.json` | available | `observedCategories: []`; no classified visual failure categories. |
| Design IR | `examples/experiment-02-generalization-challenge/artifacts/candidates/responsive-constraints-impl-exp02c/artifacts/design-ir.json` | available | 10/10 sections classified; 114/114 text mapped; 42/42 assets exported; ambiguities `0`. |
| Layout Stack readiness decision | `.planning/phases/evaluate-layout-stack-capability-readiness/READINESS_DECISION.md` | available | Layout Stack outcome was `more-evidence-required`; Layout Stack remained candidate but not selected. |

## Region-Level Residual Signal

The accepted target and generated desktop screenshot have matching compared dimensions `720x2672`, derived from logical viewport `1440x5344` with render scale/device scale factor `0.5`.

A local pixel-threshold scan was used only as diagnostic attribution input, not as a replacement for the accepted visual-diff report. Using RGB absolute-difference threshold `> 90`, approximate section-level residual distribution is:

| Region | Logical y range | Compared y range | Diff pixels | Region ratio | Interpretation |
| --- | ---: | ---: | ---: | ---: | --- |
| Navbar/header | 0-85 | 0-41 | 665 | 0.0220 | Small residual; not enough to isolate layout vs text/icon antialiasing. |
| Hero | 85-629 | 42-313 | 3,819 | 0.0195 | Non-blocking residual; no category-specific failure evidence. |
| Customer logos / integration graphic | 629-780 | 314-389 | 96 | 0.0018 | Very low residual; not capability-selection evidence. |
| Features | 780-1961 | 390-979 | 8,641 | 0.0203 | Higher residual, but aggregate-only; could involve layout, typography, icons/assets, or local rendering. |
| Social proof | 1961-2485 | 980-1241 | 6,598 | 0.0350 | Highest ratio region; still no semantic diff taxonomy or owner-stage proof. |
| Testimonials | 2485-2911 | 1242-1455 | 4,628 | 0.0300 | Higher residual; cannot distinguish typography/content/layout from aggregate pixels. |
| Pricing | 2911-3831 | 1456-1915 | 9,078 | 0.0274 | Highest absolute residual; candidate for future region-level attribution. |
| FAQ | 3831-4444 | 1916-2221 | 4,959 | 0.0225 | Non-blocking residual; not enough to select Layout Stack. |
| CTA | 4444-4807 | 2222-2403 | 1,023 | 0.0078 | Low residual. |
| Footer/trailing | 4807-5344 | 2404-2671 | 3,004 | 0.0156 | Low-to-moderate residual; no owner proof. |

## Evidence Gaps And Granularity

- Existing visual report is full-page and pass/fail oriented; it does not classify mismatch by semantic region or component type.
- The failure taxonomy reports no observed categories, so it cannot justify Layout Stack, Asset, Typography, or Token selection.
- Pixel-threshold section bands show where differences concentrate, but they do not prove cause.
- The generated-source baseline comparison still fails strict generated-source hash equality, although candidate gates other than generated-source pass.
- The current evidence is sufficient for visual safety and non-regression under the accepted threshold, but insufficient for capability-effect attribution.

## Attribution Records

| ID | Stage | Category | Candidate Capability | Confidence | Evidence | Reason | Impact | Blocking Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PR-01 | `verification-loop` / evidence granularity | N/A | N/A | high | `verification-report.json`, `failure-taxonomy.json`, section-band scan | The evidence proves pass/fail visual safety but not semantic mismatch ownership. | Blocks selecting a next output capability from this evidence alone. | blocking for selection |
| PR-02 | `project-generator` | Responsive behavior / geometry and constraints | Responsive Constraints follow-up | medium | `responsive/report.json`, Responsive Constraints verification | Desktop and mobile responsive checks pass with no overflow, so there is no clear responsive blocker. | Does not support immediate Responsive follow-up. | non-blocking |
| PR-03 | `delivery-runner` / generated-source comparison | Framework adapter emission / generated-source drift | Generated-source comparator / baseline sync | medium | `baseline-comparison.json` | Strict baseline comparison still fails only at generated-source hash; other gates pass. | Blocks accepted baseline replacement and promotion, but not this non-output attribution. | blocking for promotion/baseline, non-blocking for attribution |
| PR-04 | `design-understanding` / Design IR | Content and semantics / images and vector assets | unknown | low-to-medium | `design-ir.json` | Coverage is complete: 10/10 sections, 114/114 text, 42/42 assets, 0 ambiguities. This reduces evidence for upstream coverage gaps but does not prove visual equivalence. | Not enough to select or reject asset/token/layout candidates. | non-blocking |
| PR-05 | `unclassified` | `unclassified` | Layout Stack vs Typography vs Assets vs Tokens vs verification scaling | high impact | section-band residuals, no observed failure taxonomy categories | Residual pixels are concentrated in multiple content-heavy sections but lack semantic labels or cause evidence. | Blocks selecting Layout Stack or any output capability. | blocking for selection |

## Candidate Impact

| Candidate / Explanation | Current evidence | Decision impact |
| --- | --- | --- |
| Layout Stack | Layout probe is safe; post-Responsive residual has higher bands in content-heavy sections, but no semantic evidence ties those pixels to stack/grouping. | Keep as candidate; do not select. |
| Responsive Constraints follow-up | Desktop/mobile responsive checks pass and no horizontal overflow exists. | Do not select immediate follow-up from current evidence. |
| Typography stabilization | Text is fully mapped and Font Metrics already addressed typography; residual could include font rendering but current evidence lacks text-specific attribution. | Keep as possible explanation, not selected. |
| Asset and Vector Handling | Assets are fully exported/referenced; residual could include asset rendering details, but no failure category identifies assets. | Keep as possible explanation, not selected. |
| Token and Theme Emission | No cross-page or design-system token reuse evidence in this change. | Defer until Experiment 03 or multi-page evidence. |
| Source/Design IR | Coverage is strong and ambiguities are zero, reducing but not eliminating upstream ownership. | Non-generator ownership must remain possible for future region-level findings. |
| Verification scaling | Full-page visual pass plus section-band scan shows aggregate residual; the lack of region semantic diff is an evidence tooling limitation. | Strong candidate for next follow-up: add/produce region-level residual attribution evidence. |
| Generated-source drift | Strict hash mismatch remains; comparator tightening improves safety but accepted baseline replacement remains separate. | Blocks promotion/baseline replacement; not enough to select a visual capability. |

## Next Safe Action

Decision: `more-evidence-required`

The next safe action is to produce region-level residual attribution evidence rather than implementing Layout Stack or another generator capability. The evidence should connect diff regions to semantic sections/components and, where possible, to Design IR facts or source artifacts. If this cannot be produced from existing reports, create a small evidence-tooling follow-up in `verification-loop` or `delivery-runner` that reports region/category-level mismatch attribution without changing generated output.

## Allowed Claims

- Post-Responsive evidence has been inventoried and classified.
- Current evidence proves visual/responsive safety under accepted thresholds.
- Current evidence is insufficient to select Layout Stack or any other next output-affecting generator capability.
- The next safe work is region-level residual attribution evidence or evidence-tooling to produce it.

## Forbidden Claims

- Layout Stack, Responsive follow-up, Typography, Assets, or Tokens are selected for implementation.
- Any generator capability is implemented by this change.
- Stable mismatch reduction has been proven.
- Any capability is promoted.
- Any accepted baseline is replaced.
- The global generator has improved.
