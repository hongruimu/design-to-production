# Verification: experiment-03-multipage-generation-visual-evidence

## Status

- Status: `ready-to-archive` after Agent Fabric handoff completion sync.
- Reason: Experiment 03 generated project builds, browser evidence exists, generated-source drift is classified, and the full 14-target Visual Diff Hard Gate now passes.
- Handoff completion: ready after final Agent Fabric completion sync.
- Archive readiness: ready after final Agent Fabric completion sync.

## Work Mode

- Mode: `implementation-iteration`.
- Output-affecting: yes.
- Visual Diff Hard Gate: required and passed.
- Allowed claim: a bounded Experiment 03 multi-page generation/evidence workflow exists and produces passing build/browser/screenshot/visual-diff evidence for the configured Synkra matrix.
- Forbidden claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm run workflow:experiment-03:reuse-source` | passed | Status `source-prepared`. |
| `npm run workflow:experiment-03:consume-source` | passed | Status `design-ir-source-consumed`. |
| `npm run workflow:experiment-03:generate-visual-evidence` | passed | Final integrated run `experiment-03-2026-09-10T03:08:04.014Z` passed 14/14 visual targets. |
| `npx openspec validate experiment-03-multipage-generation-visual-evidence --strict` | passed | Change validation passed. |
| `npx openspec validate --all --strict` | passed | OpenSpec strict validation passed in the final archive sequence. |
| `npx agent-fabric doctor --target .` | passed | Doctor checks passed in the final archive sequence. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current in the final archive sequence. |
| `git diff --check` | passed | Whitespace check passed in the final archive sequence. |

## Generated Artifacts

- Generated project root: `examples/experiment-03-synkra/generated/app`.
- Generated source manifest: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`.
- Visual evidence report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Install log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-install.log`.
- Build log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-run-build.log`.
- Server log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-run-start.log`.

## Visual Matrix Summary

- Matrix status: passed.
- Target count: 14.
- Passed count: 14.
- Blocked count: 0.
- Highest final mismatch ratios: `about-mobile=0.007827812643958012`, `changelog-mobile=0.00410300171204388`, `blog-mobile=0.0034201717362829284`, all below threshold `0.01`.
- Transparent-baseline evidence: `about-mobile` ignored 225455 fully transparent baseline pixels and compared 570913 opaque/comparable pixels; `blog-mobile` ignored 188890 fully transparent baseline pixels and compared 494712 opaque/comparable pixels.

## Visual Diff Hard Gate

- Gate status: passed.
- Required: yes.
- Reason: this is output-affecting Experiment 03 generated-output work.
- Generation evidence: `examples/experiment-03-synkra/generated/app` and `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`.
- Browser render evidence: present for all 14 configured page/viewport targets; every target has `browserRender.status=captured` and no horizontal overflow blockers in `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- Target screenshot: provider-backed screenshots are present for all 14 configured page/viewport targets under `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/`.
- Generated screenshot: generated screenshots are present for all 14 configured page/viewport targets under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/`.
- Visual diff or mismatch report: diff images and per-target reports are present under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/diffs/` and `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/visual-diffs/`.
- Threshold: `0.01` per configured target.
- Viewport: all configured desktop/mobile targets were evaluated for landing, features, about, blog, blog-detail, changelog, and pricing.
- Command: `npm run workflow:experiment-03:generate-visual-evidence`.
- Timestamp: `2026-09-10T03:08:04.014Z`.
- Result: passed
- Blocking status: pass
- Matrix status: `targetCount=14`, `passedCount=14`, `blockedCount=0`, no blockers.

## Drift And Baseline Checks

- Generated-source drift classification: `expected-experiment-03-generated-output`, no blockers.
- Accepted baselines: unchanged by this change.
- Source and Design IR artifacts are consumed as inputs, not treated as generated-output baselines.
- Design System/reuse evidence is referenced separately from page visual mismatch and does not prove final Design System extraction.

## Claim Boundaries

- Allowed: Experiment 03 multi-page generation/evidence workflow is implemented and the configured visual evidence matrix passes in the current integrated run.
- Forbidden: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.
