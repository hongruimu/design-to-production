# Semantic Section Classification Evidence

## Characterize

- **Change:** `classify-experiment-03-semantic-section-components`
- **Project boundary:** `design-understanding`
- **Work mode:** `implementation-iteration`
- **Output-affecting status:** source-evidence/Design IR affecting only; generated app output was not refreshed by this change.
- **Baseline consumed:** `.planning/phases/assess-experiment-03-post-pass-fallback-reliance-and-next-capability/POST_PASS_FALLBACK_RELIANCE.md` records 103 of 110 measured Experiment 03 sections as visual-region fallback-backed, a 93.64% fallback reliance ratio and 6.36% non-fallback semantic section ratio.
- **Problem classification:** Acceptance Gap + Evidence Gap + Implementation Gap, with Architecture Drift risk if downstream work treats visual fallback as semantic generation proof.
- **Affected gates:** Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate, Capability Effect Gate, Workflow Routing Gate.

## Select

- **Selected seam:** `packages/design-understanding/src/semantic-section-classification.ts` plus `packages/design-understanding/src/semantic-section-evidence.ts`, exported through narrow `index.ts` wiring.
- **Why this seam:** semantic section/component facts belong upstream in Design IR before any generator compilation, visual baseline mutation, or threshold changes.
- **Rejected alternatives:** generator-side inference, fallback promotion, broad source schema rewrite, accepted-baseline update, threshold tuning, and visual-only improvement.
- **Stop/split conditions:** stop before editing `packages/project-generator/**`, provider source artifacts, accepted baselines, thresholds, or generated app code; stop if semantic claims require evidence not present in source artifacts.

## Contract Implemented

- `SemanticSectionFacts` records status, section role, component facts, text hierarchy, action labels, asset classifications, repeat/list groups, layout intent, provenance, confidence, ambiguities, and `unclassified` findings.
- `SemanticAssetClassification` distinguishes `design-asset`, `icon-or-vector-export`, `content-image`, `visual-region-fallback`, `full-page-raster-fallback`, and `unclassified`.
- `SemanticCoverageSummary` records section semantic coverage, text DOM readiness, component recognition, asset-vs-raster counts, fallback ratio/budget status, and unresolved findings.
- `DesignIrSection.semantic` and `DesignIrCoverage.semantic` are optional to preserve legacy compatibility.

## Experiment 03 Source-Consumption Evidence

- **Command:** `npm run workflow:experiment-03:consume-source`
- **Timestamp:** `2026-09-14T11:21:01.534Z`
- **Status:** `design-ir-source-consumed`
- **Report:** `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`
- **Page artifacts:** `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`
- **Visual Diff Hard Gate:** `not-triggered`; this change refreshed source-consumption Design IR evidence but did not regenerate the app or screenshots.

## Semantic Metrics From Refreshed Artifacts

| Metric | Numerator | Denominator | Ratio | Result |
| --- | ---: | ---: | ---: | --- |
| Section semantic coverage | 7 | 110 | 0.0636 | neutral vs prior non-fallback semantic section ratio |
| Text DOM readiness | 0 | 14 | 0.0000 | insufficient for semantic acceptance |
| Component recognition | 7 | 49 | 0.1429 | measured, still insufficient for semantic acceptance |
| Visual-region fallback reliance | 103 | 110 | 0.9364 | over semantic acceptance tolerance; budget not established |

## Fallback Budget Status

- **Configured budget:** not established.
- **Current fallback-backed sections:** 103/110.
- **Decision:** semantic code-generation acceptance remains blocked; this change only makes the failure measurable and source-evidence-driven.
- **Unclassified handling:** fallback-backed regions are recorded as degraded/unclassified and do not count toward semantic success.

## Verification Evidence

| Evidence | Result | Notes |
| --- | --- | --- |
| RED test | passed-as-red before implementation | `node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts` initially failed because semantic classification exports did not exist. |
| Classifier tests | passed | `node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts` passed 4/4 after implementation. |
| Evidence tests | passed | `node --test --experimental-strip-types packages/design-understanding/test/semantic-section-evidence.test.ts` passed 1/1 after implementation. |
| Existing Design IR tests | passed | `node --test --experimental-strip-types packages/design-understanding/test/design-ir-v0.test.ts packages/design-understanding/test/semantic-section-classification.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts` passed 35/35. |
| Source-consumption workflow | passed | `npm run workflow:experiment-03:consume-source` completed with `readyForDesignIrConsumption: true`. |

## Allowed Claims

- Bounded source-understanding semantic section classification is implemented and exported through Design IR.
- Experiment 03 source-consumption artifacts now carry semantic coverage/fallback metrics.
- Fallback-backed regions remain degraded and are not counted as semantic success.

## Forbidden Claims

- No generator promotion is claimed.
- No accepted baseline replacement is claimed.
- No stable mismatch reduction is claimed.
- No final broad Experiment 03 semantic acceptance is claimed.
- No global project-generator improvement is claimed.
- No visual-region fallback is treated as proof of semantic generation quality.
