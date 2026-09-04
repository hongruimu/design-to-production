---
phase_id: add-deterministic-governed-probe-runner
change_id: add-deterministic-governed-probe-runner
status: verified
updated_at: 2026-09-04T09:18:42+08:00
---

# Verification: add-deterministic-governed-probe-runner

## Scope Verified

- Project boundary: `delivery-runner` tooling plus root runner entrypoint.
- Protected boundary: no `packages/project-generator/**` implementation edits.
- Purpose: deterministic governed probe execution seam, not candidate selection or output capability promotion.

## Command Evidence

| Command | Status | Evidence |
| --- | --- | --- |
| `node --experimental-strip-types --test packages/delivery-runner/test/governed-probe-runner.test.ts` | passed | `8/8` tests passed for manifest validation, invalid manifest, path isolation, preflight, unsupported modes, report claims, and visual evidence gating. |
| `npm run test:delivery-runner` | passed | `207/207` delivery-runner tests passed. |
| `npm run probe:governed -- --manifest artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/manifest.json` | passed | With local server/browser permission, report status `passed`, source diff `control`, visual diff `passed`, mismatch ratio `0`. |
| `openspec validate add-deterministic-governed-probe-runner --strict` | passed | Change is valid. |
| `openspec status --change add-deterministic-governed-probe-runner` | passed | Proposal, specs, design, and tasks artifacts are complete. |
| `npx agent-fabric doctor --target .` | passed | Agent workflow registry, capabilities, policies, phase wrappers, verification config, templates, OpenSpec local schema, and runtime files passed. |
| `npx agent-fabric generate --target . --runtime all --check` | passed | Generated runtime files are current. |
| `git diff --check` | passed | No whitespace errors. |
| `git status --short -- packages examples` | passed | Only new `packages/delivery-runner` runner modules/tests are present; no `examples/**` accepted evidence or `packages/project-generator/**` default behavior changed. |
| `npx agent-fabric handoff complete --target . --change add-deterministic-governed-probe-runner --phase add-deterministic-governed-probe-runner --check` | passed | OpenSpec tasks complete, verification evidence recorded, Visual Diff Hard Gate satisfied, and summary evidence recorded. |
| `npx agent-fabric handoff complete --target . --change add-deterministic-governed-probe-runner --phase add-deterministic-governed-probe-runner --write` | passed | `.planning/STATE.md` updated and handoff complete write passed. |
| `openspec instructions apply --change add-deterministic-governed-probe-runner --json` | passed | State `all_done`; progress `52/52`. |

## Issue Analysis Governance

- Problem types classified: Evidence Sufficiency, Gate Bypass Risk, Capability Effect Attribution, Dependency Determinism.
- Affected gates: Visual Diff Hard Gate, source diff classification, candidate ranking, future implementation selection, archive readiness.
- Decision: implement a manifest-backed `noop-control` runner, dependency preflight, isolated reports, unsupported-mode fail-closed behavior, and explicit claim boundaries.
- Root cause: the prior probe batch could not safely rank candidates because probe execution depended on ad hoc generated-source manipulation and incomplete visual/source evidence.
- `Unclassified`: none remaining for the runner seam; candidate-specific probe effects remain unclassified until the separate probe-batch change executes candidate probes.
- Allowed claim: runner mechanics and `noop-control` evidence seam are validated.
- Forbidden claims: capability selected, Typography/Layout/Responsive implemented, default generator behavior improved, baseline replaced, stable mismatch reduction.

## Commands Run

### Targeted Unit Tests

Command:

```bash
node --experimental-strip-types --test packages/delivery-runner/test/governed-probe-runner.test.ts
```

Result:

- Exit code: `0`
- Tests: `8`
- Passed: `8`
- Failed: `0`

Coverage:

- Complete manifest validation.
- `invalid-manifest` structured failure for incomplete manifests.
- Accepted evidence and promoted spec path isolation.
- Dependency preflight for missing packages and missing lockfile expectations.
- Unsupported intervention fail-closed behavior.
- `dependency-action-required` report writing.
- Independent `source-diff-classification.json` report writing.
- `noop-control` cannot report `passed` without visual evidence.

TDD red checks observed before implementation:

- Missing lockfile preflight initially returned `passed` instead of `dependency-action-required`.
- `source-diff-classification.json` was initially missing.
- Incomplete manifests initially threw instead of returning `invalid-manifest`.

### Full Delivery Runner Tests

Command:

```bash
npm run test:delivery-runner
```

Result:

- Exit code: `0`
- Tests: `207`
- Passed: `207`
- Failed: `0`

### Governed Probe CLI Smoke

Command attempted inside default sandbox:

```bash
npm run probe:governed -- --manifest artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/manifest.json
```

Result:

- Exit code: `1`
- Cause: default sandbox cannot bind local Next preview port.
- Direct server check showed `listen EPERM: operation not permitted 127.0.0.1:3453`.
- Interpretation: environment permission blocker, not runner contract failure.

Command rerun with approved local server/browser permission:

```bash
npm run probe:governed -- --manifest artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/manifest.json
```

Result:

- Exit code: `0`
- Report status: `passed`
- Dependency status: `passed`
- Intervention mode: `noop-control`
- Source diff classification: `control`
- Visual diff status: `passed`
- Mismatch ratio: `0`
- Max mismatch ratio: `0.01`

Artifacts:

- Manifest: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/manifest.json`
- Generated project: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/generated/cruip-simple-light`
- Probe report: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/reports/probe-report.json`
- Source diff classification: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/reports/source-diff-classification.json`
- Visual report: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/reports/visual-diff.json`
- Generated screenshot: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/screenshots/home.png`
- Diff image: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/diff/home.png`
- Target screenshot: `examples/experiment-01-cruip-simple-light/evidence/accepted/visual/home.png`

Visual report evidence:

- Browser command: `npm run build && npm run dev -- -H 127.0.0.1 -p 3452`
- Preview URL: `http://127.0.0.1:3452/`
- Viewport: `1440x4083`
- Baseline SHA-256: `3bc155c4639be9fae52c8c651e11d90787a1cb24d936e0f03f9d7eba6e54ae72`
- Screenshot SHA-256: `3bc155c4639be9fae52c8c651e11d90787a1cb24d936e0f03f9d7eba6e54ae72`
- Mismatch pixels: `0`
- Mismatch ratio: `0`
- Review gate: `false`

## Visual Diff Hard Gate

- Required: yes
- Reason: this change adds a governed probe runner and executes a browser-rendered `noop-control` probe used as runner evidence.
- Generation evidence: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/generated/cruip-simple-light`.
- Browser render evidence: local Next preview passed at `http://127.0.0.1:3452/` after approved local server/browser execution.
- Target screenshot: `examples/experiment-01-cruip-simple-light/evidence/accepted/visual/home.png`.
- Generated screenshot: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/screenshots/home.png`.
- Visual diff or mismatch report: `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/reports/visual-diff.json` and `artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/out/diff/home.png`.
- Threshold: mismatch ratio `0` <= max `0.01`; pixelmatch threshold `0.15`.
- Viewport: `1440x4083`, device scale `1`.
- Command: `npm run probe:governed -- --manifest artifacts/governed-probes/add-deterministic-governed-probe-runner/noop-control-exp01/manifest.json`.
- Timestamp: probe report `2026-09-04T09:18:30.752Z`; visual report `2026-09-04T09:18:42.821Z`.
- Result: pass
- Blocking status: pass

Interpretation:

- This gate is satisfied only for the `noop-control` runner mechanics smoke.
- This is not evidence that Typography, Layout Stack, Responsive Constraints, or any other generator capability improves visual mismatch.
- Candidate-specific probe ranking remains blocked until `run-first-governed-capability-discovery-probe-batch` executes candidate manifests with visual diff and source diff evidence.

## Architecture Drift Check

- `docs/architecture/project-generator.md` now states that available discovery probes must use the manifest-backed runner instead of ad hoc generated-source edits or default generator mutation.
- `docs/architecture/project-generator-system-roadmap.md` now records the runner as the enabling step when the first probe batch cannot produce complete evidence safely.
- OpenSpec delta specs define the runner contract and the workflow consumption rule.
- Agent runtime governance already treats governed probes as evidence-producing exploration and preserves Visual Diff Hard Gate requirements.
- Generated runtime files must still pass `agent-fabric generate --target . --runtime all --check` before completion.
