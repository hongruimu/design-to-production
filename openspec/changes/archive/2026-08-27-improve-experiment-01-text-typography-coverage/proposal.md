# Proposal: improve-experiment-01-text-typography-coverage

## Problem

The visual refinement daily runner currently identifies `text-typography` as the owner phase for Experiment 01. The latest evaluation reports 54 text nodes total, 29 mapped, and 25 unmapped text nodes. This means the next visual refinement work should not begin with downstream CSS polish; it should first improve Design IR text and typography coverage or explicitly classify non-semantic/decorative text so the gate can advance with evidence.

## Goals

- Investigate the 25 unmapped Figma text node ids reported by the current visual refinement evaluation.
- Improve `packages/design-understanding` so source-backed text/typography intent is preserved or intentionally classified.
- Distinguish between text that should become maintainable website content and text that should be ignored because it is decorative, duplicated, hidden, or asset-rendered.
- Refresh evidence through the daily runner and, when needed, the full Experiment 01 workflow.
- Reduce or eliminate the text-typography gate blocker without hand-editing generated business page output.

## Non-Goals

- Do not tune visual polish in `packages/project-generator` until Design IR text coverage evidence is clear.
- Do not lower visual diff thresholds to force acceptance.
- Do not change the visual refinement loop contract schema.
- Do not refetch Figma unless current source artifacts are proven insufficient.
- Do not introduce autonomous repair behavior.

## Proposed Change

Add focused Design IR coverage improvements for Experiment 01 text and typography evidence. The change should start from the daily runner output and inspect the listed unmapped node ids in the current source artifacts and Design IR. Each unmapped node should become either mapped text/typography intent or an explicit ignored/decorative classification that is reflected in coverage evidence and tests.

## Affected Projects

- Project: `packages/design-understanding`
- Reason: owns source interpretation, text coverage, typography intent, and ambiguity classification.
- Boundary impact: primary implementation should stay inside `packages/design-understanding`; `packages/delivery-runner` may need reporting/test updates only if existing coverage fields cannot express ignored/decorative text decisions.

Supporting reads:

- `examples/experiment-01-cruip-simple-light/artifacts/visual-refinement-loop/evaluation.json`
- `examples/experiment-01-cruip-simple-light/artifacts/design-ir.json`
- `examples/experiment-01-cruip-simple-light/artifacts/experiment-01-cruip-simple-light/source/metadata.json`
- `docs/experiments/visual-refinement-contract-workflow-handoff.md`

## Success Criteria

- The 25 currently unmapped text node ids are investigated and accounted for.
- Design IR text coverage improves by mapping valid text nodes or recording explicit ignore/decorative decisions for nodes that should not become semantic website text.
- Tests in `packages/design-understanding` cover the text coverage behavior using source-backed fixture data or representative Figma node-tree input.
- Daily runner output no longer reports the same unexplained `text-typography` blocker for the current artifacts after regeneration/evaluation.
- Generated business page code is not hand-edited.

## Open Questions

- Should ignored/decorative text nodes count as mapped coverage, or should the coverage model add a separate accounted/ignored bucket?
- Are all 25 nodes genuinely text content, or are some part of provider-rendered visual assets that should be covered by asset evidence instead?
