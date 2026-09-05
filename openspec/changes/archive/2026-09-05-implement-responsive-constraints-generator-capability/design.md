# Design: implement-responsive-constraints-generator-capability

## Overview

This change implements the selected `responsive-constraints` generator capability as a bounded, evidence-gated `project-generator` slice. It turns explicit responsive/container facts from Design IR into deterministic generated output while preserving claim boundaries: archived probe evidence authorizes implementation selection only, not promotion, baseline replacement, or stable mismatch-reduction claims.

## Five-Step Loop

### 1. Characterize

- Problem-space layer: category 6, Responsive behavior; category 4, Geometry and constraints, may be referenced only for concrete bounds or min/max constraints.
- Evidence basis: archived `run-first-governed-capability-discovery-probe-batch` selected Responsive Constraints as the next implementation candidate.
- `unclassified` rule: when responsive mismatch cannot be attributed to explicit Design IR facts, generated source, or visual evidence, keep it `unclassified` and do not force a Responsive Constraints claim.

### 2. Select

- Selected capability: `responsive-constraints`.
- Selection boundary: implementation candidate only.
- Rejected overclaim: probe success cannot serve as promotion proof, stable mismatch reduction, accepted baseline replacement, or global generator improvement.

### 3. Contract

- Input contract: consume responsive/container facts with provenance, confidence, and ambiguity where available from Design IR.
- Output contract: emit deterministic responsive behavior through generator modules, not experiment-specific conditionals or hand-edited generated projects.
- Degraded contract: missing, ambiguous, or unsupported responsive facts produce explicit fallback/degraded reporting.

### 4. Compile

- Implementation location: `packages/project-generator/**`.
- Module rule: split focused TypeScript modules for responsive behavior; do not add large new script logic directly to `index.ts`.
- Seam rule: expose a stable compilation seam that existing delivery-runner generation can invoke without special probe-only intervention.
- Fallback rule: preserve legacy/default output when responsive facts are absent or unsupported.

### 5. Prove

- Verification commands or skipped-check rationale: run focused generator tests or generated-runtime checks available for the changed seam, then run the workflow capable of producing browser screenshots and visual diff evidence for the covered experiment/viewport.
- Evidence to capture: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, source drift classification, and blockers.
- Visual diff hard gate: required; skipped or follow-up evidence blocks handoff completion and archive readiness.
- Regression, holdout, or hard-guard expectations: at minimum, prove safety for the covered responsive scenario; promotion requires a separate regression/holdout decision.

## Issue Analysis Governance

- Trigger conditions: visual mismatch worsens, source drift is unexpected, evidence is missing, Design IR lacks responsive facts, or claims exceed implementation evidence.
- Problem types: Capability Effect Attribution, Evidence Gap, Source Drift, Promotion Gate, Baseline Sync Gate, Gate Bypass Risk.
- Affected gates: Visual Diff Hard Gate, Safety Gate, Delta Gate, Capability Effect Gate, Baseline Sync Gate, Promotion Gate.
- Ownership routing: `project-generator` owns deterministic compilation; missing Design IR facts route to a later `design-understanding` or Design IR contract change; missing visual tooling routes to `verification-loop`; baseline replacement routes to a separate promotion/baseline change.
- Allowed claims: implementation exists and is safe within recorded evidence scope.
- Forbidden claims: stable mismatch reduction, promotion, baseline replacement, or global generator improvement.

## Contracts

- API or CLI contract: no new public CLI is required by this change unless implementation discovers the generator needs an explicit option to enable or report Responsive Constraints; any such CLI surface must remain project-generator scoped.
- Data contract: responsive facts must be provenance-backed or marked ambiguous; generator reports must expose supported, degraded, unsupported, and `unclassified` responsive outcomes.
- Runtime instruction contract: generated output must remain runnable through existing delivery workflow surfaces and must not depend on probe-only scripts for normal generation.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- Architecture docs requiring updates: none expected at initialization; update only if implementation changes durable capability lifecycle or generator architecture.
- OpenSpec specs requiring updates: add `project-generator-responsive-constraints` delta spec.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: no accepted baseline updates; change/phase-scoped visual evidence is required.
- Effect drift status: must be evaluated from fresh implementation evidence, not archived probe evidence.
- Accepted drift, if any, with reason and follow-up: none accepted at initialization.

## Alternatives Considered

- Option: Promote Responsive Constraints directly from probe output.
- Trade-off: rejected because the probe batch provides candidate-ranking evidence, not implementation or promotion proof.
- Option: Implement broad Layout Stack and Responsive Constraints together.
- Trade-off: rejected because combined output changes would obscure attribution and weaken the Capability Effect Gate.
- Option: Defer implementation until richer multi-viewport evidence exists.
- Trade-off: rejected because the current safe next step is a bounded implementation seam with hard evidence gates, not promotion.

## Risks

- Risk: implementation silently infers responsive intent that is not present in Design IR.
- Mitigation: require provenance/confidence checks and degraded or `unclassified` reporting.
- Risk: responsive changes improve one viewport but regress another.
- Mitigation: require explicit viewport evidence and record whether additional holdout/regression evidence is needed before promotion.
- Risk: source drift includes unrelated generated dependency or metadata noise.
- Mitigation: classify source drift and block completion on unrelated semantic or unresolved `unclassified` drift.

## Rollout

- Migration: introduce behind a narrow generator seam while preserving fallback output for unsupported inputs.
- Compatibility: existing generation should remain stable when responsive facts are absent.
- Fallback: route to current generator behavior and report degraded Responsive Constraints when input facts are insufficient.
