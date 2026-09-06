# Capability Promotion Readiness

## Scope

- Change: `evaluate-generator-capabilities-promotion-readiness`
- Type: planning-only readiness evaluation.
- Evaluated capabilities:
  - `Font Metrics and Fallback`
  - `Responsive Constraints`
  - `Layout Stack / Repeated Section Composition`
- Business-code boundary: no `packages/**` edits, no generated output edits, no accepted baseline edits, and no evidence manifest mutation.

## Decision Summary

| Capability | Primary decision | Earliest blocking next action | Rationale |
| --- | --- | --- | --- |
| Font Metrics and Fallback | `needs-baseline-sync` | Normalize/decide generated-source and baseline-sync readiness for Font Metrics before promotion review. | It has the strongest effect evidence: Experiment 01 improved slightly and Experiment 02 was neutral while both visual gates passed. Promotion is still blocked by generated-source baseline drift and missing stable baseline-sync decision. |
| Responsive Constraints | `needs-holdout` | Run a responsive-specific holdout or cross-experiment evidence change before promotion. | The implementation seam and Experiment 02 responsive/visual safety passed, but the full-page mismatch delta was neutral and the current evidence does not prove a general responsive fidelity improvement. |
| Layout Stack / Repeated Section Composition | `defer` | Do not promote or continue broad Layout Stack work until stronger repeated-section effect evidence exists. | The seam is implemented and visually safe, but Experiment 02 region delta was neutral across Features, Testimonials, Pricing, Social proof, FAQ, Hero, and Footer; dependency drift also prevents baseline replacement. |

## Gate Definitions

| Gate | Meaning | Required for promotion |
| --- | --- | --- |
| Implementation Gate | Deterministic seam exists, is covered by focused tests, and preserves fallback. | yes |
| Visual Safety Gate | Fresh browser render and visual diff pass the configured threshold. | yes |
| Delta Gate | Evidence classifies output as safer, neutral, regressed, or inconclusive versus a comparable baseline. | yes |
| Capability Effect Gate | Observed output change is plausibly caused by the capability rather than unrelated source/runtime/dependency drift. | yes |
| Generated-Source Drift Gate | Drift is classified as expected capability, metadata/dependency, semantic unrelated, or `unclassified`. | yes |
| Baseline Sync Gate | Accepted generated-source and visual baseline replacement is current, approved, deferred, or blocked. | yes |
| Holdout / Cross-Experiment Gate | Evidence generalizes beyond the implementation fixture or has a documented holdout rationale. | yes |
| Architecture Drift Gate | No broad rewrite, experiment-specific branch, hidden inference, or weakened guardrail. | yes |

## Font Metrics and Fallback

### Evidence Inputs

- Summary: `.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md`
- Verification: `.planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md`
- Delta/effect: `.planning/phases/implement-font-metrics-fallback-capability/visual-delta-capability-effect.md`
- Spec: `openspec/specs/project-generator-font-metrics-fallback/spec.md`

### Readiness Matrix

| Gate | Result | Evidence | Blocking status |
| --- | --- | --- | --- |
| Implementation Gate | pass | Focused typography seam and tests recorded in summary; generated project exposes `typographyReport`. | not blocking |
| Visual Safety Gate | pass | Experiment 01 mismatch `0.008882187661577817 <= 0.01`; Experiment 02 mismatch `0.009114063539587491 <= 0.01`. | not blocking |
| Delta Gate | mixed | Experiment 01 improved from `0.00924021008517702` to `0.008882187661577817`; Experiment 02 remained neutral at `0.009114063539587491`. | not blocking for implementation; insufficient for stable promotion |
| Capability Effect Gate | bounded-pass | Typography output signals exist, but Experiment 01 improvement is not region-attributed enough to prove universal typography effect. | promotion blocking |
| Generated-Source Drift Gate | incomplete-modern-classification | Workflow wrappers exited `1` at generated-source hash alignment; archived comparison predates current generated-source drift schema. | blocking |
| Baseline Sync Gate | deferred | Accepted generated-source baselines were not updated. | blocking |
| Holdout / Cross-Experiment Gate | partial | Two covered experiments exist, but no independent holdout promotion run exists. | promotion blocking |
| Architecture Drift Gate | pass | Bounded seam, no experiment-specific branching, architecture docs updated. | not blocking |

### Decision

- Primary decision: `needs-baseline-sync`.
- Next safe action: create a separate Font Metrics baseline-sync/readiness change that replays current generated-source drift classification and decides whether baseline replacement is allowed before any promotion claim.
- Allowed claims: Font Metrics is implemented and visually safe in covered Experiment 01/02 evidence; Experiment 01 improved slightly and Experiment 02 is neutral.
- Forbidden claims: stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.

## Responsive Constraints

### Evidence Inputs

- Summary: `.planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md`
- Verification: `.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md`
- Spec: `openspec/specs/project-generator-responsive-constraints/spec.md`

### Readiness Matrix

| Gate | Result | Evidence | Blocking status |
| --- | --- | --- | --- |
| Implementation Gate | pass | Bounded responsive seam and tests were implemented with legacy fallback. | not blocking |
| Visual Safety Gate | pass | Experiment 02 mismatch `0.009114063539587491 <= 0.01`; desktop and mobile responsive evidence passed with no horizontal overflow. | not blocking |
| Delta Gate | neutral | Full-page Experiment 02 mismatch remained `0.009114063539587491`; no measurable full-page improvement. | promotion blocking |
| Capability Effect Gate | bounded/functional | Responsive behavior evidence supports no-overflow behavior, but full-page mismatch did not improve. | promotion blocking |
| Generated-Source Drift Gate | classified-enough-for-implementation | Drift was treated as expected/non-acceptance implementation drift, not accepted baseline replacement evidence. | baseline blocking |
| Baseline Sync Gate | deferred | Accepted generated-source baseline replacement was not performed. | promotion blocking |
| Holdout / Cross-Experiment Gate | missing | No independent responsive holdout or cross-experiment promotion evidence exists. | blocking |
| Architecture Drift Gate | pass | Bounded seam and no broad rewrite recorded. | not blocking |

### Decision

- Primary decision: `needs-holdout`.
- Next safe action: run a responsive-specific holdout or cross-experiment evidence change if promotion remains desired; do not promote from Experiment 02 neutral full-page delta alone.
- Allowed claims: Responsive Constraints is implemented and visually/responsively safe in covered Experiment 02 evidence.
- Forbidden claims: stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.

## Layout Stack / Repeated Section Composition

### Evidence Inputs

- Summary: `.planning/phases/implement-layout-stack-repeated-section-composition/SUMMARY.md`
- Verification: `.planning/phases/implement-layout-stack-repeated-section-composition/VERIFICATION.md`
- Implementation note: `.planning/phases/implement-layout-stack-repeated-section-composition/LAYOUT_STACK_IMPLEMENTATION.md`
- Region delta: `.planning/phases/implement-layout-stack-repeated-section-composition/layout-stack-region-delta.json`
- Spec: `openspec/specs/project-generator-layout-stack/spec.md`

### Readiness Matrix

| Gate | Result | Evidence | Blocking status |
| --- | --- | --- | --- |
| Implementation Gate | pass | Bounded Layout Stack seam applies only to `pricing`, `feature-section`, and `testimonial` sections and preserves fallback. | not blocking |
| Visual Safety Gate | pass | Experiment 02 mismatch `0.009114063539587491 <= 0.01`; browser render and responsive evidence passed. | not blocking |
| Delta Gate | neutral | Region delta report shows total mismatch `17534 -> 17534`, delta `0`. | promotion blocking |
| Capability Effect Gate | weak/neutral | Generated source contains Layout Stack classes, but visual delta did not improve covered regions. | promotion blocking |
| Generated-Source Drift Gate | mixed | `app/page.tsx` and `app/globals.css` are expected capability drift; `package.json` and `package-lock.json` remain dependency/runtime drift. | baseline blocking |
| Baseline Sync Gate | blocked | Candidate comparison reports generated-source failure and baseline sync blocked. | blocking |
| Holdout / Cross-Experiment Gate | missing | No independent repeated-section holdout shows positive effect. | blocking |
| Architecture Drift Gate | pass | Bounded seam, no broad layout compiler rewrite, no experiment-specific branching. | not blocking |

### Decision

- Primary decision: `defer`.
- Next safe action: do not promote or expand Layout Stack until stronger repeated-section effect evidence exists; revisit after holdout evidence or Design IR facts expose section/card composition more directly.
- Allowed claims: Layout Stack is implemented and visually safe in covered Experiment 02 evidence; current effect is neutral.
- Forbidden claims: stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.

## Cross-Capability Findings

1. Visual safety is now consistently measurable, but promotion readiness is not the same as safety.
2. The strongest candidate for near-term promotion work is Font Metrics, because it has two experiment runs and one positive visual delta.
3. Responsive Constraints has functional responsive evidence, but it needs a responsive-focused holdout rather than full-page desktop mismatch alone.
4. Layout Stack should not be killed because the seam is bounded and safe, but it should be deferred because the covered visual effect is neutral.
5. Generated-source and dependency drift continue to block accepted baseline replacement and promotion-level claims.

## Next Safe Roadmap Direction

Recommended next change:

`prepare-font-metrics-baseline-sync-readiness`

Purpose:

- Re-run or normalize Font Metrics generated-source drift using the current comparator semantics.
- Decide whether Font Metrics can proceed to baseline sync, needs holdout evidence first, or remains deferred.
- Keep accepted baseline replacement and promotion in a separate explicit change unless the new requirement scopes them directly.

## Issue Analysis

Problem: Implemented generator capability seams exist, but promotion state is unclear.
Problem Type: Acceptance Gap, Evidence Gap, Baseline Drift, Workflow Routing Gate.
Affected Gate: Delta Gate, Capability Effect Gate, Generated-Source Drift Gate, Baseline Sync Gate, Promotion Gate, Roadmap Routing Gate.
Evidence Observed: Font Metrics has mixed improved/neutral evidence; Responsive Constraints and Layout Stack are visually safe but neutral in Experiment 02; generated-source drift and dependency drift remain unresolved for promotion/baseline replacement.
First-Principles Impact: A generator capability should be promoted only when the system can prove both deterministic behavior and generalizable visual value; otherwise the project risks accumulating safe but non-value-producing seams.
Root Cause: Prior implementation changes intentionally stopped at bounded implementation evidence and did not perform baseline sync, holdout validation, or promotion decisions.
Adversarial Objections: Font Metrics improvement may be too small or fixture-specific; Responsive Constraints might matter for non-desktop behavior not captured by full-page mismatch; Layout Stack may need richer Design IR facts before visible effect appears.
Decision: do not promote any capability in this change; route Font Metrics to baseline-sync readiness, Responsive Constraints to holdout evidence, and Layout Stack to defer pending stronger effect evidence.
Minimal Fix: record readiness decisions and update roadmap direction.
Durable Fix: maintain a recurring promotion-readiness gate before adding more generator capabilities.
Verification Evidence: OpenSpec validation, Agent Fabric ready/complete checks, runtime drift check, git diff check, and no `packages/**` diff.
Allowed Claims: promotion-readiness was evaluated from archived evidence; next safe actions are identified.
Forbidden Claims: stable mismatch reduction, capability promotion, accepted baseline replacement, or global generator improvement.
