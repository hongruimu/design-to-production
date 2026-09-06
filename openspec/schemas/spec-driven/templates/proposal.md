# Proposal: <change-id>

## Problem

Describe the user or system problem. Avoid implementation details until the behavior change is clear.

## Change Classification

- Risk level: low | medium | high
- Change type: documentation | contract | implementation | verification | workflow | mixed
- Minimum loop applicability: describe how the five-step loop applies, or write `N/A` with a reason for any step that does not apply.

## Affected Foundations

- Layered problem space plus `unclassified`:
- Authoritative Design IR contract:
- Deterministic generator compilation seam:
- Visual evidence and regression acceptance:

## Decision Context

Required when this change modifies `packages/project-generator/**` or claims generator capability, visual-fidelity, or mismatch improvement. For unrelated changes, set `Applies to generator capability governance` to `no` and record the reason.

- Applies to generator capability governance: yes | no
- Source decision change:
- Decision status: selected | provisional | no-selection | not-applicable
- Candidate capability:
- Problem-space category:
- Open `unclassified` findings:
- Evidence consumed:
- Allowed implementation claim:
- Forbidden implementation claim:
- Promotion evidence required:

## Generator Capability Work Mode

Required when this change modifies `packages/project-generator/**`, claims generator capability work, evaluates generator capability readiness, updates accepted generator baselines, or runs generator capability discovery probes. For unrelated changes, set `Mode` to `not-applicable` with a reason.

- Mode: implementation-iteration | promotion-readiness | baseline-sync | discovery-probe | not-applicable
- Why this mode:
- Why other modes are excluded:
- Allowed actions:
- Forbidden actions:
- Required evidence gates:
- Allowed claims:
- Forbidden claims:
- Output-affecting: yes | no
- Visual Diff Hard Gate: required | not-applicable
- Stop/split conditions:

## Goals

- <goal>

## Non-Goals

- <non-goal>

## Proposed Change

Summarize the behavior, contract, or workflow change.

## Capabilities

### New Capabilities
<!-- Capabilities being introduced. Use kebab-case for path segments you introduce.
     Each creates specs/<capability-path>/spec.md. Leave empty if none. -->
- `<capability-path>`: <brief description of what this capability covers>

### Modified Capabilities
<!-- Existing capabilities whose REQUIREMENTS are changing. Use the exact existing
     path under openspec/specs/. Leave empty if none. If there are no new or
     modified capabilities, set skip_specs: true in .openspec.yaml instead of
     inventing a spec delta. -->
- `<existing-capability-path>`: <what requirement is changing>

## Minimum Slice Rationale

- Why this is the smallest safe change:
- Why broader work is deferred:
- What would make this change stop, split, or be re-scoped:

## Affected Projects

- Project:
- Reason:
- Boundary impact:

## Success Criteria

- <criterion>

## Issue Analysis Governance

- Required: yes | no
- Reason: required when this change is created because of, or discovers, a non-trivial issue affecting claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency.
- Problem Type:
- Affected Gate:
- Allowed Claims:
- Forbidden Claims:

## Visual Diff Hard Gate

- Required: yes | no
- Reason: required for output-affecting `packages/project-generator/**` changes or any generator capability, visual-fidelity, or mismatch-improvement claim; `no` is allowed only when generated page output cannot change.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change:
- OpenSpec specs expected to change:
- Agent required reads expected to change:
- Evidence or baseline expected to change:

## Open Questions

- <question>
