# Design: improve-experiment-01-text-typography-coverage

## Overview

This change follows the daily runner handoff: `ownerPhase=text-typography`, `ownerPackage=packages/design-understanding`, and `decision=continue-same-phase`. The work should improve the Design IR evidence layer before any downstream visual polish. The intended outcome is not merely a smaller screenshot diff; it is clearer, source-backed text and typography coverage evidence for Experiment 01.

## Current Evidence

Latest daily runner output reports:

- Owner phase: `text-typography`
- Owner package: `packages/design-understanding`
- Decision: `continue-same-phase`
- Reason: `Text and typography coverage is incomplete: 25 unmapped text node(s).`
- Current mismatch ratio: `0.00924021008517702`

The current evaluation lists these unmapped node ids:

- `201:10`, `201:11`, `201:17`, `201:18`, `201:30`, `201:31`, `201:33`, `201:34`, `201:40`, `201:41`, `201:51`, `201:52`, `201:66`, `201:67`, `201:227`, `201:228`, `201:236`, `201:237`, `201:245`, `201:246`, `201:261`, `201:262`, `201:318`, `201:319`, `201:320`

## Contracts

- Data contract: Design IR coverage must account for source-backed text nodes through mapped semantic text or explicit ignore/decorative classification.
- Package boundary: `packages/design-understanding` owns the primary behavior. Lower-level source artifacts remain inputs; generator changes are out of scope unless later evidence proves IR already contains the required typography intent.
- Workflow contract: daily runner output remains the handoff surface and should be refreshed after changes.

## Approach

1. Inspect the current source node tree and Design IR for each unmapped node id.
2. Classify each unmapped node as semantic content, duplicate/hidden text, decorative/asset text, or unsupported ambiguity.
3. Add tests in `packages/design-understanding` that demonstrate the expected mapping or accounting behavior.
4. Update Design IR creation logic so text coverage reflects accounted source text without silently dropping nodes.
5. Regenerate Experiment 01 Design IR through the workflow/stage entrypoint rather than hand-editing generated page code.
6. Run the daily runner again to confirm the next owner phase and decision.

## Alternatives Considered

- Patch generated Next.js output directly: rejected because it bypasses Design IR and makes the website less maintainable.
- Ignore the text coverage gate because visual diff already passes: rejected because the loop goal includes maintainability and source-backed evidence, not only pixel score.
- Treat all unmapped nodes as mapped automatically: rejected because hidden, decorative, duplicated, and asset-rendered text need explicit classification.

## Risks

- Risk: Some node ids are part of raster/vector provider assets rather than semantic text.
  - Mitigation: classify them explicitly and avoid forcing them into semantic content.
- Risk: Coverage accounting changes could make old tests brittle.
  - Mitigation: add focused tests around representative node-tree inputs and preserve existing coverage semantics where possible.
- Risk: Fixing coverage may reveal generator typography gaps.
  - Mitigation: stop at the Design IR boundary and let the next daily runner decision identify any downstream owner package.

## Rollout

- Migration: none expected for generated sites.
- Compatibility: preserve existing Design IR schema where possible; if new coverage fields are necessary, document and test them.
- Fallback: if source artifacts are insufficient to classify the nodes, record the source completeness gap and stop before guessing.
