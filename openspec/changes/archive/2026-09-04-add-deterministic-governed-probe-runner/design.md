# Design: add-deterministic-governed-probe-runner

## Overview

Add a deterministic governed probe runner that converts a probe manifest into isolated evidence. The runner exists to unblock discovery probes without weakening gates: it must make candidate interventions explicit, preserve artifact isolation, and produce visual/source evidence before any candidate can influence implementation selection.

## Principles

- **No hidden installs:** dependency readiness is a preflight gate. The runner must not silently fetch dependencies or treat partial installs as evidence.
- **No accepted writes:** all probe output goes under the declared candidate/probe artifact root.
- **No default generator mutation:** probe behavior is not default `project-generator` behavior unless a later capability implementation promotes it.
- **No hand-edited proof:** generated-source transforms are allowed only when declared as probe intervention modes and recorded as source drift.
- **No capability claims:** runner success proves runner execution, not Typography/Layout/Responsive implementation.

## Runner Contract

### CLI Shape

Initial entrypoint:

```bash
node --experimental-strip-types ./run-governed-probe.mjs --manifest <probe-manifest.json>
```

The exact script name can change during implementation if recorded in docs and tests, but it must be project-local and callable without provider credentials for `reuse-source` probes.

### Probe Manifest

The manifest should include:

- `schemaVersion`
- `probeId`
- `changeId`
- `phaseId`
- `experimentId`
- `candidateCapability`
- `problemSpaceCategory`
- `hypothesis`
- `mode`: initially `noop-control`; future values may include governed transforms
- `sourceMode`: initially `reuse-source`
- `runId`
- `artifactRoot`
- `generatedProjectRoot`
- `baselineScreenshotPath`
- `viewport`
- `maxMismatchRatio`
- `forbiddenWriteRoots`
- `requiredDesignIrFacts`
- `allowedClaims`
- `forbiddenClaims`

### Probe Output

The runner writes:

- `probe-report.json`
- `source-diff-classification.json`
- `visual-diff.json`
- browser screenshot and diff image when the visual gate runs
- command log or command summary with timestamp, viewport, threshold, and result

## Dependency Preflight

The runner must check generated-project dependency availability before declaring a probe executable. The minimal preflight is:

- detect `package.json`
- detect lockfile and `node_modules` availability when running without install
- detect required runtime packages such as `next`, `react`, `react-dom`, and `playwright`
- if unavailable, return `dependency-action-required` with exact commands for the user to run

The runner may later support an explicit install mode, but any network/install behavior must be opt-in and recorded in the report.

## Intervention Seam

The first implementation slice should support `noop-control` only. This is enough to prove the runner can produce evidence without candidate changes.

Candidate intervention modes must be fail-closed until implemented. A future mode must state whether it is:

- expected capability drift
- metadata/path drift
- dependency lock drift
- semantic unrelated drift
- `unclassified`

This prevents ad hoc generated-source edits from masquerading as governed evidence.

## Verification Strategy

- Unit tests validate manifest parsing, forbidden write roots, dependency preflight, unsupported intervention modes, and report shape.
- A local noop/control run validates the runner against existing accepted Experiment 01 or 02 source when dependencies are available.
- Visual Diff Hard Gate applies to any output-affecting probe result used for candidate ranking.
- If dependencies are unavailable, the runner must report `dependency-action-required`; this is a valid blocker but not a completed probe.

## Architecture Drift Control

- `docs/architecture/project-generator-system-roadmap.md` should point from governed probe batch blockage to the runner as the next enabling step if this becomes durable direction.
- `docs/architecture/project-generator.md` should mention that governed probes execute through a manifest-backed runner rather than manual generated-source edits.
- `openspec/specs/governed-capability-discovery-probe-workflow/spec.md` should gain the runner contract after archive.

## Risks

- **Risk:** runner becomes a backdoor for manual generated-output edits.
  - **Mitigation:** require manifest mode, source diff classification, and forbidden claims.
- **Risk:** dependency copying is treated as proof.
  - **Mitigation:** record dependency state separately and require explicit preflight outcome.
- **Risk:** runner validation is mistaken for capability selection.
  - **Mitigation:** first slice is `noop-control`; candidate selection remains blocked until candidate-specific probe evidence exists.
