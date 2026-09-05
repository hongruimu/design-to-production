# Verification

## Commands

| Command | Status | Evidence |
| --- | --- | --- |
| `npm run test:delivery-runner` | passed | Exit code `0`; `236/236` delivery-runner tests passed. |
| `npm run test:clean-checkout` | passed | Exit code `0`; `7/7` clean-checkout tests passed. |
| `npx openspec validate implement-generated-source-comparator-dependency-determinism --strict` | passed | Change validation passed. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow registry, capabilities, policies, templates, OpenSpec schema, and runtime files passed doctor checks. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime instructions were current. |
| `git diff --check` | passed | No whitespace errors were reported. |
| `git status --short -- packages/project-generator examples` | passed | No `packages/project-generator/**`, `examples/**`, accepted screenshots, accepted evidence, or generated page output changes were reported. |
| `npx agent-fabric handoff complete --target . --change implement-generated-source-comparator-dependency-determinism --phase implement-generated-source-comparator-dependency-determinism --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate not required, and summary evidence recorded. |
| `npx agent-fabric handoff complete --target . --change implement-generated-source-comparator-dependency-determinism --phase implement-generated-source-comparator-dependency-determinism --write` | passed | `.planning/STATE.md` updated and handoff complete write passed. |

## Visual Diff Hard Gate

- Required: no.
- Reason: this change is limited to `packages/delivery-runner/**` generated-source comparator and candidate evidence handling; it does not change generator output, generated HTML/CSS/assets, screenshots, or mismatch behavior.
- Preservation: `expected-capability-drift` still requires passed visual evidence in `evaluateExperimentCandidateGates()` before candidate completion.
- Generation evidence: not-applicable.
- Browser render evidence: not-applicable.
- Target screenshot: not-applicable.
- Generated screenshot: not-applicable.
- Visual diff or mismatch report: not-applicable.
- Threshold: not-applicable.
- Viewport: not-applicable.
- Command: not-applicable.
- Timestamp: not-applicable.
- Result: passed.
- Blocking status: pass.

## Evidence Coverage

- Deterministic inventory: `packages/delivery-runner/test/generated-source-comparator.test.ts` covers stable ordered changed, added, removed, and format-only drift items.
- Dependency determinism: comparator tests cover lockfile-only non-blocking drift and package manifest runtime semantic blocking drift.
- Metadata classification: comparator tests cover known metadata path drift as non-blocking.
- Missing evidence and missing owner: candidate evaluation tests prove fail-closed behavior.
- Comparator preference: candidate evaluation tests prove comparator-produced drift evidence is preferred over embedded report drift.
- Baseline guard: provider-refresh result tests prove comparator-backed non-blocking drift can pass candidate gates but leaves baseline sync deferred and baseline update ineligible.
- Strict replay guard: existing candidate evaluation tests preserve `archive-check` generated-source hash mismatch failure.

## Drift And Claims

- No accepted baselines were updated.
- No accepted screenshots were updated.
- No generated page output was updated.
- No `packages/project-generator/**` files were changed.
- Allowed claim: delivery-runner now emits deterministic generated-source comparator evidence for candidate gate decisions when local accepted and candidate trees are comparable.
- Forbidden claim: stable mismatch reduction.
- Forbidden claim: capability promotion.
- Forbidden claim: accepted baseline replacement.
- Forbidden claim: global generator improvement.
