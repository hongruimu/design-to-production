---
phase_id: add-responsive-constraints-probe-mode
change_id: add-responsive-constraints-probe-mode
status: completed
updated_at: 2026-09-04T15:40:00+08:00
---

# Summary: add-responsive-constraints-probe-mode

## Outcome

- Added deterministic governed runner support for `responsive-constraints-probe`.
- Kept implementation outside `packages/project-generator/**`; default generator behavior is unchanged.
- Preserved fail-closed behavior for unsupported modes.
- Collected real Responsive Constraints candidate evidence through `npm run probe:governed`.

## Evidence

- Targeted runner tests passed: `node --experimental-strip-types --test packages/delivery-runner/test/governed-probe-runner.test.ts`.
- Responsive probe passed with `expected-capability-drift` source classification and visual mismatch ratio `0 <= 0.01`.
- Evidence is recorded in `.planning/phases/add-responsive-constraints-probe-mode/VERIFICATION.md` and the isolated probe artifact root.

## Decision Boundary

This phase completes the intervention-mode follow-up only. It does not select Responsive Constraints, update accepted baselines, promote any capability, or claim stable mismatch reduction. The result is available to the active probe batch as candidate-ranking evidence.
