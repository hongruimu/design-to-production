# Proposal: select-first-generator-capability-slice

## Problem

The project has accepted Experiment 01 and Experiment 02 delivery baselines, but `project-generator` capability evolution still lacks an executable decision layer that attributes visual mismatch to the smallest responsible generator capability. Without this layer, the first generator capability implementation can still be selected by intuition, benchmark identity, or page-specific pressure.

## Change Classification

- Risk level: medium
- Change type: contract | workflow | documentation
- Minimum loop applicability: applies fully. This change characterizes current evidence, selects the smallest safe decision slice, contracts the selection artifacts, compiles no business code, and proves readiness through OpenSpec validation plus drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: makes `unclassified` a first-class status and blocks selection when unknowns could change capability ranking or owner-stage attribution.
- Authoritative Design IR contract: records which Design IR facts, inferred intent, provenance, confidence, and ambiguity would be required by a selected follow-up capability.
- Deterministic generator compilation seam: defines generator seam expectations for a future implementation change without changing current generation behavior.
- Visual evidence and regression acceptance: requires visual, structural, browser, regression, and holdout evidence expectations before promoting a generator capability.

## Goals

- Add a planning-only capability selection contract for systematic `project-generator` evolution.
- Define attribution records for generator-related mismatches and generation gaps.
- Define high-impact and low-impact `unclassified` handling.
- Define the initial scoreable generator candidate pool and scoring weights.
- Produce either a selected first capability slice or an explicit `no-selection` decision.

## Non-Goals

- Do not modify `project-generator` output behavior.
- Do not implement a generator capability.
- Do not modify runtime Design IR schema.
- Do not recalibrate visual thresholds.
- Do not require provider credentials.
- Do not treat Experiment 01 or Experiment 02 as proof of universal generalization.

## Proposed Change

Introduce `generator-capability-selection` as an OpenSpec capability that defines the observable planning artifacts and decision rules used to characterize evidence, attribute gaps, handle `unclassified`, score candidate capabilities, and select or reject the first generator capability slice.

## Capabilities

### New Capabilities

- `generator-capability-selection`: Defines the observable planning artifacts and decision rules used to attribute generator mismatch, handle `unclassified` findings, score candidate capabilities, and select or reject the first generator capability slice.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only creates the selection contract and planning artifacts needed before any generator behavior change.
- Why broader work is deferred: capability implementation, registry automation, Design IR schema changes, and visual threshold updates require the selected slice and evidence produced by this change.
- What would make this change stop, split, or be re-scoped: high-impact `unclassified` findings that cannot be bounded, unavailable evidence that prevents owner-stage attribution, or discovery that the first required work belongs outside `project-generator`.

## Affected Projects

- Project: OpenSpec planning workflow.
- Reason: the change adds a reusable planning contract and tasks for selecting the first generator capability slice.
- Boundary impact: no `packages/**` business code, runtime schema, accepted baseline, or provider credential boundary is changed by this planning change.

## Success Criteria

- The attribution record contract is documented and usable by future implementation tasks.
- `unclassified` is documented with high-impact blocking rules and low-impact non-blocking rationale requirements.
- The candidate pool is mapped to the generator problem-space categories.
- Candidate scoring uses the approved architecture weights with evidence references.
- The output is either `selected` or `no-selection`, justified by evidence rather than preference.
- The change does not authorize direct generator behavior changes.
- Architecture drift expectations are explicit and verifiable.

## Drift Expectations

- Architecture docs expected to change: no, unless apply discovers a mismatch between this selection contract and existing architecture docs.
- OpenSpec specs expected to change: yes, this change adds `generator-capability-selection` as a new spec delta.
- Agent required reads expected to change: no, unless apply discovers that future generator agents need a new required read.
- Evidence or baseline expected to change: yes for planning evidence artifacts inside this change; no for accepted visual baselines.

## Open Questions

- None for planning. The selected capability, or `no-selection` blockers, will be produced during the apply phase.
