# Experiment 02 Final Acceptance Evidence

## Archive Durability Status

The workflow acceptance described below was reached in the original workspace. The repository-wide `.gitignore` excludes `artifacts` and `generated` directories, so the referenced source artifacts, generated project, screenshots, diff, and reports are not currently available from a fresh clone.

This document records the accepted local workflow snapshot; it is not yet a self-contained durable archive. A follow-up requirement must define accepted artifact storage, require referenced-file existence and hashes, and provide cached-source regeneration before Experiment 02 becomes a portable regression benchmark.

## Accepted Workflow Snapshot

- Artifact timestamp: `2026-08-27T13:18:55.620Z`.
- Source mode: `figma-api`.
- Final status: `ready`.
- Final acceptance: `eligible`.
- Owner phase: `polish-stop`.
- Decision: `stop-and-archive`.
- Sections discovered/classified/generated: `10 / 10 / 10`.
- Text total/mapped/unmapped: `114 / 114 / 0`.
- Asset candidates/referenced/exported/failed/deferred: `42 / 42 / 42 / 0 / 0`.
- Desktop screenshot: captured at logical viewport `1440 x 5344`, with no horizontal overflow.
- Mobile screenshot: captured at `390 x 844`, with no horizontal overflow.
- Desktop visual mismatch: `17534` pixels, ratio `0.009114063539587491`.
- Product acceptance threshold: `0.01`.
- Known differences: none recorded.
- Blockers: none recorded.

The accepted delivery report records a successful generated-project build, successful Chromium rendering, captured screenshot evidence, passed desktop visual comparison, and a deployment-adapter dry-run handoff. The delivery endpoint was the local preview `http://127.0.0.1:3202/`; no durable remote production deployment was performed.

## Maintainability Evidence

- `fullPageScreenshotSubstitution: false`
- `handEditedGeneratedBusinessCode: false`
- `missingAssetPlaceholderCount: 0`
- `sourceArtifactsTraceable: true`

These values satisfy the implemented Experiment 02 maintainability contract. They are workflow guardrails rather than tamper-proof proof against every possible manual-edit or image-substitution technique.

## Final Verification Rerun

The following commands were rerun from the repository root on 2026-08-28 after the retrospective and archive-status corrections:

- `npm run baseline:experiment-01`
  - Result: passed.
  - Baseline decision remained `stop-and-archive` with no failures.
- `npm --prefix packages/source-adapters test`
  - Result: passed; `19` tests passed, `0` failed.
- `npm --prefix packages/delivery-runner test`
  - Result: passed; `66` tests passed, `0` failed.
- `npm --prefix packages/verification-loop test`
  - Result: passed; `9` tests passed, `0` failed.
- `openspec validate --all --strict`
  - Result: passed; `7` items passed, `0` failed.
- `./node_modules/.bin/agent-fabric verify --target .`
  - Result: passed; all reported workflow registry, policy, wrapper, template, and generated-agent checks were `OK`.

The Figma-token-backed Experiment 02 workflow was not rerun during this documentation audit because credentials are intentionally not stored in the repository. Final Experiment 02 acceptance remains based on the provider-backed artifact snapshot generated at `2026-08-27T13:18:55.620Z`; the commands above verify current regression, package, specification, and workflow-configuration health.

## Evidence Paths

- Evaluation: `examples/experiment-02-generalization-challenge/artifacts/generalization/evaluation.json`
- Delivery report: `examples/experiment-02-generalization-challenge/artifacts/delivery-report.json`
- Verification report: `examples/experiment-02-generalization-challenge/artifacts/verification-report.json`
- Responsive report: `examples/experiment-02-generalization-challenge/artifacts/responsive/report.json`
- Source metadata: `examples/experiment-02-generalization-challenge/artifacts/experiment-02-generalization-challenge/source/metadata.json`
- Deploy dry-run: `examples/experiment-02-generalization-challenge/artifacts/deploy-dry-run.json`
- Cross-experiment comparison: `examples/experiment-02-generalization-challenge/artifacts/generalization/comparison.json`
- Retrospective: `docs/experiments/experiment-02-generalization-retrospective.md`
