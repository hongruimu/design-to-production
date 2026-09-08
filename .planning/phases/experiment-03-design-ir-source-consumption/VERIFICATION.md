---
phase: experiment-03-design-ir-source-consumption
change: experiment-03-design-ir-source-consumption
status: passed
verified_at: 2026-09-08T04:07:27Z
work_mode: not-applicable
visual_diff_hard_gate: not-applicable
---

# Verification: experiment-03-design-ir-source-consumption

## Work Mode Classification

- Mode: `not-applicable`.
- Reason: this change consumes prepared Experiment 03 source artifacts into Design IR/source-consumption and Design System evidence only.
- Excluded modes: not `implementation-iteration`, `promotion-readiness`, `baseline-sync`, or `discovery-probe` because it does not modify `packages/project-generator/**`, evaluate or promote a generator capability, update accepted baselines, or run candidate probes.
- Output-affecting: no generated website output is produced.
- Visual Diff Hard Gate: not applicable for this change; generated browser output and visual diff acceptance are deferred to a later output-affecting change.

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm run workflow:experiment-03:reuse-source` | passed | Reported `status: source-prepared`, `blockers: []`, and `readyForSourceConsumption: true`. |
| `npm run workflow:experiment-03:consume-source` | passed | Reported `status: design-ir-source-consumed`, `blockers: []`, and `readyForDesignIrConsumption: true`. |
| `node - <<'NODE' ... page Design IR unrelated node asset ambiguity check ... NODE` | passed | Verified all 14 page Design IR artifacts have `unrelatedNodeAssetAmbiguityCount: 0` after scoping page-level node assets to the current frame. |
| `npx openspec validate experiment-03-design-ir-source-consumption --strict` | passed | Change validation passed. |
| `npx openspec validate --all --strict` | passed | All 23 OpenSpec items passed strict validation. |
| `npx agent-fabric doctor --target .` | passed | Agent Fabric doctor reported OK for workflow registry, policies, templates, runtime files, and OpenSpec local schema. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Runtime instruction generation check passed without drift. |
| `git diff --check` | passed | No whitespace errors were reported. |

## Evidence Artifacts

- Source-consumption report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`.
- Page Design IR artifacts: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`.
- Design System tokens: `examples/experiment-03-synkra/artifacts/design-system/tokens.json`.
- Design System components: `examples/experiment-03-synkra/artifacts/design-system/components.json`.
- Design System page templates: `examples/experiment-03-synkra/artifacts/design-system/page-templates.json`.
- Design System reuse audit: `examples/experiment-03-synkra/artifacts/design-system/reuse-audit.json`.
- Design System unclassified findings: `examples/experiment-03-synkra/artifacts/design-system/unclassified-findings.json`.

## Coverage Checks

- Expected pages: 7.
- Covered pages: 7.
- Expected desktop/mobile viewport targets: 14.
- Written Design IR viewport artifacts: 14.
- Design System source frames: 5.
- Design System evidence reports: 5.
- Unclassified findings: 5.
- Unrelated page-level node asset ambiguity findings: 0.

## Guardrail Checks

- `packages/project-generator/**` changes: none.
- Accepted baseline changes: none.
- Generated pages/browser output: none.
- Visual diff or mismatch-improvement claim: none.
- Source/Design IR artifacts are provider-backed evidence artifacts, not accepted visual baselines.
