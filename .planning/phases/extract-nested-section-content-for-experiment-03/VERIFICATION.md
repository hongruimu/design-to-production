# Verification: extract-nested-section-content-for-experiment-03

## Work Mode

- Mode: `implementation-iteration`.
- Reason: this change modifies Design IR extraction and generated output for a bounded Experiment 03 content-recovery slice.
- Excluded modes: not `promotion-readiness`, not `baseline-sync`, not `discovery-probe` because this change implements code and does not promote, replace baselines, or run isolated ranking probes.
- Output-affecting: yes.
- Visual Diff Hard Gate: required and currently failed.

## Issue Analysis

- Problem Type: Implementation Capability Gap + Evidence Gate Blocker.
- Affected Gates: Visual Diff Hard Gate, Capability Effect Gate, Archive Gate.
- Evidence Observed: current Synkra Figma source exposes visible strings through shallow `INSTANCE.componentProperties` while many sections have no nested `TEXT` children.
- Root Cause: the previous Design IR extractor only preserved descendant `TEXT` nodes and missed component-property text exposed by Figma instances; the generator had no fallback renderer for section-local recovered content.
- Decision: implement a narrow nested-content seam in `design-understanding` and a deterministic generator fallback renderer.
- Minimal Fix: recover `TEXT` component properties and descendant text into section-local `nestedContent`, dedupe against existing text/buttons, and render only uncovered candidates.
- Durable Fix: keep nested-content facts in Design IR with provenance and coverage so later component/layout capabilities can consume them without broad rewrites.
- Allowed Claims: bounded nested content extraction/rendering exists; Experiment 03 content coverage and visual evidence were measured.
- Forbidden Claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final Experiment 03 acceptance.

## Commands

- `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts` — passed, 69/69.
- `npm run workflow:experiment-03:consume-source` — passed, status `design-ir-source-consumed`.
- `npm run workflow:experiment-03:generate-visual-evidence` — first sandbox run timed out on generated-project `npm install`; rerun with elevated network/runtime permission passed install/build/browser capture but failed Visual Diff Hard Gate.
- `npx openspec validate extract-nested-section-content-for-experiment-03 --strict` — passed.
- `npx agent-fabric doctor --target .` — passed.
- `npx agent-fabric generate --target . --runtime all --check` — passed.
- `git diff --check` — passed.

## Evidence Artifacts

- Source consumption report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`.
- Visual evidence report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Generated source manifest: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`.
- Generated project root: `examples/experiment-03-synkra/generated/app`.
- Generated nested content sample: `examples/experiment-03-synkra/generated/app/app/page.tsx` contains recovered `Synkra AI v6 is live` content with `data-source-node-id="15034:16416"`.

## Content Coverage Result

- Current measured targets: 14 page/viewport artifacts.
- Current measured sections: 110.
- Current measured direct text nodes: 14.
- Current recovered `nestedContent`: 35.
- Recovered nested text: 14.
- Recovered nested button-like entries: 21.
- Baseline reference: `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md` recorded the pre-slice gap as typically `text.total = 1` per page artifact and no nested-content seam.

## Visual Matrix Result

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

## Delta Against Prior Blocked Evidence

- Prior baseline source: `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`.
- The refreshed mismatch values are effectively unchanged versus the prior blocked matrix at four-decimal precision.
- Interpretation: this slice proves that missing `componentProperties` text can be recovered and rendered, but it does not prove material visual mismatch improvement.
- Follow-up implication: the next residual-attribution pass should not keep optimizing announcement/cookie text extraction as the primary lever; it should re-rank remaining losses, likely toward component recognition/section structure, asset rendering, or layout composition.

## Safe Delivery Point

- Status: `effect-evidence-required`.
- Reason: implementation and source-content coverage are proven, but `0/14` visual targets pass the `0.01` threshold.
- Handoff completion and OpenSpec archive are intentionally not run.
