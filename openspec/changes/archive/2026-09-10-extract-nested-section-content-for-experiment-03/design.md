# Design: extract-nested-section-content-for-experiment-03

## Overview

This change adds a minimum nested-content seam between Figma source understanding and deterministic generation. The current Experiment 03 evidence shows that page and section shells exist, but nested visible content is not preserved well enough for Synkra pages. The design therefore improves content observability before attempting broader layout or component work.

## Current Evidence

- `experiment-03-multipage-generation-visual-evidence` produced a runnable multi-page project and full visual matrix.
- The visual matrix failed: `0/14` targets passed, all above `0.01` mismatch threshold.
- Residual attribution ranked likely causes as:
  1. component recognition/content structure
  2. text extraction/content capture
  3. section classification
  4. asset rendering, not separately measurable because current page IR reports no assets
  5. layout composition, secondary until content is available
- Current page Design IR artifacts preserve all configured page/viewport files but typically include only one text node and no assets.

## Five-Step Loop

### Characterize

- Treat current Experiment 03 reports as the baseline for this slice.
- Measure per page/viewport:
  - number of visible text nodes preserved in Design IR
  - number of button-like labels preserved
  - number of sections with recovered nested children
  - remaining ambiguous sections
  - visual mismatch before and after this slice

### Select

- Select nested visible content extraction/rendering first.
- Reject broad layout compiler rewrite because layout tuning cannot restore absent content.
- Reject full Design System extraction because it is too broad for the next safe slice.
- Reject asset rendering as the primary slice because current IR does not yet expose assets well enough to measure independently.

### Contract

Design IR section-like nodes should be able to carry recovered nested children with:

- `id`: source node id
- `kind`: `text` or `button-like`
- `text`: visible string content
- `sourceBounds`: original source bounds
- `relativeBounds`: bounds relative to the parent section when available
- `typography`: best-effort typography hint when available
- `style`: best-effort color/background/border/radius hint when available
- `provenance`: source node id, source node type, extraction strategy
- `confidence`: high/medium/low

The generator fallback may render recovered children when no richer renderer covers the section. It must preserve deterministic output and avoid duplicating content already represented by existing section text/button arrays.

### Compile

Implementation should prefer focused modules:

- `packages/design-understanding/src/*nested-content*` or equivalent for extraction logic.
- `packages/project-generator/src/*nested-content*` or equivalent for rendering logic.
- Keep `index.ts` as orchestration/exports only where feasible.

### Prove

Verification requires:

- focused extraction tests or fixture checks
- project-generator render tests or generated-source checks
- fresh `npm run workflow:experiment-03:consume-source`
- fresh `npm run workflow:experiment-03:generate-visual-evidence`
- visual delta report against the current `experiment-03-multipage-generation-visual-evidence` evidence
- OpenSpec validation, Agent Fabric checks, and `git diff --check`

## Compatibility

- Existing Design IR consumers must tolerate absence of nested content.
- Existing Experiment 01/02 outputs must preserve current behavior unless nested content is explicitly present and covered by tests/evidence.
- Legacy section text/button rendering must not duplicate recovered nested children.

## Fail-Closed Rules

- If recovered content is not source-backed, do not render it as factual content.
- If extraction creates overlapping duplicate text, classify and block or dedupe deterministically.
- If visual evidence cannot be produced for all 14 Experiment 03 targets, do not mark handoff complete.
- If this work requires asset rendering, broad component compiler, or broad layout rewrite, split into a follow-up.

## Claims

Allowed:

- Nested visible content extraction/rendering was implemented for bounded supported cases.
- Experiment 03 content coverage and visual delta were measured.

Forbidden:

- Stable mismatch reduction.
- Accepted baseline replacement.
- Generator promotion.
- Global generator improvement.
- Final Experiment 03 acceptance.
