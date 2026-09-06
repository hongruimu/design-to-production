# Proposal: add-generator-capability-work-mode-governance

## Problem

Recent `project-generator` capability work repeatedly needed the user to restate the same constraints: implementation evidence is not promotion evidence, probe output is not accepted baseline replacement, visual safety is not stable mismatch reduction, and baseline-sync work must not be mixed with generator behavior changes.

The workflow already has strong gates, but the gate language is attached to individual changes and ad hoc reminders. That makes new requirements verbose to initialize and creates avoidable ambiguity about what an `Advance` is allowed to do for a generator capability change.

The project needs a durable work-mode governance layer so every `project-generator` capability change declares its mode up front and inherits the correct allowed actions, forbidden claims, evidence gates, and template fields.

## Change Classification

- Risk level: medium
- Change type: workflow
- Minimum loop applicability: Characterize defines the mode taxonomy and current ambiguity; Select limits the change to workflow governance rather than business-code changes; Contract defines mode-specific allowed actions, forbidden claims, evidence gates, and template fields; Compile updates workflow/spec/template/documentation surfaces only; Prove validates OpenSpec, Agent Fabric, runtime generation drift, and confirms `packages/**` is untouched.

## Affected Foundations

- Layered problem space plus `unclassified`: generator capability work must still classify mismatches and preserve `unclassified`; the selected work mode determines which claims are allowed while classification remains incomplete.
- Authoritative Design IR contract: not directly changed; implementation-iteration work may require Design IR contract updates in future changes, but this governance change does not redefine Design IR.
- Deterministic generator compilation seam: strengthened by requiring output-affecting implementation work to be labeled separately from probes, promotion readiness, and baseline sync.
- Visual evidence and regression acceptance: strengthened by making Visual Diff Hard Gate, delta evidence, holdout evidence, and baseline-sync evidence mode-specific rather than implied by generic task completion.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-06-evaluate-generator-capabilities-promotion-readiness/`
- Decision status: selected
- Candidate capability: Generator Capability Work Mode Governance
- Problem-space category: workflow governance over generator capability lifecycle; not one of the thirteen output problem-space categories.
- Open `unclassified` findings: none for this governance change; future capability work must continue to record high-impact `unclassified` mismatch findings as blockers for promotion or selection when applicable.
- Evidence consumed: archived Font Metrics, Responsive Constraints, Layout Stack implementation/readiness outcomes; repeated need to distinguish implementation completion, probe evidence, visual safety, promotion readiness, baseline sync, and stable mismatch reduction.
- Allowed implementation claim: this change may claim that project-local workflow artifacts require generator capability work to declare and follow a work mode.
- Forbidden implementation claim: this change may not claim any generator output improved, any capability is promoted, any accepted baseline is replaced, or stable visual mismatch reduction is proven.
- Promotion evidence required: not applicable; this is workflow governance, not a generator capability promotion.

## Goals

- Define four default `project-generator` capability work modes: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe`.
- Make each mode carry explicit allowed actions, forbidden claims, evidence gates, and required template fields.
- Make Requirement Initialization and Advance workflows route generator capability changes through the declared mode instead of relying on repeated user caveats.
- Preserve the distinction between implementation completion, promotion, accepted baseline replacement, and stable mismatch reduction.
- Keep the change limited to workflow governance, docs, specs, templates, generated runtime instructions, and planning artifacts.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not implement, promote, kill, or baseline-sync any specific generator capability.
- Do not weaken Visual Diff Hard Gate requirements for output-affecting generator changes.
- Do not make probes a bypass around implementation, promotion, or baseline gates.
- Do not make Agent Fabric judge visual or business correctness; it may only enforce deterministic structure and routing.
- Do not replace OpenSpec ownership of durable requirements or GSD ownership of execution evidence.

## Proposed Change

Add a project-local generator capability work-mode governance contract.

Every new or advanced `project-generator` capability change must declare exactly one work mode before execution:

- `implementation-iteration`: implements or changes bounded generator output behavior behind a seam and fallback.
- `promotion-readiness`: evaluates archived evidence to decide promote/defer/kill/holdout/baseline-sync readiness without changing business code.
- `baseline-sync`: updates accepted baselines only after explicit readiness and deterministic drift classification.
- `discovery-probe`: runs isolated candidate interventions for ranking evidence without changing default generator behavior, promoting a capability, or replacing baselines.

The workflow templates and runtime instructions should require the selected mode to be recorded with allowed actions, forbidden claims, evidence gates, artifacts to update, and stop/split conditions. Future generator capability requirements should reference the mode instead of repeating long caveats in every prompt.

## Capabilities

### New Capabilities

- `generator-capability-work-mode-governance`: governs mode selection, claim boundaries, evidence gates, and template fields for project-generator capability work.

### Modified Capabilities

- `generator-capability-selection`: future implementation should align selection, readiness, and probe decisions with the declared work mode without changing the existing selection scoring model in this change.

## Minimum Slice Rationale

- Why this is the smallest safe change: it codifies the recurring constraints as workflow governance before starting another output-affecting generator capability change.
- Why broader work is deferred: actual generator behavior, baseline updates, promotion decisions, and new probes belong to separate mode-specific changes.
- What would make this change stop, split, or be re-scoped: if the implementation requires editing `packages/**`, changing accepted evidence, or asserting a generator output effect, it must split into a separate change.

## Affected Projects

- Project: agent workflow governance
- Reason: update project-local workflow contracts, templates, generated runtime instructions, and planning handoff behavior.
- Boundary impact: no `packages/**` implementation boundary is selected for code changes.

- Project: project-generator architecture documentation
- Reason: document how capability lifecycle work is categorized and claimed.
- Boundary impact: docs/specs only; generator code remains unchanged.

## Success Criteria

- OpenSpec contains a durable work-mode governance spec with four modes and mode-specific gates.
- Future generator capability proposals/tasks/templates have explicit fields for selected mode, allowed actions, forbidden claims, required evidence, and stop/split conditions.
- Agent runtime instructions generated from `agent-workflow/agents.json` or policy sources mention the work-mode requirement for generator capability changes.
- `agent-fabric doctor --target .` and `agent-fabric generate --target . --runtime all --check` pass after implementation.
- `openspec validate --all --strict` passes after implementation.
- No `packages/**`, generated page output, accepted baselines, screenshots, provider source artifacts, or experiment evidence are modified.

## Issue Analysis Governance

- Required: yes
- Reason: this change is created to fix a non-trivial workflow-routing and claim-boundary gap that affects generator capability claims, evidence gates, promotion, and baseline decisions.
- Problem Type: workflow gap, acceptance gap, evidence-governance gap, claim-boundary gap
- Affected Gate: Requirement Initialization, Advance routing, Visual Diff Hard Gate, capability completion, promotion readiness, baseline sync, archive readiness
- Allowed Claims: the workflow can require mode classification and mode-specific gates for future generator capability work.
- Forbidden Claims: this workflow change proves generator fidelity improvement, stable mismatch reduction, promotion, baseline replacement, or correctness of future capability decisions.

## Visual Diff Hard Gate

- Required: no
- Reason: this change must not affect generated page output and must not modify `packages/project-generator/**` or claim visual-fidelity/mismatch improvement.
- Required evidence when `yes`: not applicable.
- Blocking rule: if implementation later changes generated output or claims visual improvement, this `no` becomes invalid and the work must split or collect full Visual Diff Hard Gate evidence.

## Drift Expectations

- Architecture docs expected to change: yes, likely `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, and/or a workflow governance doc.
- OpenSpec specs expected to change: yes, add `generator-capability-work-mode-governance` and possibly link from generator capability selection docs.
- Agent required reads expected to change: yes, project-generator agent/runtime instructions should read the governance reference if implemented as a doc.
- Evidence or baseline expected to change: no; evidence artifacts and accepted baselines must remain unchanged.

## Open Questions

- Should the four-mode contract be enforced only by templates/instructions first, or should Agent Fabric add a deterministic check that generator capability changes declare one of the four modes?
- Should the mode declaration live in `proposal.md#Decision Context`, a new dedicated `Work Mode Governance` section, or both for compatibility with existing templates?
