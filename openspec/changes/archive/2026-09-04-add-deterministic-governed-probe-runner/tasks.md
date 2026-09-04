# Tasks: add-deterministic-governed-probe-runner

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; OpenSpec owns runner requirements, GSD owns execution evidence, architecture docs own durable direction, and Agent Fabric owns workflow validation only.
- [x] This change does not redefine discovery probes; it adds the deterministic execution seam required by `governed-capability-discovery-probe-workflow`.
- [x] Forbidden behavior has tests or explicit N/A reasons: accepted baseline writes, default generator promotion, ad hoc generated-source proof, and candidate-selection claims must be blocked.
- [x] Affected templates, policies, docs, and current project replay are checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified: required for any output-affecting probe evidence, not required for pure manifest/preflight unit tests.
- [x] Issue analysis governance is applied to dependency readiness, intervention seam safety, evidence sufficiency, and gate bypass risk.

## Issue Analysis Governance

- [x] Classify runner blockers as Evidence Sufficiency, Gate Bypass Risk, Capability Effect Attribution, Dependency Determinism, or `Unclassified`.
- [x] Map each non-trivial issue to affected gates: Visual Diff Hard Gate, source diff classification, candidate ranking, archive, and future implementation selection.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims in runner reports.
- [x] Route durable updates to OpenSpec, GSD, Agent Fabric, architecture docs, or a later implementation change.

## Decision Governance

- [x] Confirm this change enables probe execution but does not select or implement Typography, Layout Stack, Responsive Constraints, or another generator capability.
- [x] Confirm runner validation is not visual mismatch improvement evidence for any candidate.
- [x] Confirm candidate ranking, implementation success, baseline replacement, and capability promotion remain separate decisions.
- [x] Confirm high-impact `unclassified`, unsupported intervention modes, dependency-unstable drift, or missing visual diff evidence blocks candidate ranking.
- [x] Confirm no prior decision is hard-coded as a universal prerequisite beyond this change's declared dependency on the active probe-batch blocker.

## Characterize

- [x] Inventory the current probe-batch blocker and record why the existing workflow cannot rank candidates safely.
- [x] Identify impacted project boundaries and required reads before editing implementation files.
- [x] Record accepted write roots and forbidden write roots for probe execution.
- [x] Record dependency readiness assumptions and user-only command boundaries.
- [x] Record `unclassified` items or explain why none apply.

## Select

- [x] Confirm the smallest safe implementation slice is a manifest-backed `noop-control` runner plus fail-closed unsupported intervention handling.
- [x] Record alternatives rejected: direct candidate implementation, manual generated-source edits, baseline replacement, and implicit dependency installs.
- [x] Confirm stop, split, or re-scope conditions for dependency install, browser rendering, visual diff, and source diff classification.

## Contract

- [x] Define the probe manifest contract.
- [x] Define the probe report and source diff classification contract.
- [x] Define dependency preflight statuses and exact user-action output.
- [x] Define intervention modes and fail-closed behavior.
- [x] Update OpenSpec specs and verify `openspec validate add-deterministic-governed-probe-runner --strict` passes.

## Implementation

- [x] Add focused runner modules; if modifying `packages/**` TypeScript, split by responsibility and do not grow `index.ts` by default.
- [x] Add a project-local runner entrypoint or package script for manifest execution.
- [x] Implement manifest parsing, validation, and forbidden path checks.
- [x] Implement dependency preflight with `dependency-action-required` output and exact user commands.
- [x] Implement `noop-control` execution without changing default generator behavior.
- [x] Implement unsupported intervention mode rejection without editing generated output.
- [x] Implement probe report writing under isolated artifact paths.
- [x] Keep accepted evidence, accepted generated source, baseline manifests, and promoted specs unchanged.

## Verification

- [x] Run targeted unit tests for manifest validation, path isolation, dependency preflight, unsupported modes, and report claims.
- [x] Run a noop/control probe when dependencies are available; otherwise record `dependency-action-required` with exact user commands and do not claim probe completion.
- [x] For any output-affecting probe execution, record generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- [x] Run `openspec validate add-deterministic-governed-probe-runner --strict`.
- [x] Run `openspec status --change add-deterministic-governed-probe-runner`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Run `git status --short -- packages examples` and verify no accepted evidence or default generator behavior changed outside the implementation scope.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `openspec/specs/governed-capability-discovery-probe-workflow/spec.md`, and `agent-workflow/` runtime instructions agree on the runner boundary.
- [x] Confirm `AGENTS.md`, `GEMINI.md`, and `.claude/**` generated runtime files match `agent-workflow/agents.json` if registry changes occur.
- [x] Confirm specs, docs, GSD phase artifacts, evidence policy, generated runtime instructions, and accepted baselines are synchronized or record accepted drift.
- [x] Confirm effect drift is explicit: runner validation does not imply capability improvement, while candidate probes still require visual/source evidence.
- [x] Confirm the active probe batch has a clear path to consume the runner after this change.
