# Proposal: create-governed-capability-discovery-probe-workflow

## Problem

The generated-source drift investigation correctly prevents baseline replacement, capability promotion, and stable mismatch-improvement claims while source drift remains mixed. However, if the same restriction also prevents any output-affecting exploratory experiment, the generator evolution loop can stall: the project cannot select the next capability without evidence, but it cannot produce capability evidence without trying bounded generator changes.

The missing concept is a governed discovery layer. It must allow isolated, evidence-producing probes while preserving strict acceptance gates. The purpose is not to loosen quality rules; it is to separate evidence generation from production acceptance so the project does not confuse “learning which capability to implement” with “proving a capability is stable.”

## Change Classification

- Risk level: medium
- Change type: workflow | contract | evidence governance
- Minimum loop applicability: Characterize the current stall risk; Select a discovery-probe layer instead of direct output capability implementation or gate relaxation; Contract defines probe artifacts, allowed claims, forbidden claims, visual/source evidence, and exit decisions; Compile updates OpenSpec/GSD/docs workflow artifacts only; Prove validates specs, handoff, runtime drift checks, and non-business-code boundaries.

## Affected Foundations

- Layered problem space plus `unclassified`: required; every probe hypothesis must map to a problem-space category or remain explicitly `unclassified`.
- Authoritative Design IR contract: required; probes must state which Design IR facts are assumed, missing, or being tested and cannot hard-code hidden intent as a stable solution.
- Deterministic generator compile seam: required; probes may use isolated experimental seams but cannot become default generator behavior without a later implementation change.
- Visual evidence and regression acceptance: required; probe visual diff evidence is mandatory for candidate ranking but cannot replace implementation, promotion, or baseline-replacement evidence.

## Decision Context

- Applies to generator capability governance: yes
- Source decision changes:
  - `openspec/changes/archive/2026-09-04-select-next-generator-capability-after-font-metrics/`
  - `openspec/changes/archive/2026-09-04-assess-residual-mismatch-baseline-readiness/`
  - `openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/`
- Current status: generated-source baseline sync remains `split-investigation`; output capability selection remains `no-output-capability-selected`.
- Candidate capability: governed discovery probe workflow, not Layout Stack, Typography stabilization, Responsive Constraints, Asset and Vector Handling, or Token and Theme Emission.
- Problem-space category: workflow governance spanning typography, layout primitives, responsive behavior, assets/vectors, tokens/themes, framework adapter emission, and `unclassified` evidence.
- Open `unclassified` findings: Experiment 01 semantic generated-source drift remains mixed with dependency lock drift and expected Font Metrics output; next capability ranking is not reliable without isolated probe evidence.
- Allowed implementation claim: this change may define a governed discovery-probe workflow and claim that future probes have a controlled evidence path.
- Forbidden implementation claim: this change does not implement a generator capability, does not improve visual mismatch, does not replace accepted baselines, does not promote Font Metrics, and does not select Layout Stack or any other output-affecting capability.
- Promotion evidence required: not applicable for this workflow contract; any future output-affecting implementation still requires fresh browser visual diff evidence and source-drift attribution.

## Goals

- Introduce a distinct `Discovery Probe` state between investigation and capability implementation.
- Permit bounded output-affecting experiments only as isolated candidate evidence, not accepted behavior.
- Require every probe to record hypothesis, candidate category, scope, artifact paths, visual diff, source diff, expected/unexpected drift, kill criteria, and exit decision.
- Explicitly separate probe evidence from baseline replacement, promotion, stable capability claims, and mismatch-improvement claims.
- Define how blocked capability selection can proceed through governed probes without bypassing Visual Diff Hard Gate or source-drift governance.

## Non-Goals

- Do not modify `packages/**` business code in this change.
- Do not implement Layout Stack, Typography stabilization, Responsive Constraints, Asset and Vector Handling, Token and Theme Emission, or generated-source comparator tooling.
- Do not update accepted baselines, screenshots, generated evidence, or experiment outputs.
- Do not relax Visual Diff Hard Gate for output-affecting changes.
- Do not allow probe results to be used as production acceptance or promotion evidence.
- Visual Diff Hard Gate required: not-applicable for this workflow-contract change because generated page output cannot change.

## Proposed Change

Define a governed capability discovery probe workflow. The workflow creates a safe evidence-producing lane when capability selection is blocked by mixed baseline/source drift, while preserving strict gates for implementation and promotion.

The workflow has four states:

1. `investigation`: non-output analysis that classifies evidence and blockers.
2. `discovery-probe`: isolated output-affecting experiments that generate visual/source evidence for candidate ranking only.
3. `capability-implementation`: formal implementation of a selected capability with contract, fallback, and visual evidence.
4. `promotion-or-baseline-replacement`: stable acceptance, requiring the strongest evidence and unresolved drift closure.

## Capabilities

### New Capabilities

- `governed-capability-discovery-probe-workflow`: Defines the rules, artifacts, gates, and claim boundaries for isolated capability probes.

### Modified Capabilities

- `generator-capability-selection-post-font-metrics`: Allows a blocked selection to route to governed discovery probes without treating probes as implementation, promotion, or baseline acceptance.

## Minimum Slice Rationale

The minimum safe slice is a workflow contract, not generator code. Directly implementing Layout Stack or Typography would still mix unresolved generated-source drift with new visual deltas. Directly resolving all baseline drift first may be too strict because it prevents the project from producing selection evidence. A governed probe lane solves the stall without weakening acceptance gates.

## Risks And Mitigations

- Risk: probes become a loophole around Visual Diff Hard Gate. Mitigation: probe visual diff evidence is mandatory and skipped/pending visual evidence blocks probe completion.
- Risk: probes become endless tuning. Mitigation: each probe batch has candidate limits, hypothesis, kill criteria, and exit decisions.
- Risk: probe artifacts contaminate accepted baselines. Mitigation: probe outputs must live under isolated candidate/probe paths and must not write accepted evidence or baseline manifests.
- Risk: source drift still pollutes conclusions. Mitigation: every probe records source diff and separates expected output drift from unexpected semantic, dependency, metadata, or `unclassified` drift.
- Risk: users misread probe evidence as promotion. Mitigation: allowed and forbidden claims are explicit in every probe record.

## Success Criteria

- OpenSpec defines the discovery probe state, required artifacts, visual/source evidence, exit decisions, allowed claims, and forbidden claims.
- Post-Font Metrics selection can route to discovery probes when direct capability selection is blocked.
- The workflow explicitly prevents probe evidence from replacing baseline sync, Visual Diff Hard Gate, capability implementation, or promotion evidence.
- GSD handoff is initialized for later planning/execution.
- Validation and Agent Fabric drift checks pass.

## Out Of Scope

- Running actual Typography/Layout/Responsive probes.
- Writing generated project output.
- Writing project-generator implementation code.
- Archiving or promoting any generator capability.
