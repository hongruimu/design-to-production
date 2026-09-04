---
phase_id: add-deterministic-governed-probe-runner
change_id: add-deterministic-governed-probe-runner
status: implementation-complete
updated_at: 2026-09-04T09:18:42+08:00
---

# Summary: add-deterministic-governed-probe-runner

## Delivered

- Added a manifest-backed governed probe runner entrypoint: `run-governed-probe.mjs` and `npm run probe:governed`.
- Added focused delivery-runner modules for manifest validation, dependency preflight, report writing, runner orchestration, and visual evidence capture.
- Added fail-closed statuses for `invalid-manifest`, `dependency-action-required`, and `unsupported-intervention-mode`.
- Added artifact isolation checks that reject accepted evidence paths, promoted OpenSpec specs, forbidden write roots, and generated project roots outside the probe artifact root.
- Added dependency readiness checks for generated project scripts, runtime/browser packages, local `node_modules`, and lockfile expectations.
- Added isolated reports under probe artifacts, including `probe-report.json`, `source-diff-classification.json`, `visual-diff.json`, generated screenshot, and diff image.
- Added targeted tests for runner contracts and kept the full delivery-runner suite passing.

## Boundaries Preserved

- No `packages/project-generator/**` implementation behavior was changed.
- No accepted evidence, accepted generated source, baseline manifest, or promoted spec was updated by the runner.
- No candidate capability was selected, implemented, promoted, or claimed as mismatch-improving.
- Probe artifacts remain isolated under `artifacts/governed-probes/**`.

## Safe Next Step

- Resume `run-first-governed-capability-discovery-probe-batch` and execute candidate-specific manifests through `npm run probe:governed`.
- Candidate ranking must still require visual diff evidence, source diff classification, claim boundaries, and exit decisions.
