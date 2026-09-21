# Semantic Generation Slice Selection

## Decision Summary

- **Change:** `select-next-semantic-generation-slice-after-exp03-classification`
- **Work mode:** `promotion-readiness`
- **Exit:** `select-for-implementation`
- **Selected next slice:** `extract-exp03-fallback-section-text-dom-semantics`
- **Selected candidate class:** upstream semantic extraction for dominant fallback regions
- **Problem-space category:** semantic coverage + text DOM readiness + component recognition + `unclassified`
- **Implementation boundary for follow-up:** `packages/design-understanding/**` first; do not modify `packages/project-generator/**` until source-backed text/action facts exist.
- **Output-affecting status for this change:** no
- **Visual Diff Hard Gate:** not applicable for this change because no generated output is changed.

## Work Mode Governance

- **Mode:** `promotion-readiness`
- **Why this mode:** this phase evaluates archived evidence and selects the next safe slice; it does not implement behavior.
- **Why implementation-iteration is excluded:** no `packages/**` code is changed and no generated output is produced.
- **Why baseline-sync is excluded:** no accepted baselines, accepted screenshots, accepted generated source, or baseline manifests are changed.
- **Why discovery-probe is excluded:** no isolated intervention or probe output is produced; archived Experiment 03 semantic classification evidence is sufficient to select the next slice.

## Visual Diff Hard Gate

- **Required:** no.
- **Reason:** this change is planning/selection only and does not modify generated page output, browser render output, screenshots, visual thresholds, accepted baselines, provider artifacts, or generated app code.
- **Required evidence when yes:** generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and artifact paths.
- **Blocking rule:** if the follow-up implementation changes generated output or makes visual-fidelity/mismatch claims, Visual Diff Hard Gate becomes required and skipped/pending/blocked/unavailable/deferred/failing visual evidence blocks completion.
- **Result:** not-applicable.
- **Blocking status:** pass.

## Issue Analysis

- **Problem Type:** Evidence Gap + Workflow Routing Gate + Capability Selection Gate.
- **Affected Gates:** Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate boundary, Promotion Gate, Baseline Sync Gate.
- **Observed evidence:** archived `classify-experiment-03-semantic-section-components` evidence reports section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, and visual-region fallback reliance 103/110.
- **Root cause:** source-understanding still lacks enough text/action/component facts for fallback-backed sections; downstream generator compilation would mostly have no semantic facts to compile.
- **Decision:** select an upstream text/action semantic extraction slice before downstream generator rendering.
- **Allowed claims:** next implementation candidate selected from archived semantic/fallback evidence.
- **Forbidden claims:** implementation complete, generated output improved, stable mismatch reduced, promotion ready, accepted baseline replaced, final broad Experiment 03 accepted, or global generator improved.

## Characterize

| Metric | Current Evidence | Interpretation |
| --- | ---: | --- |
| Section semantic coverage | 7/110 | Only 6.36% of measured sections are source-backed for semantic classification. |
| Text DOM readiness | 0/14 | The current source-backed sections do not expose text hierarchy suitable for DOM compilation. |
| Component recognition | 7/49 | Recognized components are limited and mostly nested-content markers. |
| Visual-region fallback reliance | 103/110 | Fallback dominates the visual pass and blocks semantic acceptance. |

Additional inspection showed the 7 source-backed sections are all mobile `Top navigation` sections, each with one nested-content component and no top-level text/button facts. This makes direct downstream rendering of existing source-backed sections a low-impact next implementation slice.

## Candidate Scoring

Scores use 1 low, 2 medium, 3 high. A high score is better except Visual Diff risk and verification cost, where lower is safer.

| Candidate Class | Candidate ID | Semantic Coverage Impact | Fallback Budget Impact | Boundary Fit | Visual Diff Risk | Determinism | Verification Cost | Claim Safety | Decision |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Upstream semantic extraction for dominant fallback regions | `extract-exp03-fallback-section-text-dom-semantics` | 3 | 3 | 3 | 1 | 3 | 2 | 3 | **selected** |
| Downstream semantic rendering for already source-backed sections | `render-source-backed-mobile-nav-semantics` | 1 | 1 | 2 | 3 | 3 | 3 | 2 | rejected: too little semantic surface, output-affecting too early |
| Asset-vs-raster reduction | `classify-exp03-region-assets-vs-ui-raster` | 2 | 2 | 2 | 2 | 2 | 2 | 2 | rejected: useful, but text DOM readiness remains 0/14 |
| Bounded layout/component recognition | `recognize-exp03-repeated-section-components` | 2 | 2 | 2 | 2 | 2 | 3 | 2 | rejected for now: depends on richer text/action extraction first |

## Selected Slice Contract

- **Selected next change id:** `extract-exp03-fallback-section-text-dom-semantics`
- **Purpose:** extract source-backed text hierarchy and action/button-like facts from fallback-backed Experiment 03 sections so future generator work has real Design IR facts to compile.
- **Primary owner:** `design-understanding`
- **Initial write boundary:** `packages/design-understanding/**`
- **Protected in follow-up unless explicitly split:** `packages/project-generator/**`, accepted baselines, provider artifacts, thresholds, generated app hand edits.
- **Expected metric movement:**
  - Section semantic coverage: should increase from 7/110 if fallback-backed sections gain source-backed text/action evidence.
  - Text DOM readiness: should move above 0/14 by extracting top-level text hierarchy from fallback-backed content sections.
  - Component recognition: should improve from 7/49 by converting button-like/action-like source nodes into semantic facts.
  - Asset-vs-raster classification: should remain explicit; image-like regions still classified separately from DOM facts.
  - Visual-region fallback ratio: may remain high until a later generator rendering change; this follow-up should identify reducible fallback sections rather than claim visual fallback reduction.
  - Visual mismatch safety: not claimed unless the follow-up refreshes generated output and passes Visual Diff Hard Gate.
- **Verification gates for follow-up:** targeted `design-understanding` tests, Experiment 03 source-consumption evidence, semantic coverage/fallback report, protected-scope checks, OpenSpec/Fabric validation, and Visual Diff Hard Gate only if generated output changes.

## Rejected Alternatives

- **Visual-only polishing:** rejected because low mismatch from fallback imagery is not semantic code generation success.
- **Fallback promotion:** rejected because 103/110 fallback-backed sections are degraded evidence and block semantic acceptance.
- **Baseline replacement:** rejected because this is not `baseline-sync` and no accepted baseline authority exists.
- **Broad generator rewrite:** rejected because downstream compiler behavior should wait for richer source-backed Design IR facts.
- **Immediate downstream rendering:** rejected because the only current source-backed sections are mobile top navigation regions with no text hierarchy and limited component facts.

## Next Safe Action

Initialize an implementation-iteration change:

`extract-exp03-fallback-section-text-dom-semantics`

The change should be explicitly scoped to source-understanding extraction first, should not claim generated-output improvement, and should preserve semantic acceptance, promotion, baseline replacement, stable mismatch reduction, and final broad Experiment 03 acceptance as separate later claims.

## Allowed Claims

- A next semantic-generation slice has been selected from archived Experiment 03 semantic/fallback evidence.
- The selected slice targets the earliest owner of the dominant semantic gap.
- Implementation remains pending.

## Forbidden Claims

- No business code was implemented by this selection change.
- No generated output improvement is claimed.
- No stable mismatch reduction is claimed.
- No generator capability promotion is claimed.
- No accepted baseline replacement is claimed.
- No final broad Experiment 03 acceptance is claimed.
- No global project-generator improvement is claimed.
