# Project Generator System Roadmap

## Purpose

This document is the long-term architecture roadmap for systematic `project-generator` evolution. It is not a GSD execution queue and does not replace OpenSpec requirements.

Its job is to keep generator capability work deterministic, evidence-driven, and evolvable across experiments instead of optimizing for one design file.

## Source-Of-Truth Boundaries

- `docs/architecture/project-generator.md` owns the stable generator architecture constraints, foundations, and problem-space definitions.
- `docs/architecture/project-generator-capability-system-adversarial-review.md` owns the adversarial review rationale for the capability system.
- `openspec/specs/generator-capability-selection/spec.md` owns accepted behavior for capability selection.
- `.planning/ROADMAP.md` owns the GSD phase backlog and execution queue only.
- `agent-workflow/` and generated runtime files own workflow routing and guardrails.

## Current State

The experiments established that the delivery workflow can ingest Figma artifacts, generate runnable web output, capture browser screenshots, and record visual evidence. Experiment 02 also proved that tool stability and evidence handling can improve without necessarily improving `project-generator` fidelity.

The next system-level improvement must therefore move from workflow hardening into generator capability construction. The first selected capability slice is `Font Metrics and Fallback` because typography is a cross-experiment mismatch source, has measurable browser evidence, and can be improved without relying on page-specific heuristics.

## Four Foundations

1. **Thirteen-layer problem space plus `unclassified`**: every mismatch must be attributed to a stable category or left visible as `unclassified` until it can be explained.
2. **Authoritative Design IR contract**: the generator compiles explicit facts, intent, provenance, confidence, and ambiguity from Design IR; it does not infer hidden intent from experiment identity.
3. **Deterministic generator compile seam**: capabilities are selected and executed through narrow seams with explicit fallback behavior.
4. **Visual evidence and regression acceptance**: output-affecting capability changes require fresh browser evidence, visual diff checks, and holdout/regression reporting before handoff completion, ready-to-archive, promotion, or mismatch-improvement claims.

## Capability Lifecycle

Every generator capability change should follow the same loop:

1. **Characterize**: identify the mismatch class, impacted problem-space layer, current evidence, and whether any findings remain `unclassified`.
2. **Select**: justify why this capability is the next smallest cross-experiment slice instead of a page-specific fix.
3. **Contract**: update or confirm Design IR, generator input/output, fallback, and verification contracts before implementation.
4. **Compile**: implement deterministic generator behavior behind the capability seam and preserve legacy fallback when required.
5. **Prove**: run browser verification, visual diff, regression checks, and architecture drift checks before handoff completion, ready-to-archive, or promotion.

### Visual Diff Hard Gate

For any capability implementation that can affect generated page output, visual diff evidence is non-substitutable. The phase cannot be completed by unit tests, OpenSpec validation, Agent Fabric doctor, generated-runtime checks, or follow-up notes alone.

The minimum evidence set is generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and result. If any required item is missing, the next safe state is `effect-evidence-required`.

## Near-Term Capability Queue

1. **Font Metrics and Fallback**: normalize font-family, fallback, weight, line-height, letter-spacing, and text measurement assumptions so browser text layout becomes more reproducible.
2. **Layout Stack**: only after typography evidence is stable, evaluate whether recurring component and responsive mismatches justify a layout-stack capability.
3. **Responsive Constraints**: formalize breakpoint and container behavior when evidence shows mismatch cannot be attributed to typography or component structure.
4. **Asset and Vector Handling**: improve image/vector compilation after evidence separates asset fidelity issues from layout or typography issues.
5. **Token and Theme Emission**: promote repeated style facts into tokens only when cross-page reuse is visible in Design IR.

This queue is intentionally provisional. New evidence may reorder it, but every reorder must explain the problem-space layer, evidence, and rejected alternatives.

## Promotion Criteria

A capability can be promoted from candidate to stable generator behavior only when:

- The mismatch category is classified or intentionally recorded as `unclassified` with a follow-up path.
- The Design IR contract explicitly carries the facts the generator needs.
- The implementation is deterministic and does not depend on experiment names, file keys, node IDs, or fixture-specific selectors.
- Verification includes at least one regression case and one holdout or cross-experiment rationale.
- Output-affecting implementation has passed the Visual Diff Hard Gate; skipped or deferred visual diff evidence blocks completion and promotion.
- Architecture drift is checked across docs, OpenSpec specs, agent workflow reads, evidence policy, and generated runtime instructions.

## Kill Or Defer Criteria

A candidate should be killed or deferred when:

- It requires hidden intent that Design IR cannot represent yet.
- It reduces mismatch only for one fixture without a cross-experiment explanation.
- It increases generator complexity without a measurable acceptance surface.
- It belongs upstream in `design-understanding` or downstream in `verification-loop` rather than `project-generator`.
- It bypasses the compile seam or weakens fallback behavior.

## Workflow Responsibilities

- **Architecture docs** define durable strategy, constraints, foundations, and capability lifecycle.
- **OpenSpec** defines accepted requirement contracts for one change and updates main specs after archive.
- **GSD `.planning/ROADMAP.md`** tracks which phase is next, active, completed, or archived.
- **GSD phase files** hold execution context, plan, evidence, summary, and optional UAT notes.
- **Agent Fabric** generates workflow instructions, validates handoff state, and reports drift; it must not become the source of truth for generator strategy or GSD task decomposition.

## Next OpenSpec Candidate

The next change should implement the first generator capability slice: `Font Metrics and Fallback`.

Minimum change scope:

- Add or confirm Design IR fields required for font family, fallback, weight, line height, letter spacing, and text measurement confidence.
- Add a deterministic `project-generator` capability seam for typography compilation.
- Add fallback behavior when font metadata is missing or ambiguous.
- Add evidence fixtures and browser verification for typography-sensitive mismatch.
- Record any unexplained mismatch under `unclassified` rather than forcing attribution.
