---
phase: add-deterministic-governed-probe-runner
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/add-deterministic-governed-probe-runner
handoff: .planning/phases/add-deterministic-governed-probe-runner/OPEN_SPEC_HANDOFF.md
risk_class: workflow tooling with output-evidence runner seam
review_status: reviewed
depends_on: []
files_modified:
  - packages/delivery-runner/src/governed-probe-runner.ts
  - packages/delivery-runner/src/governed-probe-manifest.ts
  - packages/delivery-runner/src/governed-probe-preflight.ts
  - packages/delivery-runner/src/governed-probe-report.ts
  - packages/delivery-runner/test/governed-probe-runner.test.ts
  - run-governed-probe.mjs
  - package.json
  - .planning/phases/add-deterministic-governed-probe-runner/VERIFICATION.md
  - .planning/phases/add-deterministic-governed-probe-runner/SUMMARY.md
  - openspec/changes/add-deterministic-governed-probe-runner/tasks.md
autonomous: true
requirements:
  - governed-probe-runner
  - governed-capability-discovery-probe-workflow
user_setup:
  - If generated-project dependencies are missing, run the exact dependency command emitted by the runner before expecting browser visual evidence.
must_haves:
  truths:
    - The runner enables governed discovery probe execution; it does not select, implement, promote, or stabilize any generator capability.
    - Probe outputs must remain isolated from accepted evidence, accepted generated source, baseline manifests, and promoted specs.
    - Dependency readiness must fail closed with exact user commands when install is not explicitly available.
    - Noop/control visual evidence proves runner mechanics only; it cannot claim candidate mismatch improvement.
  artifacts:
    - openspec/changes/add-deterministic-governed-probe-runner/proposal.md
    - openspec/changes/add-deterministic-governed-probe-runner/design.md
    - openspec/changes/add-deterministic-governed-probe-runner/tasks.md
    - openspec/changes/add-deterministic-governed-probe-runner/specs/governed-probe-runner/spec.md
    - openspec/changes/add-deterministic-governed-probe-runner/specs/governed-capability-discovery-probe-workflow/spec.md
    - .planning/phases/add-deterministic-governed-probe-runner/OPEN_SPEC_HANDOFF.md
  key_links:
    - This runner resolves the blocker recorded in .planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-report.md.
    - The first probe batch must consume this runner before selecting a candidate.
---

# PLAN: add-deterministic-governed-probe-runner

## Objective

Implement the smallest deterministic governed probe runner needed to unblock candidate discovery probes without selecting or implementing a generator capability.

## Boundary

- **OpenSpec change:** `openspec/changes/add-deterministic-governed-probe-runner`
- **GSD phase:** `add-deterministic-governed-probe-runner`
- **Implementation target:** `delivery-runner` tooling plus root-level runner entrypoint if needed.
- **Expected write scope:** `packages/delivery-runner/**`, delivery-runner tests, root `run-*.mjs` or package script when needed, GSD evidence files, and OpenSpec task checkboxes.
- **Do not edit:** `packages/project-generator/**` unless a separate explicit boundary decision is made; this change must not implement Typography, Layout Stack, Responsive Constraints, or default generator behavior.
- **Do not write:** accepted evidence, accepted screenshots, accepted generated source, baseline manifests, or promoted specs.

## Required Reads

- `openspec/changes/add-deterministic-governed-probe-runner/proposal.md`
- `openspec/changes/add-deterministic-governed-probe-runner/design.md`
- `openspec/changes/add-deterministic-governed-probe-runner/tasks.md`
- `openspec/changes/add-deterministic-governed-probe-runner/specs/governed-probe-runner/spec.md`
- `openspec/changes/add-deterministic-governed-probe-runner/specs/governed-capability-discovery-probe-workflow/spec.md`
- `.planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-report.md`
- `docs/architecture/project-generator.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `docs/architecture/verification-loop.md`
- `docs/architecture/delivery-pipeline.md`
- `packages/delivery-runner/src/experiment-candidate-workflow-isolation.ts`
- `packages/delivery-runner/src/experiment-candidate-result.ts`
- `packages/delivery-runner/src/experiment-candidate-evaluation.ts`
- `run-experiment-01-workflow.mjs`
- `run-experiment-02-workflow.mjs`


## OpenSpec Coverage

- **Goals:** implement a deterministic manifest-backed governed probe runner, dependency preflight, noop/control mode, fail-closed unsupported intervention handling, isolated reports, and evidence recording.
- **Non-Goals:** do not select, implement, promote, or stabilize Typography, Layout Stack, Responsive Constraints, or any other generator capability; do not replace accepted baselines; do not claim mismatch improvement.
- **Success Criteria:** runner manifest contract exists, unsafe paths are rejected, dependency-action-required is explicit, noop/control can run or fail closed with exact commands, and probe reports separate source diff, visual evidence, allowed claims, and forbidden claims.
- **Guardrails:** accepted evidence and promoted specs are protected; dependency installs are not silent; generated-source edits are not valid evidence unless manifest-backed; Visual Diff Hard Gate remains non-substitutable for output-affecting probe evidence.
- **Boundary:** implementation targets delivery-runner tooling and a thin root runner entrypoint; `packages/project-generator/**` default behavior stays unchanged unless a separate explicit boundary decision is made.
- **Requirements:** `governed-probe-runner` and `governed-capability-discovery-probe-workflow`.

## Execution Plan

### 1. Characterize Existing Runner Seams

- Inspect the experiment workflow scripts and delivery-runner candidate helpers.
- Identify exactly where dependency install, build, browser render, visual diff, and candidate result writing occur.
- Record whether the runner can reuse existing helpers without expanding `packages/delivery-runner/src/index.ts`.

### 2. Define Runner Modules

- Add focused TypeScript modules under `packages/delivery-runner/src/` for manifest validation, path isolation, dependency preflight, intervention mode dispatch, and report writing.
- Keep the root runner entrypoint thin; it should parse CLI args and delegate to modules.
- Preserve existing experiment workflow behavior unless the change explicitly introduces a reusable preflight helper.

### 3. Implement Fail-Closed Contracts

- Reject invalid manifests.
- Reject output roots that target accepted evidence, baseline manifests, or promoted specs.
- Return `dependency-action-required` with exact user commands when dependencies are unavailable and install is not allowed.
- Support `noop-control` only as the first executable intervention mode.
- Reject unsupported intervention modes without editing generated output.

### 4. Prove Noop/Control Path

- Add targeted tests for manifest validation, path isolation, dependency preflight, unsupported modes, claim boundaries, and report shape.
- Run a noop/control probe if dependencies are available.
- If dependencies are unavailable, record the exact user command and safe blocked state; do not claim completed probe execution.

### 5. Close Handoff Safely

- Update OpenSpec tasks only for verified work.
- Record `VERIFICATION.md` and `SUMMARY.md` with commands, artifacts, and blocked/passed gates.
- Run `openspec validate add-deterministic-governed-probe-runner --strict`.
- Run `openspec status --change add-deterministic-governed-probe-runner`.
- Run `agent-fabric doctor --target .`.
- Run `agent-fabric generate --target . --runtime all --check`.
- Run `git diff --check`.
- Run `git status --short -- packages examples` and verify no accepted evidence was changed.

## Visual Diff Hard Gate

- Required only if this change executes an output-affecting probe that is used as evidence.
- `noop-control` visual evidence can prove runner mechanics, but it cannot claim candidate selection or mismatch improvement.
- Candidate-specific probe evidence remains required before `run-first-governed-capability-discovery-probe-batch` can select Typography, Layout Stack, or Responsive Constraints.

## Stop Conditions

- Stop if the implementation boundary cannot be kept to `delivery-runner` tooling and root entrypoint without modifying `project-generator` default behavior.
- Stop if dependency install requires network access and no user-approved command is available.
- Stop if a probe path writes outside the isolated artifact root.
- Stop if any report suggests capability promotion, baseline replacement, or stable mismatch improvement.

## Completion Criteria

- Runner contract exists and is validated by tests.
- `noop-control` mode is supported or a dependency-action-required blocker is recorded with exact commands.
- Unsupported intervention modes fail closed.
- No accepted evidence, baseline, or default generator behavior is changed.
- Handoff ready and completion checks pass only when evidence supports the remaining OpenSpec tasks.
