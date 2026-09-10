# Residual Attribution: experiment-03-multipage-generation-visual-evidence

## Issue Analysis

Problem: Experiment 03 generated output differs heavily from provider-backed Figma renders after build, browser render, screenshot capture, and visual comparison all executed successfully.
Problem Type: Evidence Gap + Implementation Capability Gap + Acceptance Gate Blocker.
Affected Gate: Visual Diff Hard Gate, Archive Gate, Capability Effect Gate, Workflow Routing Gate.
Evidence Observed: `generation-visual-evidence-report.json` status is `visual-evidence-blocked`; 14/14 configured page/viewport targets exceed the `0.01` threshold while source preparation, Design IR source consumption, generated project creation, install, build, browser render, screenshots, and visual diff artifacts exist.
First-Principles Impact: A generator cannot reconstruct visual content that is absent or ambiguous in Design IR. The visual mismatch therefore must be attributed across source understanding and generator rendering seams before choosing an implementation slice.
Root Cause: The dominant observed gap is not screenshot sizing or runtime failure. The Design IR contains route/page coverage but loses most nested component content, visible text, buttons, images/icons, and repeated card structures; the generator consequently emits mostly section shells, sparse text, and layout-note fallbacks.
Adversarial Objections: The pixel bucket analysis is approximate and should not be treated as a promotion metric; visual diff alone cannot perfectly separate text, asset, component, and layout causes; improving one slice may not immediately pass the full 14-target hard gate.
Decision: Select a source-understanding-led capability slice first: recover nested visible text and basic component children inside component/instance-backed sections, then render those children through the existing generator fallback without broad layout compiler rewrite.
Minimal Fix: Create a follow-up implementation change focused on `nested-section-content-extraction-and-rendering`, scoped to extracting section-local text/button-like children from Figma node subtrees and rendering them deterministically from Design IR.
Durable Fix: Add residual attribution evidence to future Experiment 03 iterations so capability selection is driven by section/component-level causes instead of global mismatch totals.
Verification Evidence: This file, `VERIFICATION.md`, `generation-visual-evidence-report.json`, page Design IR artifacts, generated screenshots, and visual diff artifacts.
Allowed Claims: The first residual attribution pass identified the most plausible next minimum slice for reducing Experiment 03 mismatch.
Forbidden Claims: Stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or Experiment 03 acceptance.

## Current Gate Result

- Source preparation: passed.
- Design IR source consumption: passed.
- Generated project: passed.
- Install/build: passed.
- Browser screenshots: present for all 14 configured targets.
- Visual diffs: present for all 14 configured targets.
- Visual Diff Hard Gate: failed, `0/14` passed and `14/14` blocked.

## Visual Matrix Summary

| Page | Viewport | Global Mismatch | Threshold | Result |
| --- | --- | ---: | ---: | --- |
| landing | desktop | 0.3100 | 0.01 | blocked |
| landing | mobile | 0.2524 | 0.01 | blocked |
| features | desktop | 0.5396 | 0.01 | blocked |
| features | mobile | 0.3837 | 0.01 | blocked |
| about | desktop | 0.4630 | 0.01 | blocked |
| about | mobile | 0.5492 | 0.01 | blocked |
| blog | desktop | 0.4727 | 0.01 | blocked |
| blog | mobile | 0.5311 | 0.01 | blocked |
| blog-detail | desktop | 0.1532 | 0.01 | blocked |
| blog-detail | mobile | 0.2678 | 0.01 | blocked |
| changelog | desktop | 0.7373 | 0.01 | blocked |
| changelog | mobile | 0.2567 | 0.01 | blocked |
| pricing | desktop | 0.1259 | 0.01 | blocked |
| pricing | mobile | 0.2137 | 0.01 | blocked |

## Attribution Method

This pass uses a deterministic approximation to support capability selection, not promotion:

- Map Design IR section `sourceNode.bounds` into screenshot coordinates using the actual Figma target PNG width as scale.
- Compare generated screenshot pixels with provider-backed target pixels per mapped section.
- Group section residuals by the most likely capability bucket.
- Cross-check pixel buckets against Design IR coverage and generated source content.

The approximation is useful for ranking next work, but it is not a replacement for Visual Diff Hard Gate, Delta Gate, or Capability Effect Gate.

## Candidate Bucket Ranking

| Rank | Bucket | Approx Mismatch Pixels | Approx Covered Area | Approx Ratio | Sections | Interpretation |
| ---: | --- | ---: | ---: | ---: | ---: | --- |
| 1 | component recognition/content structure | 2,863,782 | 4,113,999 | 0.6961 | 14 | Large repeated/card/feature sections are classified only coarsely and often have no child content in IR. |
| 2 | text extraction/content capture | 1,738,282 | 4,087,444 | 0.4253 | 46 | Recognized sections still frequently contain zero extracted text/buttons/assets, so generated output is visually sparse. |
| 3 | section classification | 1,440,846 | 4,416,787 | 0.3262 | 44 | Announcement, trust, stats, asymmetric grid, and other sections fall back to ambiguous layout notes. |
| 4 | asset rendering | not separately measurable from current IR | not available | not available | not available | All page Design IR artifacts report `assets.referenced = 0`, so missing icons/images/decorations are currently folded into content/component gaps. |
| 5 | layout composition | secondary in this pass | not ranked | not ranked | not ranked | Layout errors exist, but the dominant blocker is missing semantic content and component structure before layout can be meaningfully tuned. |

## Cross-Checks

- Every configured page/viewport produced a Design IR artifact, but each page artifact reports only `text.total = 1` and `assets.referenced = 0`.
- Generated route files contain many layout notes and few real page content nodes, which is consistent with missing IR content rather than a screenshot/runtime problem.
- Browser render evidence reports no horizontal overflow for the sampled visual targets, so responsive overflow is not the primary cause of the current large mismatch.
- Target and generated screenshot dimensions are aligned after using provider PNG dimensions to derive effective viewport sizes; dimension mismatch is not the current root cause.

## Selected Minimum Slice

Selected slice: `nested-section-content-extraction-and-rendering`.

Why this slice first:

- It attacks the highest-confidence upstream cause: real visible content is missing from Design IR.
- It is narrower than a broad layout compiler rewrite or full Design System extraction.
- It enables later component recognition and layout composition work by making text/button/card children observable and testable.
- It should produce measurable visual delta evidence without requiring accepted baseline replacement or promotion.

Scope:

- In `design-understanding`, recursively extract visible text-like and button-like descendants from section/component/instance subtrees with section-local source bounds.
- In `project-generator`, render extracted section-local children through the existing deterministic fallback only when structured component rendering is unavailable.
- Preserve legacy fallback behavior for current Experiment 01/02 and for sections without nested content.
- Keep output-affecting evidence gated by browser screenshots and visual diff.

Out of scope:

- Full Design System compiler.
- Broad layout rewrite.
- Accepted baseline replacement.
- Generator capability promotion.
- Stable mismatch-reduction claim.

## Recommended Follow-Up Change

Change id candidate: `extract-nested-section-content-for-experiment-03`.

Work mode: `implementation-iteration`.

Primary acceptance:

- Experiment 03 Design IR artifacts contain more section-local visible text/button-like children than the current `text.total = 1` per page baseline.
- Generated Synkra routes render those children without hand-editing generated business code.
- Fresh visual matrix is produced for all 14 configured targets.
- The change reports delta against the current visual evidence, but does not claim stable mismatch reduction unless separately proven by the required gates.
