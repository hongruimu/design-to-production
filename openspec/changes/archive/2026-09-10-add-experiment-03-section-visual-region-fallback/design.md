# Design: add-experiment-03-section-visual-region-fallback

## Overview

This change adds a bounded visual-region fallback seam for Experiment 03 sections whose visual mismatch is high and whose semantic Design IR content is empty or sparse. The seam treats visual regions as degraded, source-backed evidence that can preserve appearance while explicitly admitting that internal component semantics remain unresolved.

The design deliberately does not implement full-page screenshots, component recognition, broad layout rewrite, accepted baseline replacement, or generator promotion.

## Inputs

- Archived attribution decision: `.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md`.
- Current visual matrix: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Current Design IR pages: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`.
- Current source artifacts: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json` and rendered target screenshots when available.

## Work Mode

- Mode: `implementation-iteration`.
- Output-affecting: yes.
- Visual Diff Hard Gate: required.
- Completion is separate from promotion, baseline replacement, and stable mismatch-reduction claims.

## Problem Framing

The observed failure is not primarily that the generator positions known components badly. In many high-residual regions, the system lacks semantic facts for what should be rendered. A deterministic compiler cannot generate missing content/assets unless upstream facts or an explicit fallback representation exist.

Therefore, this change introduces a degraded visual fallback layer:

```text
source/provider visual evidence
  -> section visual-region fallback facts
  -> Design IR degraded fallback representation
  -> deterministic generator fallback rendering
  -> browser screenshot + visual diff evidence
```

## Contract

A visual-region fallback record should include:

- `kind`: visual-region fallback marker.
- `sourceNodeId`: source section/frame node id when available.
- `route` or page id.
- `viewport`: target viewport identity when viewport-specific evidence is used.
- `bounds`: source or screenshot-relative rectangle.
- `assetPath`: local artifact path for the region image or visual evidence.
- `assetHash`: content hash when available.
- `confidence`: bounded confidence label or numeric score.
- `fallbackReason`: e.g. `empty-section`, `sparse-section`, `source-semantics-missing`.
- `semanticStatus`: `degraded-visual-fallback`.
- `unclassified`: unresolved semantic gaps that must not be hidden.

The fallback MUST NOT be represented as a recognized semantic component unless a later component-recognition capability proves that semantic contract.

## Selection Rules

The first implementation should select a small set of high-residual empty/sparse sections, prioritizing sections identified by the archived residual attribution such as repeated feature/editorial sections and CTA sections.

A section is eligible only when:

- It is visible in source/target evidence.
- It has high residual mismatch.
- Its Design IR semantic content is absent or materially sparse.
- A bounded section-level region can be produced or referenced.
- It does not require replacing the entire page screenshot.

## Rendering Rules

The generator may render a visual-region fallback only when:

- The section has explicit fallback facts.
- Existing semantic content is absent or below the fallback threshold.
- The fallback is scoped to the section region rather than the full page.
- The output marks the region as degraded/fallback evidence for traceability.
- Legacy rendering remains unchanged when fallback facts are absent.

## Visual Comparison Rules

Provider-rendered Figma PNGs may include fully transparent canvas pixels outside the visible design content. Those pixels are source-provider canvas background, not visual design content. The visual comparison loop should ignore only pixels whose baseline alpha is exactly `0`, record the ignored count, and compute mismatch ratio over the remaining comparable baseline pixels. Opaque and semi-transparent baseline pixels remain subject to the existing threshold.

## Alternatives Considered

- Full-page screenshot substitution: rejected because it bypasses generation and destroys semantic maintainability.
- Broad component compiler: deferred because source semantics are insufficient and implementation scope is too large.
- Asset/vector extraction first: deferred because current Design IR asset coverage is insufficient and component/region ownership is unclear.
- Layout composition rewrite: deferred because layout cannot reconstruct absent visual facts.
- Continue nested text extraction: rejected as primary because prior change recovered nested content but visual matrix remained blocked.

## Risks

- Risk: fallback improves appearance but reduces semantic output quality.
  - Mitigation: label as degraded visual fallback with provenance and confidence; forbid promotion claims.
- Risk: implementation overfits Experiment 03 node ids.
  - Mitigation: selection may consume Experiment 03 evidence, but generator behavior must be driven by fallback facts in IR/artifacts, not hard-coded ids.
- Risk: visual evidence requires provider token-backed section renders.
  - Mitigation: stop and provide exact user-run command when credentials are required.
- Risk: source drift is incorrectly classified as harmless.
  - Mitigation: require generated-source drift classification and fail closed on unrelated semantic or high-impact `unclassified` drift.
- Risk: transparent baseline masking weakens visual evidence.
  - Mitigation: mask only fully transparent baseline pixels, retain the existing mismatch threshold for comparable pixels, and record comparable/ignored pixel counts in evidence.

## Verification Plan

- Focused tests for fallback record creation/validation and fallback rendering behavior.
- `npm run workflow:experiment-03:consume-source` if source/Design IR enrichment changes.
- `npm run workflow:experiment-03:generate-visual-evidence` for the full 14-target matrix.
- Validate that every target records generated project artifacts, browser render evidence, target/generated screenshots, visual diff report, threshold, viewport, command, timestamp, and result.
- Record visual delta against the current blocked Experiment 03 matrix.
- Run `npx openspec validate add-experiment-03-section-visual-region-fallback --strict`.
- Run `npx openspec validate --all --strict`.
- Run `npx agent-fabric doctor --target .`.
- Run `npx agent-fabric generate --target . --runtime all --check`.
- Run `git diff --check`.

## Claim Boundaries

Allowed:

- Bounded source-backed section visual-region fallback was implemented.
- Experiment 03 visual evidence and delta were measured.
- Specific fallback sections were rendered through degraded visual evidence.

Forbidden:

- Stable mismatch reduction.
- Generator promotion.
- Accepted baseline replacement.
- Global generator improvement.
- Component recognition solved.
- Experiment 03 accepted or complete.
