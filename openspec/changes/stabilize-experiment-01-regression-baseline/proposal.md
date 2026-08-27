## Why

Experiment 01 has reached a token-backed `stop-and-archive` state after many visual fidelity iterations, but that success is not yet protected as a repeatable regression benchmark. Without a baseline gate, future source, IR, generator, environment, verification, or runner changes can silently break the accepted result before Experiment 02 tests generalization.

## What Changes

- Add Experiment 01 regression baseline requirements that codify accepted source, coverage, runtime, visual, and daily-runner gates.
- Add visual refinement loop requirements for a project-local regression baseline evaluator and baseline update protocol.
- Define artifact policy expectations so accepted token-backed evidence is distinguishable from local fallback/debug evidence.
- Define an Experiment 02 readiness handoff that triggers after Experiment 01 baseline verification passes.
- Do not write business code as part of this proposal; implementation happens only through later apply slices.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `experiment-01-cruip-simple-light`: Adds Experiment 01 golden regression benchmark behavior and accepted baseline gates.
- `visual-refinement-loop-contract`: Adds reusable regression baseline evaluation, artifact safety, and explicit baseline update workflow behavior built on existing visual refinement evidence.

## Impact

- Likely implementation boundary: `packages/delivery-runner` for baseline manifest, evaluator, reporting, and local script integration.
- Supporting docs may be updated under `docs/` for artifact policy and operator workflow.
- Existing Experiment 01 artifacts may be read as golden evidence; future implementation must not hand-edit generated business code to pass the baseline.
- No hosted service, dashboard, Experiment 02 implementation, or credential storage changes are included.
