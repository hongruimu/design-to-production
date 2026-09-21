# Fallback Retirement Impact Assessment

## Work Mode

- Mode: `promotion-readiness`.
- Source decision change: archived `retire-exp03-announcement-cookie-banner-raster-fallback`.
- Decision status: provisional until this assessment selects the next safe slice.
- Output-affecting: no.
- Visual Diff Hard Gate: not rerun because this phase does not change generated output; archived visual evidence is consumed and any inconsistency blocks selection.
- Excluded modes:
  - `implementation-iteration`: no `packages/**` or generated-output changes are allowed.
  - `baseline-sync`: no accepted baselines, screenshots, source baselines, thresholds, or manifests are updated.
  - `discovery-probe`: this change consumes archived implementation evidence rather than producing isolated candidate probe outputs.

## Inputs Consumed

- `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/RETIRE_FALLBACK_IMPLEMENTATION.md`.
- `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/VERIFICATION.md`.
- `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/SUMMARY.md`.
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`.
- `docs/architecture/project-generator-system-roadmap.md`.
- Prior semantic evidence from `classify-experiment-03-semantic-section-components`, `extract-exp03-fallback-section-text-dom-semantics`, `compile-exp03-announcement-text-action-semantics`, and `assess-exp03-text-action-semantic-compile-impact-and-next-slice`.

## Characterize

| Evidence | Current Value | Interpretation |
| --- | ---: | --- |
| Retired fallback sections | 7 | Desktop-width announcement/cookie/banner-like Text/Action sections now render as real DOM/CSS without their raster UI region. |
| Remaining generated `visual-region-fallback` nodes | 96 | The output is still fallback-heavy; semantic generation is not broadly accepted. |
| Text/Action semantic sections in generated TSX | 28 | Text/action DOM/CSS exists for the selected family, including fallback-preserved variants. |
| Source Design IR sections | 110 | Experiment 03 remains a multi-page, multi-viewport benchmark. |
| Design IR fallback-backed sections | 103 | Source IR still contains fallback regions for most sections; the generator selectively suppresses 7 output fallbacks. |
| Visual targets | 14/14 passed | Archived visual evidence is safe for the configured matrix. |
| Max mismatch | 0.007827812643958012 | Under threshold 0.01; visual safety is preserved for the archived output. |
| Generated-source drift | expected capability drift | Fallback asset/source changes are expected from the bounded implementation. |
| Baseline mutation | none | No accepted baseline replacement occurred. |

## Gate Interpretation

### Visual Diff Hard Gate

- Status: passed in archived evidence for the configured Experiment 03 visual matrix.
- Evidence: `npm run workflow:experiment-03:generate-visual-evidence`, run id `experiment-03-2026-09-20T13-01-52-318Z`.
- Interpretation: sufficient for the completed bounded fallback-retirement implementation; not sufficient for promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

### Semantic Coverage Gate

- Status: partial.
- Evidence: source-backed Text/Action facts exist for the selected announcement/cookie/banner-like family, but only 7 sections fully retired fallback and 96 generated fallback nodes remain.
- Interpretation: semantic coverage improved locally for one repeated family, but broad section/component semantics remain unresolved.

### Raster Fallback Budget

- Status: partial / still over broad semantic acceptance budget.
- Evidence: generated fallback nodes moved to 96 after retiring 7 desktop-width sections; prior Design IR fallback-backed baseline remains 103/110.
- Interpretation: the project now has a working decrement path for fallback reliance, but fallback remains the dominant rendering strategy.

### Generated-Source Drift

- Status: expected capability drift.
- Evidence: prior phase classified source changes as expected output/source drift from removing supported fallback assets and adding focused generator fallback-retirement code.
- Interpretation: no dependency drift, accepted baseline drift, or unrelated semantic drift is authorized by this assessment.

## Residual Blocker Classification

| Blocker | Evidence | Problem-Space Category | Work Mode Needed | Decision |
| --- | --- | --- | --- | --- |
| Mobile/small-width announcement fallback retirement | Initial attempt failed Visual Diff Hard Gate on `about-mobile` and `blog-mobile`; current implementation preserves small-width fallback with `small-viewport-visual-risk`. | responsive behavior + layout/style semantics + text/action semantic compilation | implementation-iteration | Candidate, but not selected now because the known failure shows style/layout facts are insufficient for safe fallback retirement. |
| Internal component semantics unavailable | Design IR unclassified reasons include 57 `empty-section: internal component semantics unavailable` and 46 `source-semantics-missing: internal component semantics unavailable`. | component recognition + source-understanding + semantic extraction | implementation-iteration, likely upstream first | Selected as next slice because it blocks most remaining fallback-backed sections and is upstream of safe DOM/CSS generation. |
| Unsupported layout/style semantics | Layout Stack and Responsive Constraints reports still contain degraded `unclassified` findings for sections such as Announcement Bar, Trust Section, Stats Section, and generic Frames. | layout composition + responsive constraints + section classification | implementation-iteration or discovery-probe | Deferred until internal component semantics expose enough structure to compile safely. |
| Remaining 96 fallback nodes | Generated app still has 96 `data-visual-region-fallback-id` occurrences after 7 retirements. | raster fallback budget | depends on selected blocker | Non-blocking for this assessment, but blocks final semantic acceptance and promotion. |
| Font fallback to `Inter` for `DM Sans` | Typography report records `font-unavailable`. | typography and text layout | baseline-sync or dependency/asset normalization | Deferred because current fallback-retirement blocker is semantic structure, not font availability. |
| Promotion / stable mismatch reduction | No holdout, baseline-sync readiness, or cross-design proof. | promotion governance | promotion-readiness | Forbidden by this assessment. |

## Candidate Scoring

| Candidate | Semantic Impact | Fallback-Budget Impact | Visual Risk | Source Fact Availability | Scope | Cross-Design Relevance | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Extract internal component structure from instance children for fallback-backed sections | high | high | low until generator consumes it | medium/high | bounded upstream | high | selected |
| Mobile announcement/cookie/banner fallback retirement | medium | low/medium | high because prior mobile attempt failed | medium | bounded downstream | medium | deferred |
| Compile card/list/pricing/testimonial component semantics | high | high | medium/high | blocked by missing internal structure | broad downstream | high | deferred until extraction exists |
| Layout/style semantic reconstruction for unclassified sections | high | high | high | medium | broad | high | deferred; too broad for next smallest safe slice |
| Governed discovery probe | medium | unknown | controlled | N/A | exploratory | medium | not selected; archived evidence is enough to choose upstream extraction |
| Baseline sync | none for generator behavior | none | medium | N/A | baseline-only | low | rejected; no accepted-baseline authority and not relevant to semantic progress |
| No-selection / more-evidence-required | none | none | safe | N/A | planning-only | low | not selected because evidence identifies a concrete upstream blocker |

## Decision

Selected next safe OpenSpec candidate: `extract-exp03-internal-component-semantics-for-fallback-sections`.

Recommended work mode: `implementation-iteration`.

Owner stage: `packages/design-understanding/**` first.

Purpose: extract source-backed internal component structure from fallback-backed Figma instance/frame children so later generator slices can compile real DOM/CSS for high-impact sections instead of depending on visual-region raster fallback.

Why this is the next smallest safe slice:

- It addresses the highest-volume blocker: `internal component semantics unavailable` appears across all 103 Design IR fallback-backed sections.
- It does not start by changing generator output, which avoids repeating the mobile visual-risk failure before semantic facts exist.
- It improves the authoritative Design IR contract first, making later generator work deterministic and evidence-based rather than screenshot-driven.
- It preserves the successful desktop fallback-retirement slice and avoids broad layout compiler rewrites.

Expected minimum acceptance for the follow-up:

- Scope limited to `packages/design-understanding/**` and Experiment 03 Design IR/source-consumption evidence unless explicitly split.
- Extract internal component groups, text roles, action roles, asset/vector hints, layout intent, provenance, confidence, ambiguity, and `unclassified` reasons for fallback-backed sections.
- Do not generate pages or modify `packages/project-generator/**` in the extraction change.
- Record movement in component recognition, text/action readiness, section semantic coverage, and remaining `unclassified` findings.
- Preserve no promotion, no stable mismatch reduction, no accepted baseline replacement, no final broad Experiment 03 acceptance, and no global generator improvement claims.

## Rejected Or Deferred Alternatives

- `retire-exp03-mobile-announcement-cookie-banner-raster-fallback`: deferred because the previous implementation proved mobile fallback retirement is visually unsafe without a dedicated mobile layout/style semantic basis.
- `compile-exp03-internal-components-to-dom-css`: deferred because generator compilation should not invent structure until source-backed internal component semantics are available in Design IR.
- `implement-broad-layout-style-semantics`: deferred because it is too broad and risks a layout compiler rewrite.
- `run-governed-discovery-probe`: not needed yet because the top blocker is already visible in archived Design IR and generator evidence.
- `baseline-sync`: rejected because no accepted baseline replacement authority exists and baseline mutation would not improve semantic generation.

## Allowed Claims

- A bounded post-retirement impact assessment exists.
- The archived fallback-retirement implementation reduced generated raster fallback usage for 7 desktop-width Text/Action sections while preserving archived visual safety.
- The next safe candidate is upstream internal component semantic extraction for fallback-backed sections.

## Forbidden Claims

- Do not claim stable mismatch reduction.
- Do not claim generator promotion.
- Do not claim accepted baseline replacement.
- Do not claim final broad Experiment 03 acceptance.
- Do not claim global project-generator improvement.
- Do not claim universal semantic generation quality.
- Do not claim the selected follow-up will itself reduce visual mismatch or raster fallback until separately implemented and proven.

## Architecture Drift Check

- The next candidate should move from `assess-exp03-fallback-retirement-impact-and-next-slice` to `extract-exp03-internal-component-semantics-for-fallback-sections` in `docs/architecture/project-generator-system-roadmap.md`.
- OpenSpec `generator-capability-selection` delta requires post-raster-retirement assessment before selecting another slice; this document satisfies that requirement for current evidence.
- Visual Diff Hard Gate remains an interpretation gate, not a replacement for Semantic Coverage Gate or Raster Fallback Budget.
- No runtime instruction update is required.
