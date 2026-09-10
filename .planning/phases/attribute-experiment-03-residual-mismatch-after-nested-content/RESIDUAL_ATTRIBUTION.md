# Residual Attribution: attribute-experiment-03-residual-mismatch-after-nested-content

## Issue Analysis

- Problem: After nested-content recovery, Experiment 03 still fails the full visual matrix: `0/14` configured page/viewport targets pass the `0.01` threshold.
- Problem Type: Visual Diff Gate Blocker + Capability Selection Risk + Source Completeness / Component Structure Gap.
- Affected Gates: Visual Diff Hard Gate for future output-affecting work, Capability Effect Gate, Archive Gate for the prior output-affecting change, Workflow Routing Gate for the next implementation.
- Evidence Observed: `generation-visual-evidence-report.json` generated at `2026-09-08T12:48:49.545Z` reports install/build passed, browser screenshots and visual diffs exist for all 14 targets, but every target exceeds threshold.
- Root Cause: The dominant remaining loss is high-residual, empty-or-sparse section structure. The Figma node tree exposes many visible sections as shallow frames with zero children/text/component-property facts, so Design IR has section shells but not enough content/asset/component facts for semantic generation.
- Adversarial Objections: Region attribution is approximate because it maps Design IR section bounds into screenshots; visual diff cannot perfectly separate asset, component, and layout errors; source incompleteness can make component recognition and asset rendering appear interchangeable.
- Decision: Select `split-upstream-downstream`: first add a source-understanding/source-artifact slice for high-residual empty section visual-region evidence, then use it as a bounded generator fallback or component-recognition input. Do not continue text extraction as the primary next slice.
- Minimal Fix: Create a follow-up implementation change to capture/represent high-residual empty section visual-region assets or equivalent source-backed section internals for Experiment 03, with provenance and legacy fallback boundaries.
- Durable Fix: Later evolve from opaque visual-region fallback toward semantic component recognition when source artifacts expose enough internal structure.
- Verification Evidence: This file, refreshed visual report, Design IR page artifacts, source node tree inspection, source-preparation report, and validation commands in `VERIFICATION.md`.
- Allowed Claims: residual mismatch after nested-content recovery was attributed and the next safe implementation direction was selected.
- Forbidden Claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final Experiment 03 acceptance, or implementation completion for the selected future slice.

## Work Mode

- Mode: `promotion-readiness`.
- Why: This phase evaluates evidence and selects/defers the next capability direction without changing output behavior.
- Excluded modes:
  - `implementation-iteration`: no package or generated-output changes are allowed.
  - `baseline-sync`: no accepted baseline or screenshot changes are allowed.
  - `discovery-probe`: this consumes existing governed evidence rather than running isolated candidate probes.
- Output-affecting: no.
- Visual Diff Hard Gate: not applicable for this planning-only decision; consumed visual evidence remains mandatory.

## Evidence Inputs

- Current visual report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Current generated source manifest: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`.
- Current screenshots: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/*.png`.
- Current diffs: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/diffs/*.png` and `visual-diffs/*.json`.
- Current Design IR pages: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`.
- Current source tree: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json`.
- Prior attribution: `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`.
- Nested-content result: `.planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md`.

## Current Visual Matrix

| Page | Viewport | Mismatch | Threshold | Result |
| --- | --- | ---: | ---: | --- |
| landing | desktop | 0.3101 | 0.01 | blocked |
| landing | mobile | 0.2525 | 0.01 | blocked |
| features | desktop | 0.5397 | 0.01 | blocked |
| features | mobile | 0.3839 | 0.01 | blocked |
| about | desktop | 0.4631 | 0.01 | blocked |
| about | mobile | 0.5493 | 0.01 | blocked |
| blog | desktop | 0.4728 | 0.01 | blocked |
| blog | mobile | 0.5312 | 0.01 | blocked |
| blog-detail | desktop | 0.1532 | 0.01 | blocked |
| blog-detail | mobile | 0.2679 | 0.01 | blocked |
| changelog | desktop | 0.7374 | 0.01 | blocked |
| changelog | mobile | 0.2567 | 0.01 | blocked |
| pricing | desktop | 0.1260 | 0.01 | blocked |
| pricing | mobile | 0.2138 | 0.01 | blocked |

## Refreshed Content Coverage

| Metric | Value |
| --- | ---: |
| Page/viewport artifacts | 14 |
| Sections | 110 |
| Direct text nodes | 14 |
| Buttons | 0 |
| Recovered nested content | 35 |
| Recovered nested text | 14 |
| Recovered nested button-like entries | 21 |
| Assets referenced in Design IR pages | 0 |
| Ambiguous sections | 46 |
| Empty sections by content/assets | 75 |

Interpretation: nested-content recovery added source-backed content, but most high-impact sections remain empty or assetless. This explains why visual mismatch did not materially change.

## Source Completeness Cross-Check

The provider source tree contains 325 nodes, 22 direct text nodes, 49 text component-property values, 77 instances, and 201 frames. However, many major visual sections such as `Hero Section`, `Section - Feature Grid (Editorial Style)`, `CTA Section`, `FAQ Section Container`, and editorial/main sections have zero children, zero text children, and zero component-property text in the captured node tree.

This makes a pure semantic component-recognition implementation unsafe as the immediate next step: there are not enough internal facts in the current Design IR to infer card grids, hero copy, icons, decorations, and repeated content deterministically.

## Region Attribution Method

This attribution uses a deterministic approximation:

1. Map each Design IR section `sourceNode.bounds` onto target/generated screenshot coordinates using page dimensions.
2. Count pixel mismatch inside each section box with a fixed RGB difference threshold.
3. Group sections into candidate buckets using section kind, name, content count, asset count, and ambiguity status.
4. Use this ranking for capability selection only; it is not a replacement for Visual Diff Hard Gate.

## Bucket Ranking

| Rank | Bucket | Approx Mismatch Pixels | Approx Covered Area | Approx Ratio | Sections | Empty Sections | Interpretation |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | component recognition / section structure | 4,556,110 | 8,297,600 | 0.5491 | 57 | 57 | High-impact feature, hero, CTA, FAQ, and footer regions are present as section shells but lack structured content/assets. |
| 2 | section classification | 1,223,161 | 4,273,679 | 0.2862 | 46 | 18 | Ambiguous main/editorial/asymmetric sections still need classification, but some ambiguity is caused by missing internals. |
| 3 | remaining text extraction / content capture | 41,221 | 63,964 | 0.6444 | 7 | 0 | Recovered announcement/nav text exists but is small-area and not the dominant mismatch driver. |
| N/A | asset/vector rendering | not safely separable | not safely separable | N/A | N/A | N/A | Design IR page artifacts reference `0` assets, so asset/vector loss is real but currently folded into empty component/section structure. |
| N/A | layout composition | secondary / blocked by missing facts | N/A | N/A | N/A | N/A | Layout tuning cannot reconstruct absent visual/card/icon/content facts. |

## Section Kind Cross-Check

| Section Kind | Approx Mismatch Pixels | Approx Area | Approx Ratio | Sections | Empty Sections |
| --- | ---: | ---: | ---: | ---: | ---: |
| feature-section | 2,914,702 | 3,557,949 | 0.8192 | 12 | 12 |
| ambiguous | 1,223,161 | 4,273,679 | 0.2862 | 46 | 18 |
| cta | 983,762 | 1,473,941 | 0.6674 | 12 | 12 |
| hero | 459,258 | 1,524,732 | 0.3012 | 8 | 8 |
| faq | 89,793 | 816,638 | 0.1100 | 4 | 4 |
| footer | 88,741 | 743,220 | 0.1194 | 14 | 14 |
| header | 61,075 | 245,084 | 0.2492 | 14 | 7 |

## Top Residual Regions

| Rank | Page | Viewport | Section | Kind | Bucket | Mismatch | Ratio | Content Signal |
| ---: | --- | --- | --- | --- | --- | ---: | ---: | --- |
| 1 | changelog | desktop | Section - Feature Grid (Editorial Style) | feature-section | component structure | 562,309 | 0.9950 | empty |
| 2 | features | desktop | Section - Feature Grid (Editorial Style) | feature-section | component structure | 481,858 | 0.9740 | empty |
| 3 | landing | desktop | Section - Feature Grid (Editorial Style) | feature-section | component structure | 481,656 | 0.9723 | empty |
| 4 | about | desktop | Section - Feature Grid (Editorial Style) | feature-section | component structure | 321,715 | 0.9742 | empty |
| 5 | blog | desktop | Section - Feature Grid (Editorial Style) | feature-section | component structure | 276,055 | 0.9737 | empty |
| 6 | blog-detail | desktop | Main Section | ambiguous | section classification | 199,183 | 0.2562 | empty |
| 7 | changelog | mobile | Section - Feature Grid (Editorial Style) | feature-section | component structure | 118,934 | 0.5079 | empty |
| 8 | blog | desktop | Main Editorial Grid | ambiguous | section classification | 114,886 | 0.3188 | empty |
| 9 | about | desktop | CTA Section | cta | component structure | 114,316 | 0.6096 | empty |
| 10 | changelog | desktop | CTA Section | cta | component structure | 114,316 | 0.6096 | empty |

## Candidate Scoring

Scores use 1-5 where 5 is strongest. Weighted total uses: visual impact 30%, recurrence 20%, observability 15%, Design IR readiness 15%, implementation locality 10%, migration safety 10%.

| Candidate | Visual Impact | Recurrence | Observability | Design IR Readiness | Locality | Safety | Weighted | Decision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| High-residual empty section visual-region/source-backed section asset seam | 5 | 5 | 5 | 4 | 4 | 4 | 4.65 | selected first upstream slice |
| Component recognition / section structure compiler | 5 | 5 | 3 | 2 | 2 | 3 | 3.85 | defer until source-backed internals or fallback assets exist |
| Section classification expansion | 3 | 4 | 4 | 3 | 4 | 4 | 3.55 | useful follow-up, not first because many classified sections are still empty |
| Asset/vector rendering | 4 | 4 | 2 | 1 | 2 | 3 | 2.95 | blocked by `assets = 0` in current Design IR artifacts |
| Layout composition | 3 | 5 | 3 | 2 | 3 | 3 | 3.10 | defer because layout cannot recreate absent content/visual facts |
| Remaining text extraction | 1 | 2 | 5 | 4 | 4 | 5 | 3.00 | reject as primary; nested-content recovery already showed low effect |
| Responsive behavior | 2 | 3 | 4 | 3 | 4 | 4 | 3.10 | not top; desktop failures are also severe |

## Selected Outcome

Outcome: `split-upstream-downstream`.

First slice to implement next: **high-residual empty section visual-region/source-backed section asset seam**.

Rationale:

- The largest measurable residual bucket is empty section structure, not remaining text extraction.
- Current source/Design IR evidence does not expose enough semantic internals for a deterministic component compiler.
- Existing provider-backed page renders prove visual source exists, but section-level visual facts/assets are not available to Design IR/generated output.
- A scoped visual-region/source-backed section asset seam can make high-residual opaque sections renderable without pretending semantic component recognition is solved.
- This preserves a path to later semantic component recognition by marking opaque fallbacks with provenance, confidence, and `unclassified` semantics.

## Follow-Up Implementation Requirements

Suggested change id: `add-experiment-03-section-visual-region-fallback`.

Work mode: `implementation-iteration`.

Minimum scope:

- Select only high-residual empty sections from Experiment 03 evidence, starting with repeated `Section - Feature Grid (Editorial Style)` and `CTA Section` regions.
- Produce source-backed section visual-region assets or cropped/section-render artifacts with node provenance and page/viewport mapping.
- Represent those artifacts in Design IR as explicit visual-region fallback assets, not as semantic component facts.
- Render them through the existing deterministic generator asset fallback seam where semantic content is absent.
- Keep the fallback bounded and auditable: no full-page screenshot substitution, no accepted baseline replacement, no promotion, no stable mismatch-reduction claim.
- Run fresh Experiment 03 visual evidence for all 14 targets and compare delta.

Stop/split conditions:

- If provider section export requires Figma token, stop and give the user exact commands.
- If the implementation starts replacing complete pages with screenshots, stop and split.
- If source-backed section assets cannot be produced deterministically, switch to `more-evidence-required`.
- If section asset fallback improves visual mismatch but harms semantic maintainability, record the trade-off and do not promote.

## Rejected Alternatives

- Continue nested/text extraction: rejected as primary because recovered nested content did not materially move visual mismatch.
- Implement broad component compiler: deferred because major high-residual sections lack internal source facts.
- Implement generic layout composition: deferred because empty sections dominate; layout cannot recover missing content/assets.
- Implement asset/vector rendering directly: deferred until Design IR contains source-backed visual assets or vector facts for the relevant sections.
- Relax threshold or accept current output: rejected because Experiment 03 remains far above threshold and Visual Diff Hard Gate is core evidence.

## Allowed Claims

- Residual mismatch after nested-content recovery was attributed using refreshed Experiment 03 evidence.
- The next safe direction is selected as an upstream/downstream split starting with source-backed high-residual empty section visual-region fallback.
- This decision is planning-only and follow-up-ready.

## Forbidden Claims

- Stable visual mismatch reduction has been proven.
- Any generator capability is promoted.
- Accepted baseline replacement is authorized.
- Experiment 03 is accepted or complete.
- Component recognition, asset rendering, or layout composition has been implemented by this change.
