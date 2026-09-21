# Experiment 03 Post-Pass Fallback Reliance Assessment

## Decision

- **Selected outcome:** `split-upstream-downstream`
- **Next safe change candidate:** `classify-experiment-03-semantic-section-components`
- **Work mode:** `promotion-readiness`
- **Output-affecting:** no
- **Visual Diff Hard Gate for this change:** not applicable; this assessment consumes archived visual evidence and does not regenerate output.

## Evidence Consumed

- Final visual evidence report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- Run id: `experiment-03-2026-09-10T03-08-04-014Z`
- Status: `visual-evidence-passed`
- Visual matrix: 14/14 passed, 0 blocked
- Threshold: 0.01
- Highest mismatch ratio: 0.007827812643958012

## Fallback Reliance

- Total measured sections: 110
- Sections with visual-region fallback: 103
- Visual-region fallback count: 103
- Fallback reliance ratio: 93.64%
- Non-fallback semantic section ratio: 6.36%

**Interpretation:** Experiment 03 achieved a valid configured visual pass, but the pass is fallback-assisted. It must not be treated as proof that the system has strong semantic generation or maintainable component extraction.

## Semantic Coverage

- Text nodes: 14
- Buttons: 0
- Nested content items: 35
- Nested text: 14
- Nested button-like items: 21
- Nested content per section: 0.318

The semantic signal exists, but it is far smaller than the number of rendered sections. The current output is visually strong for the configured matrix but not yet semantically strong.

## Per-Target Summary

| Page | Viewport | Mismatch | Threshold | Sections | Fallback Sections | Nested Content |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| landing | desktop | 0.000336 | 0.01 | 11 | 11 | 2 |
| landing | mobile | 0.002226 | 0.01 | 11 | 10 | 3 |
| features | desktop | 0.000000 | 0.01 | 9 | 9 | 2 |
| features | mobile | 0.002494 | 0.01 | 9 | 8 | 3 |
| about | desktop | 0.000000 | 0.01 | 9 | 9 | 2 |
| about | mobile | 0.007828 | 0.01 | 9 | 8 | 3 |
| blog | desktop | 0.000000 | 0.01 | 7 | 7 | 2 |
| blog | mobile | 0.003420 | 0.01 | 7 | 6 | 3 |
| blog-detail | desktop | 0.000553 | 0.01 | 6 | 6 | 2 |
| blog-detail | mobile | 0.002915 | 0.01 | 6 | 5 | 3 |
| changelog | desktop | 0.000000 | 0.01 | 6 | 6 | 2 |
| changelog | mobile | 0.004103 | 0.01 | 6 | 5 | 3 |
| pricing | desktop | 0.000660 | 0.01 | 7 | 7 | 2 |
| pricing | mobile | 0.003413 | 0.01 | 7 | 6 | 3 |

## Residual Buckets

- **visual-region-fallback-reliance:** dominant. 103/110 sections use visual-region fallback.
- **component-recognition:** likely-upstream-gap. Design System evidence exists but does not prove complete component extraction.
- **design-system-semantics:** likely-upstream-gap. Report says Design System/reuse evidence is separate and incomplete.
- **asset-vector-handling:** secondary-or-embedded. Current pass is largely source-backed visual fallback, so asset fidelity is masked.
- **page-template-inference:** secondary-or-unclassified. Multi-page routing exists, but semantic page templates are not proven.
- **layout-composition:** secondary-or-masked. Visual-region fallback bypasses semantic layout composition for many sections.
- **source-artifact-completeness:** sufficient-for-visual-fallback. Provider renders are available and visual matrix passed.
- **unclassified:** non-blocking-for-this-assessment-blocking-for-promotion. Any visually correct fallback section whose semantic structure is unknown remains unclassified for promotion.

## Rejected Alternatives

- **Promote visual-region fallback as a generator capability:** It passes visual diff but masks semantic extraction and maintainability quality.
- **Mark stable mismatch reduction:** No controlled before/after attribution proves stable reduction independent of fallback and fixture scope.
- **Update accepted baselines:** This is not a baseline-sync change and no accepted-baseline authority exists.
- **Broad layout/compiler rewrite:** Current evidence points first to missing semantic/component facts, not a proven generator-wide layout seam.
- **Asset/vector handling first:** Asset issues are currently masked by source-backed visual fallback and need cleaner attribution.

## Next Safe Slice

The next safe path should be source-understanding first, then generator compilation only after explicit Design IR facts exist.

- Candidate id: `classify-experiment-03-semantic-section-components`
- First boundary: `packages/design-understanding/**`
- Downstream boundary: packages/project-generator/** only after Design IR facts are explicit
- Goal: Reduce dependence on visual-region fallback by classifying repeated section/component semantics and exposing explicit Design IR facts for selected high-value Synkra sections.
- Required Design IR facts: `section role`, `component kind`, `text hierarchy`, `action/button labels`, `asset references`, `repeat/list group relationships`, `layout group intent`, `confidence/provenance`, `unclassified findings`

## Allowed Claims

- Experiment 03 configured page x viewport visual evidence passed for archived run.
- Experiment 03 visual pass is fallback-assisted and scoped to configured targets.
- Fallback reliance and semantic coverage have been quantified from archived evidence.
- Next safe outcome is split-upstream-downstream with source-understanding first.

## Forbidden Claims

- Experiment 03 final acceptance is complete.
- Stable visual mismatch reduction has been proven.
- Any generator capability was promoted.
- Accepted baselines were created or replaced.
- The generator is globally improved for arbitrary design files.
- Visual-region fallback proves semantic generation quality.
- Experiment 03 is broadly accepted as production-quality semantic generation.

## Roadmap Recommendation

Mark Experiment 03 configured visual-evidence scope complete, keep final broad acceptance forbidden, and add source-understanding-first semantic section/component classification as the next candidate.
