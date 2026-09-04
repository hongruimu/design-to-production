# Tasks: run-first-governed-capability-discovery-probe-batch

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; verify OpenSpec owns probe requirements, GSD owns probe execution evidence, architecture docs own durable direction, and Agent Fabric owns deterministic workflow validation only.
- [x] This change does not create a second interpretation of discovery probes; verify it consumes `governed-capability-discovery-probe-workflow` rather than redefining it.
- [x] Forbidden behavior has a test or explicit N/A reason; for the execution phase, accepted baseline writes, promotion claims, and stable mismatch-improvement claims must be blocked.
- [x] Affected templates, policies, docs, and current project replay are checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is required for executed output-affecting probes; skipped, pending, unavailable, deferred, or follow-up visual diff evidence blocks probe completion and candidate selection.
- [x] Issue analysis governance is applied to evidence sufficiency, gate bypass risk, unexpected source drift, capability-effect attribution, baseline sync, promotion, and workflow routing.

## Issue Analysis Governance

- [x] Classify non-trivial issues with one or more problem types, especially Evidence Sufficiency, Capability Effect Attribution, Baseline Sync Gate, or Gate Bypass Risk.
- [x] Map each issue to affected gates, including Visual Diff Hard Gate, baseline sync, delta, capability effect, promotion, archive, and future implementation selection.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking any probe or final decision resolved.
- [x] Route durable updates to OpenSpec, GSD, Agent Fabric, architecture docs, or a later implementation change.

## Decision Governance

- [x] Confirm this change runs governed discovery probes but does not implement, promote, or stabilize an output-affecting capability.
- [x] Confirm probe results are candidate-ranking evidence only and cannot claim stable mismatch reduction, baseline replacement, or default generator behavior.
- [x] Confirm candidate ranking, implementation success, baseline replacement, and capability promotion remain separate decisions.
- [x] Confirm high-impact `unclassified`, unexpected semantic drift, or dependency-unstable drift blocks `select-for-implementation` until routed.
- [x] Confirm no prior decision is hard-coded as a universal prerequisite beyond the current proposal's explicit source decision.

## Characterize

- [x] Inventory current residual evidence and generated-source drift blockers from the archived Font Metrics, residual readiness, generated-source drift normalization, and governed probe workflow changes.
- [x] Define the probe batch candidate set and verify it contains no more than three candidates.
- [x] For each candidate, record problem-space category, hypothesis, expected affected regions, required Design IR facts, experiment scope, artifact boundary, and kill criteria.
- [x] Identify required project boundaries and protected scopes before output-affecting probe execution.
- [x] Record `unclassified` items or explain why none apply and verify high-impact unknowns have blocking rules.

## Select

- [x] Confirm Typography stabilization, Layout Stack, and Responsive Constraints are the selected first-batch candidates or record evidence for any replacement.
- [x] Record rejected alternatives, especially direct capability implementation, baseline replacement, Asset and Vector Handling, Token and Theme Emission, and unbounded search.
- [x] Confirm stop, split, or re-scope conditions for each probe and verify they are actionable.
- [x] Confirm user-only commands, provider tokens, or network requirements are recorded before execution if needed.

## Contract

- [x] Produce a GSD probe batch plan with one probe record template per candidate.
- [x] Define per-probe evidence requirements: generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and blocking status.
- [x] Define per-probe source diff classification requirements: expected capability drift, metadata/path drift, dependency lock drift, semantic unrelated drift, and `unclassified` drift.
- [x] Define isolation rules that prevent writes to `evidence/accepted`, accepted screenshots, accepted generated source, baseline manifests, and promoted specs.
- [x] Update OpenSpec specs and verify `openspec validate run-first-governed-capability-discovery-probe-batch --strict` passes.

## Implementation

- [x] Update planning artifacts and verify proposal, design, specs, and tasks stay synchronized.
- [x] Execute probes only after the GSD plan defines candidate hypotheses, artifact boundaries, and visual/source evidence gates.
- [x] If modifying `packages/**`, split TypeScript changes into focused modules and do not grow `index.ts` by default.
- [x] Keep default generator behavior unchanged unless the probe scope explicitly requires a temporary isolated change.
- [x] Write probe outputs only to candidate/probe or phase-scoped artifact paths.
- [x] Add or update GSD phase artifacts; do not modify accepted baselines, accepted screenshots, accepted generated source, or promoted specs.
- [x] If future tooling or dependency determinism is required, specify a separate implementation change rather than silently broadening this batch.

## Verification

- [x] Run `openspec validate run-first-governed-capability-discovery-probe-batch --strict`.
- [x] Run `openspec status --change run-first-governed-capability-discovery-probe-batch`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Run `git status --short -- packages examples` and verify no accepted evidence, screenshot, baseline, or generated-source baseline files changed outside isolated probe artifacts.
- [x] For every executed output-affecting probe, record Visual Diff Hard Gate evidence and source drift classification.
- [x] Verify no probe evidence is used to claim implementation, promotion, baseline replacement, or stable mismatch improvement.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `openspec/specs/governed-capability-discovery-probe-workflow/spec.md`, and `agent-workflow/` runtime instructions agree on the probe batch boundary.
- [x] Confirm `AGENTS.md`, `GEMINI.md`, and `.claude/**` generated runtime files match `agent-workflow/agents.json` if registry changes occur.
- [x] Confirm specs, docs, GSD phase artifacts, evidence policy, generated runtime instructions, and accepted baselines are synchronized or record accepted drift.
- [x] Confirm effect drift is explicit: output-affecting probes require fresh visual/source evidence, while implementation and promotion claims remain forbidden.
- [x] Confirm any follow-up implementation has an owner, scope, and non-overlapping write boundary.
