---
phase_id: add-layout-stack-probe-mode
change_id: add-layout-stack-probe-mode
status: completed
updated_at: 2026-09-04T10:30:00+08:00
---

# Summary: add-layout-stack-probe-mode

## Outcome

- Added deterministic governed runner support for `layout-stack-probe`.
- Kept implementation outside `packages/project-generator/**`; default generator behavior is unchanged.
- Preserved fail-closed behavior for unsupported modes, including `responsive-constraints-probe`.
- Collected real Layout Stack candidate evidence through `npm run probe:governed`.

## Evidence

- Targeted runner tests passed: `node --experimental-strip-types --test packages/delivery-runner/test/governed-probe-runner.test.ts`.
- Full delivery-runner tests passed: `npm run test:delivery-runner`.
- Layout probe passed with `expected-capability-drift` source classification and visual mismatch ratio `0 <= 0.01`.
- Evidence is recorded in `.planning/phases/add-layout-stack-probe-mode/VERIFICATION.md` and the isolated probe artifact root.

## Decision Boundary

This phase completes the intervention-mode follow-up only. It does not select Layout Stack, update accepted baselines, promote any capability, or claim stable mismatch reduction. The result is available to the active probe batch as candidate-ranking evidence.
