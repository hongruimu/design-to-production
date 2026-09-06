# Summary: implement-generated-runtime-dependency-determinism-policy

## Result

- Status: ready-to-archive
- Work mode: `implementation-iteration`
- Implementation status: deterministic generated runtime dependency policy implemented
- Visual Diff Hard Gate: satisfied for fresh Experiment 01 and Experiment 02 candidates
- Handoff status: complete; Agent Fabric handoff completion check and write passed

## Completed

- Added focused dependency policy module: `packages/project-generator/src/generated-runtime-dependencies.ts`.
- Updated generated package manifest creation to use exact dependency versions through the new seam.
- Added Playwright to the generated manifest policy so workflows no longer need ad hoc manifest mutation.
- Removed redundant `npm install playwright --save-dev` from Experiment 01 and Experiment 02 workflows.
- Added TDD coverage proving generated manifests do not emit broad semver ranges.
- Produced fresh Experiment 01 and Experiment 02 browser render, screenshot, visual diff, and generated manifest evidence.

## Evidence Summary

| Evidence | Result |
| --- | --- |
| `npm test --prefix packages/project-generator` | passed, 39/39 tests |
| Experiment 01 visual diff | passed, mismatch `0.008882187661577817 <= 0.01` |
| Experiment 02 visual diff | passed, mismatch `0.009114063539587491 <= 0.01` |
| Generated manifests | no broad `^` or `~` dependency ranges in fresh Experiment 01/02 candidates |
| Accepted baseline writes | none |
| Provider artifact writes | none |
| Handoff completion | passed and `.planning/STATE.md` updated |

## Known Non-Blocking Boundary

The workflow wrappers still exit with code `1` because candidate baseline comparison fails at `generated-source`. That is not a visual failure and not a reason to mutate accepted baselines in this change. It means a later `baseline-sync` work mode must explicitly decide whether accepted generated-source baselines should be updated.

## Allowed Claims

- The scoped dependency policy implementation is in place.
- Focused unit tests pass.
- Fresh Experiment 01 and Experiment 02 visual safety checks pass.
- Generated manifests for the scoped dependencies are deterministic and exact.

## Forbidden Claims

- Accepted baseline replacement.
- Font Metrics promotion.
- Stable mismatch reduction.
- Visual improvement.
- Full lockfile drift authorization.
- Global generator improvement.
