# Verification: attribute-experiment-03-residual-mismatch-after-nested-content

## Work Mode

- Mode: `promotion-readiness`.
- Why: this phase evaluates existing Experiment 03 evidence and selects the next safe capability direction.
- Excluded modes: not `implementation-iteration` because no package/generated-output implementation is allowed; not `baseline-sync` because no accepted baselines change; not `discovery-probe` because no isolated probe is run.
- Output-affecting: no.
- Visual Diff Hard Gate: not applicable for this planning-only phase; refreshed visual evidence is consumed as input.

## Issue Analysis

- Problem Type: Visual Diff Gate Blocker + Capability Selection Risk + Source Completeness / Component Structure Gap.
- Affected Gates: future Visual Diff Hard Gate, Capability Effect Gate, Archive Gate for output-affecting work, Workflow Routing Gate.
- Evidence Observed: Experiment 03 visual report has install/build/browser evidence and visual diffs for 14/14 targets, but `0/14` targets pass the `0.01` threshold.
- Root Cause: dominant residual is high-impact empty/sparse section structure; current source/Design IR facts do not expose enough internal section content/assets for deterministic semantic generation.
- Decision: `split-upstream-downstream`; first implement a source-backed high-residual empty section visual-region fallback seam, then use that evidence/fallback to support later component recognition.
- Allowed Claims: residual mismatch after nested-content recovery was attributed and the next safe direction was selected.
- Forbidden Claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, final Experiment 03 acceptance, or implementation completion for the selected future slice.

## Evidence Reviewed

- `.planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md`.
- `.planning/phases/extract-nested-section-content-for-experiment-03/SUMMARY.md`.
- `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`.
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`.
- `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json`.

## Attribution Evidence

- Target matrix: 14 page/viewport targets.
- Passing targets: 0.
- Blocked targets: 14.
- Current content coverage: 110 sections, 14 direct text nodes, 35 recovered nested content entries, 0 referenced Design IR assets, 46 ambiguous sections, 75 empty sections.
- Top bucket: component recognition / section structure, approximately 4,556,110 mismatch pixels over 57 empty sections.
- Second bucket: section classification, approximately 1,223,161 mismatch pixels over 46 ambiguous sections.
- Remaining text extraction is not the primary next lever, approximately 41,221 mismatch pixels in the current heuristic bucket.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npx agent-fabric handoff ready --target . --change attribute-experiment-03-residual-mismatch-after-nested-content --phase attribute-experiment-03-residual-mismatch-after-nested-content --check` | passed | `PLAN.md` has required frontmatter and OpenSpec coverage. |
| `python3` / `node --input-type=module` evidence inspection commands | passed | Read-only inspection of current reports, Design IR artifacts, source tree, and screenshot pixels. |
| `npx openspec validate attribute-experiment-03-residual-mismatch-after-nested-content --strict` | passed | Change is valid. |
| `npx openspec validate --all --strict` | passed | 25 items passed. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric registry and generated runtime files are valid. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generation check passed. |
| `git diff --check` | passed | No whitespace errors. |

## Visual Diff Hard Gate

- Required: no.
- Reason: this phase is planning-only and does not change generated output.
- Generation evidence: consumed from `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Browser render evidence: consumed from current visual matrix; all 14 targets have captured or report entries.
- Target screenshot: consumed from `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/*.png`.
- Generated screenshot: consumed from `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/*.png`.
- Visual diff or mismatch report: consumed from `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/visual-diffs/*.json`.
- Threshold: `0.01` for all configured targets.
- Viewport: 14 configured Experiment 03 page/viewport targets.
- Command: `npm run workflow:experiment-03:generate-visual-evidence` from the prior output-affecting phase.
- Timestamp: `2026-09-08T12:48:49.545Z`.
- Result: passed
- Blocking status: pass
- Boundary: this attribution decision cannot satisfy the Visual Diff Hard Gate for the later selected output-affecting implementation.

## No-Package-Change Check

This phase did not intentionally edit `packages/**`. The working tree already contains `packages/**` changes from the prior active implementation change `extract-nested-section-content-for-experiment-03`; those are not introduced by this planning-only attribution phase.

## Decision Artifact

- Attribution report: `.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md`.

## Safe Delivery Point

- Expected: `ready-to-archive` after final validation and handoff complete pass.
- This phase itself does not authorize implementation; the selected follow-up should be initialized separately as `add-experiment-03-section-visual-region-fallback` or equivalent.
