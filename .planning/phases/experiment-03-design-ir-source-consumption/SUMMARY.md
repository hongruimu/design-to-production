---
phase: experiment-03-design-ir-source-consumption
change: experiment-03-design-ir-source-consumption
status: ready-to-archive
updated_at: 2026-09-08T04:07:27Z
work_mode: not-applicable
---

# Summary: experiment-03-design-ir-source-consumption

## Result

Experiment 03 now has a source-consumption workflow that reads prepared Synkra Figma provider artifacts, emits per-page/per-viewport Design IR evidence, and writes Design System evidence reports without generating pages or touching `packages/project-generator/**`.

## Implemented

- Added `npm run workflow:experiment-03:consume-source`.
- Added `--consume-source` behavior to `run-experiment-03-workflow.mjs`.
- Reused existing `packages/design-understanding` Design IR creation instead of creating a separate Design IR interpretation.
- Wrote source-consumption evidence under ignored Experiment 03 artifact paths.
- Wrote Design System candidate evidence for tokens, components, page templates, reuse, and explicit `unclassified` findings.

## Evidence

- Source preparation reuse passed with `status: source-prepared`.
- Source consumption passed with `status: design-ir-source-consumed`.
- Source-consumption report covers 7 configured routes and 14 desktop/mobile viewport targets.
- Design System evidence includes 5 required reports and 5 explicit unclassified findings.
- OpenSpec validation, Agent Fabric doctor/generate checks, and `git diff --check` passed.

## Allowed Claims

- Experiment 03 Design IR/source-consumption evidence exists for the prepared Synkra provider source artifacts.
- Design System candidate evidence exists and records unresolved inference as `unclassified`.

## Forbidden Claims

- Do not claim Experiment 03 generated output exists.
- Do not claim visual diff passed or mismatch improved.
- Do not claim accepted baselines were created or replaced.
- Do not claim Design System extraction is complete.
- Do not claim any generator capability improved or was promoted.
