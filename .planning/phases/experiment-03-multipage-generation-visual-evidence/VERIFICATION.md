# Verification: experiment-03-multipage-generation-visual-evidence

## Status

- Status: `effect-evidence-required`
- Reason: Experiment 03 generated project builds and the full visual matrix was produced, but all configured page/viewport targets exceed the `0.01` mismatch threshold.
- Handoff completion: not run, because Visual Diff Hard Gate did not pass.
- Archive readiness: false.

## Work Mode

- Mode: `implementation-iteration`
- Output-affecting: yes
- Visual Diff Hard Gate: required and blocking
- Allowed claim: a bounded Experiment 03 multi-page generation/evidence workflow exists and produces real build/browser/visual-diff evidence.
- Forbidden claims: stable mismatch reduction, accepted baseline replacement, generator promotion, global generator improvement, or final Experiment 03 acceptance.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm run workflow:experiment-03:reuse-source` | passed | Status `source-prepared`. |
| `npm run workflow:experiment-03:consume-source` | passed | Status `design-ir-source-consumed`. |
| `npm run workflow:experiment-03:generate-visual-evidence` | passed | Workflow executed fail-closed and wrote `visual-evidence-blocked` evidence. |
| `npx openspec validate experiment-03-multipage-generation-visual-evidence --strict` | passed | Change validation passed. |
| `npx openspec validate --all --strict` | passed | 23 items passed. |
| `npx agent-fabric doctor --target .` | passed | Doctor checks passed. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime generated files are current. |
| `git diff --check` | passed | Whitespace check passed. |

## Generated Artifacts

- Generated project root: `examples/experiment-03-synkra/generated/app`
- Generated source manifest: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`
- Visual evidence report: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- Install log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-install.log`
- Build log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-run-build.log`
- Server log: `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/logs/npm-run-start.log`

## Visual Matrix Summary

- Matrix status: blocked.
- Target count: 14.
- Passed count: 0.
- Blocked count: 14.
- Mismatch summary:
  - landing desktop 0.3100, mobile 0.2524.
  - features desktop 0.5396, mobile 0.3837.
  - about desktop 0.4630, mobile 0.5492.
  - blog desktop 0.4727, mobile 0.5311.
  - blog-detail desktop 0.1532, mobile 0.2678.
  - changelog desktop 0.7373, mobile 0.2567.
  - pricing desktop 0.1259, mobile 0.2137.

## Visual Diff Hard Gate

- Generation evidence: `examples/experiment-03-synkra/generated/app` and `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`.
- Browser render evidence: present for all 14 configured page/viewport targets; screenshots are under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/`.
- Target screenshot: provider-backed screenshots are present for all 14 configured page/viewport targets under `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/`.
- Generated screenshot: generated screenshots are present for all 14 configured page/viewport targets under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/`.
- Visual diff or mismatch report: diff images and per-target reports are present under `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/diffs/` and `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/visual-diffs/`.
- Threshold: `0.01` per configured target.
- Viewport: all configured desktop/mobile targets were evaluated.
- Command: `npm run workflow:experiment-03:generate-visual-evidence`.
- Timestamp: `2026-09-08T08:25:22.097Z`.
- Result: blocked, because `passedCount` is `0` and `blockedCount` is `14`.
- Blocking status: active blocker; do not run `handoff complete --write` and do not archive this change.
- Next safe delivery point: `effect-evidence-required`.

## Drift And Baseline Checks

- Generated-source drift classification: `expected-experiment-03-generated-output`.
- Accepted baselines: unchanged by this change.
- Source and Design IR artifacts are consumed as inputs, not treated as generated-output baselines.
- Design System/reuse evidence is referenced separately from page visual mismatch and does not prove final Design System extraction.
