# Proposal: add-deterministic-governed-probe-runner

## Problem

The first governed capability discovery probe batch reached a safe blocker before candidate ranking. The project can define candidate hypotheses and can produce a manual control visual diff, but it does not yet have a deterministic runner that can apply probe interventions, stabilize generated-project dependencies, capture browser evidence, record visual diff results, and classify source drift without writing accepted baselines.

Without this runner, the next attempt to evaluate Typography Stabilization, Layout Stack, or Responsive Constraints risks one of two unsafe paths:

1. hand-editing generated HTML/CSS and treating the result as capability evidence, or
2. modifying `packages/project-generator/**` directly before the discovery probe has justified which capability should be implemented.

Both paths weaken the governed discovery-probe workflow and can bypass the Visual Diff Hard Gate or capability-effect attribution.

## Why

The project needs candidate-ranking evidence before selecting the next output-affecting `project-generator` capability. Evidence must be produced through a repeatable, inspectable mechanism; otherwise visual results cannot be attributed to a specific candidate intervention and cannot safely guide implementation selection.

## What Changes

- Add a deterministic governed probe runner contract for output-affecting discovery probes.
- Require explicit probe manifests that declare candidate, problem-space category, experiment, intervention mode, artifact boundary, dependency strategy, and forbidden writes before execution.
- Require dependency preflight to fail closed with exact user commands instead of silently installing or copying dependencies as proof.
- Define an intervention seam that supports only governed probe modes such as `noop-control` and explicitly classified generated-source transform or temporary isolated generator patch modes.
- Require per-probe source diff classification and Visual Diff Hard Gate evidence before candidate ranking.
- Keep probe outputs isolated from accepted evidence, accepted generated source, baseline manifests, and promoted specs.

## Change Classification

- Risk level: medium
- Change type: workflow tooling | evidence | generator capability governance
- Minimum loop applicability: Characterize the current probe blocker; Select a minimal deterministic runner seam; Contract probe manifest, dependency preflight, intervention, and evidence schemas; Compile the runner without changing default generator behavior; Prove with a noop/control probe and no accepted-baseline writes.

## Affected Foundations

- Layered problem space plus `unclassified`: required; each probe manifest must classify the candidate and any unresolved source drift.
- Authoritative Design IR contract: required; probe manifests must record required Design IR facts and must not infer hidden design intent.
- Deterministic generator compilation seam: required; probe intervention must be deterministic and isolated from default generator behavior.
- Visual evidence and regression acceptance: required; output-affecting probes cannot be ranked without browser screenshot and visual diff evidence.

## Decision Context

- Applies to generator capability governance: yes
- Source decision changes:
  - `openspec/changes/run-first-governed-capability-discovery-probe-batch/`
  - `openspec/changes/archive/2026-09-04-create-governed-capability-discovery-probe-workflow/`
  - `openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/`
- Decision status: enabling-runner-required
- Candidate capabilities affected: Typography Stabilization, Layout Stack, Responsive Constraints
- Problem-space categories: Typography and text layout; Layout primitives and component composition; Responsive behavior and geometry/constraints
- Open `unclassified` findings: whether generated-source ablation is acceptable as probe evidence remains unresolved until this runner defines a manifest-backed intervention contract.
- Allowed implementation claim: this change may implement a governed probe runner and prove it with a noop/control probe.
- Forbidden implementation claim: this change does not select, implement, promote, or stabilize Typography, Layout Stack, Responsive Constraints, or any output capability; it does not replace baselines or claim stable mismatch reduction.
- Promotion evidence required: not applicable; promotion remains a later separate decision.

## Goals

- Provide a deterministic probe runner entrypoint that can execute probe manifests into isolated artifact roots.
- Add dependency preflight so missing generated-project dependencies produce an explicit user-action gate instead of partial or ambiguous evidence.
- Add an intervention seam that supports at least `noop-control` for proving the runner and leaves candidate-specific transforms behind manifest-defined modes.
- Record generated project artifacts, browser render evidence, screenshot, visual diff report, source diff classification, command, timestamp, viewport, threshold, and result.
- Prevent writes to accepted evidence, accepted screenshots, accepted generated source, baseline manifests, and promoted specs.
- Produce evidence sufficient to resume the first governed probe batch without hand-editing generated output.

## Non-Goals

- Do not implement Typography Stabilization, Layout Stack, Responsive Constraints, or any other generator capability.
- Do not promote a capability or replace accepted baselines.
- Do not make probe behavior the default generator behavior.
- Do not vendor generated-project dependencies into the repository.
- Do not claim visual mismatch improvement from runner validation.

## Proposed Change

Implement a small governed probe runner that reads a probe manifest, performs dependency preflight, executes an isolated generation/render/diff pipeline, records source diff classification, and writes probe reports under ignored artifact paths. The first required executable slice is a `noop-control` probe that proves the runner can reproduce control evidence without applying a candidate intervention.

Candidate-specific intervention modes may be declared by the runner contract, but their implementation can be staged; if not implemented, the runner must fail closed with a structured unsupported-mode result instead of falling back to manual edits.

## Success Criteria

- `openspec validate add-deterministic-governed-probe-runner --strict` passes.
- The runner has a manifest contract and rejects unsafe artifact roots or accepted-baseline write paths.
- The runner performs dependency preflight and reports exact user commands when dependencies cannot be resolved locally.
- A noop/control probe can generate or reuse source, create a generated project under an isolated artifact root, render in a browser, and write a visual diff report when dependencies are available.
- A probe report records source diff classification and explicitly separates allowed claims from forbidden claims.
- The first governed probe batch can consume the runner as the sanctioned execution path for candidate probes.

## Open Questions

- Should dependency setup be user-run only, or should the runner support an explicit `--allow-install` flag guarded by user approval?
- Should candidate intervention initially use generated-source transforms, temporary isolated generator patch modules, or both?
- Should probe screenshots remain ignored artifacts only, or should summarized JSON evidence be committed as GSD evidence?
