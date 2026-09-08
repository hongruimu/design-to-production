# Proposal: add-experiment-03-synkra-design-system-multipage

## Problem

Experiment 01 validated basic Figma-to-Web conversion and Experiment 02 validated component/responsive pressure, but the project still lacks a governed third experiment for Design System and multi-page production generation. Without Experiment 03, generator and workflow improvements remain biased toward single landing pages and cannot prove whether the pipeline can preserve tokens, reusable components, routing, and page-to-page consistency.

The user wants Experiment 03 to use Synkra as the next challenge. Required Figma details are not yet provided, so this change must establish placeholders and a safe onboarding workflow that the user can fill later.

## Change Classification

- Risk level: medium
- Change type: experiment onboarding + workflow + verification contract
- Minimum loop applicability: Characterize Experiment 03 target assumptions and missing provider fields; Select minimal onboarding scope; Contract experiment definition, workflow entrypoint, evidence gates, and placeholder fields; Compile by adding experiment scaffolding and scripts only after planning; Prove with OpenSpec validation, Agent Fabric checks, and non-provider placeholder/preflight evidence until the user supplies token-backed source details.

## Affected Foundations

- Layered problem space plus `unclassified`: Experiment 03 must preserve unresolved design-system/multi-page failures as `unclassified` until evidence assigns them to tokens, components, routing, assets, responsive behavior, or generator capabilities.
- Authoritative Design IR contract: Experiment 03 must stress Design IR fields for design tokens, components, page structure, navigation, shared assets, and multi-page relationships.
- Deterministic generator compilation seam: generated projects must be regenerated from Design IR and delivery constraints, not hand-edited page code.
- Visual evidence and regression acceptance: each accepted Experiment 03 page requires browser render evidence, screenshots, visual diff or documented placeholder status, and explicit blockers.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: Experiment 01/02 completion and project roadmap transition to Experiment 03
- Decision status: selected
- Candidate capability: Experiment 03 Synkra Design System + multi-page workflow onboarding
- Problem-space category: Design System, component reuse, multi-page routing, tokens, responsive/layout, assets, typography, and visual fidelity
- Open `unclassified` findings: all Synkra-specific Figma/page/component unknowns remain TODO until user supplies URL/fileKey/nodeId/page list
- Evidence consumed: Experiment 01/02 architecture and evidence lessons, `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/project-generator-system-roadmap.md`, and prior workflow governance
- Allowed implementation claim: Experiment 03 onboarding scaffolding and verification contract exist with explicit TODO provider fields
- Forbidden implementation claim: Experiment 03 generated output quality, accepted baseline, stable mismatch reduction, Design System completeness, or generator promotion
- Promotion evidence required: separate future generator capability/promotion work after Experiment 03 produces evidence; not part of onboarding

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: this change prepares a new experiment and workflow contract; it does not modify `packages/project-generator/**`, evaluate promotion, update accepted baselines, or run discovery probes.
- Why other modes are excluded: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe` are generator-capability modes; this is experiment onboarding.
- Allowed actions: add Experiment 03 OpenSpec contract, `examples/experiment-03-synkra/**` placeholders, workflow script/npm entrypoint placeholders, docs/README, and validation checks.
- Forbidden actions: modify generator behavior, claim visual fidelity, update accepted baselines, promote capabilities, or fetch token-backed Figma assets without user-run commands.
- Required evidence gates: OpenSpec validation, Agent Fabric doctor/generate check, placeholder preflight behavior, and TODO provider-field visibility.
- Allowed claims: Experiment 03 prework/onboarding contract is initialized.
- Forbidden claims: Experiment 03 generated site works, visual mismatch is low, Design System extraction is complete, multi-page routing is correct, or any generator capability improved.
- Output-affecting: no for this initialization; future execution may become output-affecting when actual generated artifacts are produced.
- Visual Diff Hard Gate: not-applicable for placeholder onboarding; required for future generated Experiment 03 page acceptance.
- Stop/split conditions: user supplies real Synkra source fields and asks to run provider workflow; workflow requires package business-code changes; multi-page generator support requires project-generator implementation.

## Goals

- Define Experiment 03 as the Synkra Design System + multi-page challenge.
- Create a clear placeholder contract for Figma URL, fileKey, nodeId, page nodes, viewports, expected pages, and acceptance thresholds.
- Define source ingest, Design IR, project generation, environment, visual verification, multi-page, and design-system gates.
- Prepare the project to accept user-provided Synkra details without guessing or needing Figma MCP.

## Non-Goals

- Do not fetch Synkra from Figma in this change.
- Do not require the user to provide token or URL during initialization.
- Do not implement new generator capabilities.
- Do not create accepted Experiment 03 baseline evidence until source artifacts and visual evidence exist.
- Do not claim visual match, Design System correctness, or multi-page generation success.

## Proposed Change

Add an Experiment 03 onboarding requirement and prework plan for Synkra. The planning artifacts will define placeholder experiment metadata, expected workflow surfaces, evidence requirements, missing user inputs, and future execution gates. Package code and generated output should remain unchanged until a later `Advance` execution explicitly implements scaffolding or until the user provides provider details.

## Capabilities

### New Capabilities

- `experiment-03-synkra-design-system-multipage`: defines Experiment 03 onboarding, evidence, and acceptance contract.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- Why this is the smallest safe change: it starts Experiment 03 without inventing Synkra provider facts or over-building generator changes.
- Why broader work is deferred: source ingest, Design IR generation, multi-page generation, visual diff, and generator capability improvements require actual Figma fields and/or later output-affecting changes.
- What would make this change stop, split, or be re-scoped: missing source fields can stay TODO, but any need to modify generator logic or claim visual fidelity must split into later implementation changes.

## Affected Projects

- Project: `delivery-runner` / experiment workflow scaffolding, plus `examples/experiment-03-synkra/**` when implemented.
- Reason: Experiment 03 needs a runnable workflow entrypoint and traceable evidence structure.
- Boundary impact: prework may add scripts and example metadata; no `packages/project-generator/**` changes are planned.

## Success Criteria

- OpenSpec proposal, design, tasks, and delta spec are complete and valid.
- GSD handoff is initialized and ROADMAP records the phase.
- Experiment 03 required user-provided fields are explicit TODO placeholders, not guessed facts.
- Future token/user commands are documented as commands for the user to run when needed.
- Initialization checks pass: `openspec validate add-experiment-03-synkra-design-system-multipage --strict`, `openspec validate --all --strict`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check`.

## Issue Analysis Governance

- Required: yes
- Reason: this change resets project direction from Font Metrics baseline-sync long tail to Experiment 03; it affects workflow routing, evidence sufficiency, visual gates, and future generator capability claims.
- Problem Type: Workflow Routing Gate + Evidence Gap + Requirement Gap
- Affected Gate: Requirement Initialization, Source Completeness Gate, Design IR Gate, Multi-page Generation Gate, Visual Diff Hard Gate, Archive/Handoff Gate
- Allowed Claims: Experiment 03 prework is initialized with placeholders and gates
- Forbidden Claims: Synkra source is verified, Experiment 03 output is generated, visual mismatch is low, accepted baseline exists, or generator capabilities improved

## Visual Diff Hard Gate

- Required: no
- Reason: initialization/prework does not generate or change Experiment 03 page output.
- Required evidence when `yes`: future Experiment 03 execution must record generated project artifacts, browser render evidence, target and generated screenshots for each accepted page/viewport, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: future generated Experiment 03 page acceptance cannot be completed with skipped, pending, blocked, unavailable, deferred, stale, or follow-up visual diff evidence.

## Drift Expectations

- Architecture docs expected to change: no durable architecture update required unless execution reveals Experiment 03-specific architecture gaps.
- OpenSpec specs expected to change: yes, new `experiment-03-synkra-design-system-multipage` spec.
- Agent required reads expected to change: no for initialization.
- Evidence or baseline expected to change: none during initialization; future execution may add placeholder example files and later evidence only when source details are provided.

## Open Questions

- TODO: Synkra Figma URL.
- TODO: Synkra Figma fileKey.
- TODO: Synkra root nodeId or page/frame node ids.
- TODO: Expected page list and route names.
- TODO: Primary desktop/mobile/tablet viewports.
- TODO: Visual mismatch threshold per page/viewport.
- TODO: Whether source ingest should start with provider refresh or user-supplied cached artifacts.
