# Proposal: evaluate-layout-stack-capability-readiness

## Problem

The roadmap identifies `Layout Stack` as the next capability to evaluate after typography, responsive constraints, governed probes, and generated-source drift work. However, the architecture explicitly forbids selecting `Layout Stack` because it appears foundational or convenient.

The project needs a governed readiness decision that determines whether `Layout Stack` is actually the next safe `project-generator` capability candidate, using roadmap evidence and rejected alternatives before any output-affecting generator work begins.

## Change Classification

- Risk level: low
- Change type: contract | workflow | verification
- Minimum loop applicability: applies as a planning-only decision loop: characterize existing evidence, select readiness criteria, contract decision outcomes, compile a readiness report, and prove the decision with OpenSpec/Fabric/GSD checks.

## Affected Foundations

- Layered problem space plus `unclassified`: requires Layout Stack evidence to map to the thirteen-layer problem space or remain explicitly `unclassified` with blocking impact.
- Authoritative Design IR contract: checks whether Layout Stack can be driven by explicit IR facts instead of hidden generator inference.
- Deterministic generator compilation seam: defines the seam expectations required only if Layout Stack is selected for a later implementation change.
- Visual evidence and regression acceptance: consumes prior visual/source/probe evidence, but does not create new generated output or claim mismatch reduction.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `select-next-generator-capability-after-font-metrics`, `run-first-governed-capability-discovery-probe-batch`, `implement-responsive-constraints-generator-capability`, `classify-generated-source-drift-for-candidate-gates`, `implement-generated-source-comparator-dependency-determinism`, `tighten-format-only-drift-classification`
- Decision status: provisional
- Candidate capability: `Layout Stack`
- Problem-space category: layout primitives; component composition; geometry and constraints; positioning, layers, and clipping when evidence supports them
- Open `unclassified` findings: unknown until readiness execution; any high-impact finding that could change ranking or ownership blocks selection
- Evidence consumed: roadmap, architecture docs, archived OpenSpec changes, residual mismatch attribution, governed probe evidence, generated-source drift classification, responsive-constraints implementation evidence
- Allowed implementation claim: this change may produce a readiness decision and a follow-up recommendation only
- Forbidden implementation claim: stable mismatch reduction, capability promotion, accepted baseline replacement, default generator improvement, or Layout Stack implementation
- Promotion evidence required: future output-affecting implementation must provide fresh Visual Diff Hard Gate evidence, regression/holdout rationale, generated-source drift classification, and architecture drift check

## Goals

- Decide whether `Layout Stack` is ready to become the next generator capability implementation candidate.
- Compare `Layout Stack` against plausible alternatives including Responsive Constraints follow-up, Typography stabilization, Asset and Vector Handling, Token and Theme Emission, source ingest/design-understanding gaps, verification scaling gaps, and unresolved generated-source drift.
- Produce a bounded outcome: select Layout Stack, defer Layout Stack, reject Layout Stack, require more evidence, or split upstream/downstream work.
- Preserve claim boundaries so probe evidence or readiness analysis cannot become promotion or baseline replacement.

## Non-Goals

- Do not implement `Layout Stack`.
- Do not edit `packages/project-generator/**` or other package business code.
- Do not modify generated project artifacts, accepted baselines, screenshots, or evidence images.
- Do not promote any generator capability.
- Do not claim stable mismatch reduction or global generator improvement.

## Proposed Change

Add a post-Font Metrics capability-selection contract requiring a specific `Layout Stack` readiness evaluation before selecting it for implementation. The decision must consume existing roadmap evidence, compare alternatives, classify residual mismatch through the problem-space model, record open `unclassified` findings, and emit a follow-up-ready recommendation without changing generator output.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generator-capability-selection-post-font-metrics`: add a readiness-evaluation requirement for deciding whether `Layout Stack` can be selected as the next implementation candidate.

## Minimum Slice Rationale

- Why this is the smallest safe change: it creates only the decision contract and planning artifacts needed before any `Layout Stack` implementation work.
- Why broader work is deferred: implementation, promotion, baseline sync, and visual improvement claims require a separate output-affecting change with fresh visual evidence.
- What would make this change stop, split, or be re-scoped: missing evidence that prevents ranking, high-impact `unclassified` findings, unresolved upstream ownership, or discovery that Layout Stack depends on a smaller prerequisite capability.

## Affected Projects

- Project: project-generator
- Reason: governs whether a future output-affecting generator capability may be selected.
- Boundary impact: no package files may change during this planning-only initialization; future implementation requires a separate change under `packages/project-generator/**`.

## Success Criteria

- OpenSpec artifacts define the Layout Stack readiness decision without implementation work.
- The delta spec requires evidence-backed comparison against alternatives and explicit outcomes.
- GSD handoff is created for the same phase id.
- ROADMAP records the phase as the next active planning/evaluation item.
- Validation passes: `openspec validate evaluate-layout-stack-capability-readiness --strict`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check`.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects generator capability selection, evidence sufficiency, promotion boundaries, and workflow gates.
- Problem Type: Capability Selection Governance + Evidence Sufficiency + Gate Boundary
- Affected Gate: Candidate Selection Gate, Visual Diff Hard Gate, Generated-Source Drift Gate, Promotion Gate, Architecture Drift Gate
- Allowed Claims: readiness decision initialized; no output-affecting implementation started
- Forbidden Claims: Layout Stack implemented, mismatch reduced, capability promoted, accepted baseline replaced, global generator improved

## Visual Diff Hard Gate

- Required: no
- Reason: this change is evaluation-only and cannot modify generated page output. Visual evidence must be consumed as prior evidence during execution, but no fresh output-affecting generator change occurs in this initialization.
- Required evidence when `yes`: N/A for this change; future Layout Stack implementation must record generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: any future output-affecting Layout Stack change with skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence cannot complete handoff, reach ready-to-archive, claim capability completion, claim promotion, or claim mismatch improvement.

## Drift Expectations

- Architecture docs expected to change: no, unless execution finds the roadmap or capability rules incomplete.
- OpenSpec specs expected to change: yes, `generator-capability-selection-post-font-metrics` delta only.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: no; this change references evidence but must not write new visual baselines, screenshots, or generated outputs.

## Open Questions

- During execution, does existing evidence sufficiently distinguish Layout Stack mismatch from Responsive Constraints, Typography, assets, tokens, source/IR gaps, verification scaling, or generated-source drift?
- Are any residual high-impact findings still `unclassified` and therefore blocking Layout Stack selection?
