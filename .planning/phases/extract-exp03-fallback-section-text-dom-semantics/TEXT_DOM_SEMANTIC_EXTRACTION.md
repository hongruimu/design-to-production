# Text DOM Semantic Extraction Evidence

## Scope

- Change: `extract-exp03-fallback-section-text-dom-semantics`
- Work mode: `implementation-iteration`
- Business-code boundary: `packages/design-understanding/**`
- Output-affecting: no generated page output was refreshed by this change.
- Visual Diff Hard Gate: not applicable because this change refreshed Design IR/source-consumption evidence only and makes no visual mismatch or generated-output improvement claim.

## Baseline

| Metric | Archived baseline |
| --- | ---: |
| Section semantic coverage | 7/110 |
| Text DOM readiness | 0/14 |
| Component recognition | 7/49 |
| Visual-region fallback reliance | 103/110 |

## Implementation Summary

- Added a focused fallback text/action semantic extraction seam in `packages/design-understanding/src/fallback-section-text-dom-semantics.ts`.
- Kept `packages/project-generator/**`, generated app files, accepted baselines, provider artifacts, screenshots, and thresholds untouched.
- Preserved fallback-backed sections as `degraded-visual-fallback`; source-backed text/action facts do not promote the section to full semantic coverage.
- Converted eligible fallback-backed source text and button-like component-property evidence into `semantic.textHierarchy`, `semantic.actionLabels`, and `semantic.components` with source node provenance and confidence.
- Preserved unresolved visual-region fallback reasons as `degraded-evidence` unclassified findings.

## Observed Movement

Command: `npm run workflow:experiment-03:consume-source`

Report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`

| Metric | Before | After | Movement | Interpretation |
| --- | ---: | ---: | --- | --- |
| Section semantic coverage | 7/110 | 7/110 | neutral | Sections with raster fallback remain degraded and do not count as fully source-backed sections. |
| Text DOM readiness | 0/14 | 42/49 | improved with expanded denominator | The denominator now includes newly surfaced source-backed nested text facts from fallback-backed sections. |
| Component recognition | 7/49 | 49/49 | improved | Source-backed text/action facts are recognized as components while fallback raster still remains degraded. |
| Visual-region fallback reliance | 103/110 | 103/110 | neutral | This change does not reduce raster fallback usage or generated output reliance. |
| Fallback sections with text facts | not reported | 28 | newly measured | Eligible fallback-backed sections now expose source-backed text hierarchy. |
| Fallback sections with action facts | not reported | 14 | newly measured | Eligible fallback-backed sections now expose button-like action labels. |

## Artifact Totals

| Total | Value |
| --- | ---: |
| Viewport targets | 14 |
| Sections | 110 |
| Source-backed sections | 7 |
| Degraded fallback sections | 103 |
| Visual-region fallbacks | 103 |
| Text DOM ready facts | 42 |
| Text DOM total facts | 49 |
| Component recognized facts | 49 |
| Component total facts | 49 |
| Nested content facts | 35 |
| Nested text facts | 14 |
| Nested button-like facts | 21 |
| Action labels | 14 |

## Example Source-Backed Facts

From `examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json`:

- Section `15034:16416` (`Announcement Bar`) remains `degraded-visual-fallback`.
- Extracted text hierarchy includes `Synkra AI v6 is live — event-based triggers, 3× faster execution, full run logs.` with provenance extraction `fallback-section-text-dom-semantics`.
- Extracted button-like action label: `Your Text`.
- Unresolved fallback remains recorded as `source-semantics-missing: internal component semantics unavailable` with severity `degraded-evidence`.

## Allowed Claims

- A bounded source-understanding seam exists for fallback-backed text/action semantic extraction.
- Experiment 03 Design IR/source-consumption evidence now exposes measurable source-backed text/action facts for eligible fallback-backed sections.
- The change preserves raster fallback as degraded evidence and does not count fallback-backed sections as full semantic coverage.

## Forbidden Claims

- Do not claim stable mismatch reduction.
- Do not claim generator promotion.
- Do not claim accepted baseline replacement.
- Do not claim final broad Experiment 03 acceptance.
- Do not claim global project-generator improvement.
- Do not claim generated-output improvement.

## Next Safe Candidate

A later output-affecting change can use these Design IR facts to compile fallback-backed text/action facts into real DOM/CSS for a narrow section family. That later change must satisfy Visual Diff Hard Gate and Semantic Coverage/Raster Fallback evidence before making output or mismatch claims.
