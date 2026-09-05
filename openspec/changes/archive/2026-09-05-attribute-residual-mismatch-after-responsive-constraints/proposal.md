# Proposal: attribute-residual-mismatch-after-responsive-constraints

## Problem

`evaluate-layout-stack-capability-readiness` concluded `more-evidence-required`: Layout Stack remains a candidate, but current evidence does not prove that residual mismatch is recurring, generator-owned Layout Stack behavior rather than Responsive Constraints, Typography, Asset/Vector, Token/Theme, source/Design IR, verification scaling, or generated-source drift.

The project now needs a post-Responsive residual mismatch attribution change. This change should use the current Responsive Constraints implementation and stricter generated-source comparator state as the evidence baseline, then classify remaining visual/source gaps before any next output-affecting `project-generator` capability is selected.

## Change Classification

- Risk level: low
- Change type: contract | verification | workflow
- Minimum loop applicability: planning-only/evidence change: characterize current post-Responsive evidence, select attribution scope, contract attribution output and readiness outcomes, compile phase evidence artifacts, and prove with OpenSpec/Fabric/GSD checks.

## Affected Foundations

- Layered problem space plus `unclassified`: required; every residual finding must map to owner stage and category or remain `unclassified` with blocking impact.
- Authoritative Design IR contract: required; generator-owned findings must identify whether required facts are present in Design IR or missing upstream.
- Deterministic generator compilation seam: no runtime seam is implemented here, but any recommended follow-up must name the required deterministic seam and fallback expectations.
- Visual evidence and regression acceptance: consumes existing accepted/candidate visual evidence and generated-source comparator evidence; does not create new generated output or claim mismatch reduction.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `evaluate-layout-stack-capability-readiness`, `implement-responsive-constraints-generator-capability`, `implement-generated-source-comparator-dependency-determinism`, `tighten-format-only-drift-classification`
- Decision status: no-selection
- Candidate capability: not selected; candidate pool includes Layout Stack, Responsive Constraints follow-up, Typography stabilization, Asset and Vector Handling, Token and Theme Emission, source/Design IR, verification scaling, and generated-source drift explanations
- Problem-space category: initially `unclassified`; execution must classify each finding into the thirteen-layer problem space or explicit non-generator owner
- Open `unclassified` findings: post-Responsive residual mismatch ownership is currently unknown and blocks selecting the next output-affecting generator capability
- Evidence consumed: Responsive Constraints visual/responsive evidence, Layout Stack readiness decision, governed probe evidence, generated-source comparator reports, accepted Experiment 01/02 evidence, architecture roadmap
- Allowed implementation claim: residual mismatch attribution and readiness recommendation only
- Forbidden implementation claim: output capability implementation, stable mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement
- Promotion evidence required: future promotion still requires fresh Visual Diff Hard Gate evidence, regression/holdout rationale, baseline sync decision, generated-source drift classification, and architecture drift check

## Goals

- Produce a post-Responsive residual mismatch attribution report.
- Classify remaining evidence by owner stage, thirteen-layer category, candidate capability, confidence, evidence path, reason, impact, and blocking status.
- Determine whether current evidence supports selecting any next generator capability or remains `no-selection` / `split-investigation` / `more-evidence-required`.
- Identify whether Layout Stack can be revisited, should remain deferred, or whether another upstream/downstream capability should be investigated first.

## Non-Goals

- Do not implement Layout Stack or any other `project-generator` capability.
- Do not edit `packages/**` business code.
- Do not modify generated project artifacts, screenshots, accepted baselines, or accepted evidence images.
- Do not promote Responsive Constraints, Font Metrics, Layout Stack, or any capability.
- Do not claim mismatch reduction or global generator improvement.

## Proposed Change

Extend the residual mismatch readiness contract with a post-Responsive attribution requirement. The execution phase must inventory current post-Responsive evidence, classify residual mismatch by owner/category/candidate, preserve high-impact `unclassified` blockers, and produce a bounded next-safe-action decision before any next output-affecting generator capability is selected.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `residual-mismatch-baseline-readiness`: add post-Responsive residual mismatch attribution and next-capability readiness scenarios.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only defines and initializes the attribution decision required by the last readiness review.
- Why broader work is deferred: output capability implementation and promotion require separate changes with Visual Diff Hard Gate evidence.
- What would make this change stop, split, or be re-scoped: missing accepted/candidate evidence, stale responsive artifacts, high-impact unclassified findings, or discovery that the next owner is not `project-generator`.

## Affected Projects

- Project: project-generator
- Reason: governs whether a future generator capability may be selected.
- Boundary impact: no package edits in this initialization; future implementation must use focused modules and avoid expanding package `index.ts` files unnecessarily.

## Success Criteria

- OpenSpec artifacts define post-Responsive residual attribution without implementation work.
- Delta spec requires evidence inventory, residual attribution, `unclassified` handling, candidate impact, and bounded next-safe-action output.
- GSD handoff is created for the same phase id.
- ROADMAP records the active phase id.
- Validation passes: `openspec validate attribute-residual-mismatch-after-responsive-constraints --strict`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and `git diff --check`.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects candidate selection, evidence sufficiency, gate boundaries, promotion boundaries, and architecture drift.
- Problem Type: Evidence Sufficiency + Capability Selection Governance + Gate Boundary
- Affected Gate: Candidate Selection Gate, Visual Diff Hard Gate, Generated-Source Drift Gate, Baseline Sync Gate, Promotion Gate, Architecture Drift Gate
- Allowed Claims: requirement initialized; residual attribution work is ready for planning
- Forbidden Claims: capability implementation, mismatch reduction, promotion, accepted baseline replacement, global generator improvement

## Visual Diff Hard Gate

- Required: no
- Reason: this change is planning/evidence initialization only and cannot modify generated page output. The later execution may consume existing visual reports as evidence, but it must not create output-affecting generator changes in this change.
- Required evidence when `yes`: N/A for this non-output initialization; future output-affecting implementation must provide generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual evidence still blocks future handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims for output-affecting changes.

## Drift Expectations

- Architecture docs expected to change: no, unless execution finds the roadmap or problem-space contract incomplete.
- OpenSpec specs expected to change: yes, `residual-mismatch-baseline-readiness` delta only.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: no accepted evidence or baseline changes; execution may create GSD attribution reports only.

## Open Questions

- Does existing post-Responsive evidence have enough region-level detail, or must the execution phase request a user-run command to regenerate evidence?
- Are residual findings owned by `project-generator`, upstream Design IR/source understanding, verification scaling, generated-source drift, or still `unclassified`?
