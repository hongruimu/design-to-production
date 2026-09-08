# Proposal: experiment-03-design-ir-source-consumption

## Problem

Experiment 03 now has a confirmed Synkra source contract and provider-backed source artifacts, but the system still lacks an Experiment 03 Design IR source-consumption step. Without an explicit Design IR/evidence layer, later multi-page generation would conflate source preparation, design understanding, project generation, and visual mismatch attribution.

## Change Classification

- Risk level: medium
- Change type: workflow + implementation + verification
- Minimum loop applicability: Characterize the prepared source artifacts and current Design IR behavior; Select a Design IR/source-consumption-only slice; Contract Experiment 03 Design IR and Design System evidence reports; Compile the design-understanding/workflow seam; Prove with source artifact reuse, Design IR artifacts, evidence reports, and guardrails that no page generation or visual-diff claim is made.

## Affected Foundations

- Layered problem space plus `unclassified`: required; unresolved source/design-system/multi-page inferences must be recorded as `unclassified` instead of hidden.
- Authoritative Design IR contract: required; this change produces or validates Experiment 03 Design IR from prepared source artifacts.
- Deterministic generator compilation seam: unchanged; no `packages/project-generator/**` behavior is modified.
- Visual evidence and regression acceptance: unchanged for generated output; source/Design IR evidence is produced, but browser visual diff remains deferred.

## Decision Context

- Applies to generator capability governance: no
- Source decision change: Experiment 03 moves from provider source readiness to Design IR/source consumption readiness.
- Decision status: selected
- Candidate capability: not-applicable
- Problem-space category: design-understanding / Design IR source consumption
- Open `unclassified` findings: token/component/page-template inference completeness, responsive mapping confidence, and reusable component identity remain unclassified until Design IR evidence is generated.
- Evidence consumed: prepared Experiment 03 provider source report, Experiment 03 spec, Design IR architecture, design-understanding architecture, existing Design IR generation behavior.
- Allowed implementation claim: Experiment 03 Design IR/source-consumption evidence exists and is validated for prepared source artifacts.
- Forbidden implementation claim: no generated output quality, visual mismatch reduction, baseline replacement, generator capability improvement, or promotion claim.
- Promotion evidence required: not-applicable.

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: the change consumes source artifacts into Design IR/evidence and does not modify `packages/project-generator/**`, evaluate generator capability readiness, update accepted baselines, or run discovery probes.
- Why other modes are excluded: implementation-iteration would imply generator behavior; promotion-readiness and baseline-sync require generated output evidence; discovery-probe is for ranking future generator capabilities.
- Allowed actions: update design-understanding/source-consumption code, root Experiment 03 workflow, Design IR reports, Design System evidence reports, and GSD/OpenSpec evidence.
- Forbidden actions: generate pages, hand-edit generated business code, update accepted baselines, claim visual pass, change default generator behavior, or use existing Synkra implementation source.
- Required evidence gates: source report validation, Design IR artifact generation/validation, Design System evidence reports, OpenSpec/Fabric checks, no generator/baseline changes.
- Allowed claims: Experiment 03 Design IR/source consumption is ready when evidence exists.
- Forbidden claims: Experiment 03 generated output exists, visual diff passed, Design System extraction is complete beyond reported evidence, stable mismatch was reduced, or any generator capability is promoted.
- Output-affecting: no generated browser output
- Visual Diff Hard Gate: not-applicable
- Stop/split conditions: if implementation must touch `packages/project-generator/**`, generate pages, update baselines, or decide visual acceptance, split into a later output-affecting change.

## Goals

- Consume `examples/experiment-03-synkra/artifacts/source-preparation-report.json` and referenced provider artifacts.
- Generate or validate Experiment 03 Design IR artifacts for the seven configured routes and desktop/mobile frame mappings.
- Produce Design System evidence report stubs or populated reports for tokens, components, page templates, reuse audit, and `unclassified` findings.
- Preserve ambiguity and source/design inference gaps as machine-readable `unclassified` evidence.
- Keep this change source/Design IR only, with no generated project output or visual-diff acceptance.

## Non-Goals

- Do not generate the Synkra web project.
- Do not modify `packages/project-generator/**`.
- Do not run generated browser visual diff or claim mismatch improvement.
- Do not create or replace accepted baselines.
- Do not promote any generator capability.

## Proposed Change

Add an Experiment 03 Design IR source-consumption workflow that reuses the prepared provider source report and emits Design IR/evidence artifacts under the Experiment 03 artifact root. The workflow must prove route/page coverage, desktop/mobile source mapping, Design System evidence report availability, and unresolved inference findings without generating pages.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `experiment-03-synkra-design-system-multipage`: add Design IR/source-consumption requirements after source preparation and before generation.

## Minimum Slice Rationale

- Why this is the smallest safe change: source artifacts are ready, and the next dependency for generation is a trustworthy Design IR/evidence handoff.
- Why broader work is deferred: generation and visual diff depend on Design IR quality and should be separate output-affecting changes.
- What would make this change stop, split, or be re-scoped: need for generator changes, insufficient source artifacts, missing route/frame mapping, or inference requirements that require a broader Design IR schema migration.

## Affected Projects

- Project: design-understanding
- Reason: owns Design IR, token/component/page-template inference, and ambiguity preservation.
- Boundary impact: changes should stay in focused modules; avoid turning `index.ts` into a catch-all.

- Project: root workflow/examples
- Reason: Experiment 03 workflow and artifact reports are the integration surface.
- Boundary impact: allowed for this change.

- Project: project-generator
- Reason: protected downstream consumer.
- Boundary impact: must remain unchanged.

## Success Criteria

- Experiment 03 workflow can consume prepared source artifacts and produce a Design IR/source-consumption report.
- Design IR/evidence covers all seven routes and configured desktop/mobile frame mappings or reports explicit blockers.
- Design System evidence reports exist at the paths declared in `experiment.json`.
- `unclassified` findings are explicit when inference is incomplete.
- No generated project output, accepted baseline, project-generator behavior, or visual-diff acceptance changes.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects evidence sufficiency and attribution boundaries between source preparation, design understanding, and generation.
- Problem Type: Evidence Gap + Workflow Gap
- Affected Gate: Design IR Gate, Design System Evidence Gate, Workflow Routing Gate, Archive Gate
- Allowed Claims: Experiment 03 Design IR/source-consumption evidence exists when verified.
- Forbidden Claims: generated output quality, visual mismatch pass, baseline replacement, stable mismatch reduction, generator promotion.

## Visual Diff Hard Gate

- Required: no
- Reason: this change must not generate browser output or claim visual fidelity; Visual Diff Hard Gate is deferred to a later generation change.
- Required evidence when `yes`: not-applicable for this change.
- Blocking rule: if this change starts generating pages or making visual-fidelity claims, Visual Diff Hard Gate becomes required and the work must split.

## Drift Expectations

- Architecture docs expected to change: no, unless implementation reveals a durable Design IR source-consumption contract gap.
- OpenSpec specs expected to change: yes, update Experiment 03 spec.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: Design IR/source-consumption reports may be written under ignored Experiment 03 artifacts; accepted baselines must not change.

## Open Questions

- Should Experiment 03 use the existing Design IR schema unchanged or require a minimal extension for multi-page evidence?
- Should Design System evidence be fully inferred now or should this first slice produce coverage/placeholder reports with explicit `unclassified` gaps?
- Should source-consumption be a new npm script or integrated into `workflow:experiment-03` status progression?
