# Tasks: create-governed-capability-discovery-probe-workflow

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; verify OpenSpec owns workflow requirement facts, GSD owns execution evidence, architecture docs own durable direction, and Agent Fabric owns deterministic workflow validation only.
- [x] This change does not create a second interpretation of Visual Diff Hard Gate; verify probe evidence is additive and cannot replace implementation, promotion, or baseline-replacement gates.
- [x] Forbidden behavior has a test or explicit N/A reason; for this planning/workflow change, record N/A for runtime output tests and enforce no `packages/**` or `examples/**` writes.
- [x] Affected templates, policies, docs, and current project replay are checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable for this non-output workflow-contract change; future output-affecting probes still require visual diff evidence.
- [x] Issue analysis governance is applied to gate bypass, baseline sync, capability-effect attribution, promotion, workflow routing, and evidence sufficiency.

## Issue Analysis Governance

- [x] Classify the driving issue as Workflow Routing + Evidence Sufficiency + Capability Effect Attribution + Gate Bypass Risk.
- [x] Map discovery probe decisions to affected gates, including Visual Diff Hard Gate, baseline sync, delta, capability effect, promotion, archive, and future implementation selection.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the workflow resolved.
- [x] Route durable updates to OpenSpec, GSD phase artifacts, architecture docs, Agent Fabric, or a later implementation change.

## Decision Governance

- [x] Confirm this change claims generator capability governance but does not implement or select an output-affecting capability.
- [x] Confirm discovery probes are evidence-producing only and cannot claim implementation, promotion, baseline replacement, or stable mismatch reduction.
- [x] Confirm blocked baseline drift prevents acceptance but does not necessarily prevent isolated probe evidence generation.
- [x] Confirm candidate ranking, implementation success, and capability promotion are evaluated separately.
- [x] Confirm the change does not hard-code Font Metrics or generated-source drift decisions as universal prerequisites beyond their explicit source decision scope.

## Characterize

- [x] Record current behavior: strict gates prevent false acceptance but can create selection deadlock when evidence generation is also blocked.
- [x] Identify impacted project boundaries and required reads, especially `project-generator`, `verification-loop`, `delivery-runner`, OpenSpec, GSD, and Agent Fabric workflow docs.
- [x] Record open blockers from generated-source drift normalization and explain how probes can produce evidence without resolving acceptance.
- [x] Record `unclassified` items or explain why none apply and verify high-impact unknowns have blocking rules.

## Select

- [x] Confirm governed discovery probe workflow is the smallest safe slice and verify actual Typography/Layout/Responsive probes are deferred.
- [x] Record alternatives rejected: direct output capability implementation, baseline replacement, weakening Visual Diff Hard Gate, and endless ungated experimentation.
- [x] Confirm stop, split, or re-scope conditions for probes and verify they are actionable.

## Contract

- [x] Define discovery probe states and verify they remain distinct from investigation, capability implementation, and promotion/baseline replacement.
- [x] Define required probe artifacts: hypothesis, candidate category, scope, artifact boundary, source diff, visual diff, screenshots, threshold, viewport, command, timestamp, expected/unexpected drift, kill criteria, and exit decision.
- [x] Define allowed claims and forbidden claims for probe evidence.
- [x] Define isolation rules that prevent writes to accepted evidence, accepted screenshots, accepted generated source, baseline manifests, and promoted specs.
- [x] Update OpenSpec specs and verify `openspec validate create-governed-capability-discovery-probe-workflow --strict` passes.

## Implementation

- [x] Update planning artifacts and verify proposal, design, specs, and tasks stay synchronized.
- [x] Update architecture roadmap wording if needed so the next safe route is discovery probe workflow rather than direct capability implementation.
- [x] Update Agent Fabric workflow registry, policies, or templates only if this workflow must be surfaced to runtimes; do not hand-edit generated runtime files without regenerating.
- [x] Add or update GSD phase artifacts only after handoff start; do not modify `packages/**`, generated artifacts, screenshots, accepted baselines, or experiment evidence.
- [x] If future tooling is required, specify a separate implementation change rather than writing code in this change.

## Verification

- [x] Run `openspec validate create-governed-capability-discovery-probe-workflow --strict`.
- [x] Run `openspec status --change create-governed-capability-discovery-probe-workflow`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Run `git status --short -- packages examples` and verify no business-code, generated evidence, screenshot, or baseline files changed.
- [x] Verify the change artifacts explicitly state that discovery probes cannot bypass Visual Diff Hard Gate, baseline sync, implementation, promotion, or accepted baseline replacement.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, relevant OpenSpec specs, and workflow runtime instructions agree on the probe workflow boundary.
- [x] Confirm `AGENTS.md`, `GEMINI.md`, and `.claude/**` generated runtime files match `agent-workflow/agents.json` if registry changes occur.
- [x] Confirm specs, docs, GSD phase artifacts, evidence policy, and generated runtime instructions are synchronized or record accepted drift.
- [x] Confirm effect drift is absent: this is explicitly non-output, and any future output-affecting probe remains blocked without fresh visual diff evidence.
- [x] Confirm any implementation follow-up has an owner, scope, and non-overlapping write boundary.
