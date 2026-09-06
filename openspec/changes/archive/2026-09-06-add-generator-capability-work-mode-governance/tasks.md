# Tasks: add-generator-capability-work-mode-governance

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as not-applicable because this change must not modify generated page output, `packages/project-generator/**`, accepted baselines, screenshots, provider artifacts, or experiment evidence.
- [x] Issue analysis governance is applied because this is a workflow-routing, gate, and claim-boundary change.

## Issue Analysis Governance

- [x] Classify the problem as workflow gap, acceptance gap, evidence-governance gap, and claim-boundary gap.
- [x] Map affected gates: Requirement Initialization, Advance routing, Visual Diff Hard Gate, implementation completion, promotion readiness, baseline sync, and archive readiness.
- [x] Record observed evidence from recent generator capability changes where implementation, promotion, probe, and baseline-sync claims had to be manually separated.
- [x] Record allowed claims and forbidden claims for the governance change before marking it complete.
- [x] Confirm durable updates are routed to OpenSpec specs/templates, GSD execution artifacts, Agent Fabric structural checks, and architecture docs without moving business correctness into Agent Fabric.

## Characterize

- [x] Review current workflow sources: `agent-workflow/policies.json`, `agent-workflow/agents.json`, `agent-workflow/phase-wrappers.json`, `agent-workflow/templates/`, `.planning/ROADMAP.md`, and active runtime instruction files.
- [x] Review current generator governance sources: `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `openspec/specs/generator-capability-selection/spec.md`.
- [x] Identify where generator capability changes currently lack a mandatory work-mode field.
- [x] Record any `unclassified-work-mode` ambiguity and whether it blocks implementation.

## Select

- [x] Confirm the four default work modes are `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe`.
- [x] Confirm this change only governs future generator capability work and does not select, implement, promote, or baseline-sync a specific capability.
- [x] Confirm Agent Fabric enforcement, if added, is limited to deterministic structural checks.
- [x] Record alternatives rejected, including continuing with prompt-level caveats only and merging all capability lifecycle actions into one generic mode.

## Contract

- [x] Add or update OpenSpec requirements for generator capability work-mode governance.
- [x] Define mode-specific allowed actions, forbidden actions, forbidden claims, evidence gates, and stop/split conditions.
- [x] Define required template fields for OpenSpec proposal/design/tasks and GSD handoff artifacts.
- [x] Define behavior when a generator capability change lacks a valid mode: block execution or require clarification before `Advance` executes.

## Implementation

- [x] Update project-local workflow policy/config files so generator capability work has a required work-mode contract.
- [x] Update OpenSpec templates so new generator capability changes include a `Generator Capability Work Mode` block.
- [x] Update Agent Fabric handoff/template behavior only if the rule is deterministic and structural.
- [x] Update architecture docs to explain the four modes and their claim boundaries.
- [x] Regenerate runtime instruction files for Codex, Claude, and Gemini after workflow source changes.
- [x] Do not edit `packages/**`, generated output, accepted baselines, screenshots, provider source artifacts, or experiment evidence.

## Verification

- [x] Run `openspec validate add-generator-capability-work-mode-governance --strict`.
- [x] Run `openspec validate --all --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check` after any workflow registry, policy, or template changes.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**`, generated page output, accepted baseline, screenshot, provider artifact, or experiment evidence file changed.

## Architecture Drift Check

- [x] Confirm the mode contract strengthens Requirement Initialization, Advance, Archive, Visual Diff Hard Gate, and issue-analysis governance without redefining OpenSpec, GSD, or Agent Fabric ownership.
- [x] Confirm `project-generator` roadmap and architecture docs can use the mode model to decide next work without requiring repeated prompt caveats.
- [x] Confirm implementation completion remains separate from promotion, baseline-sync, and stable mismatch-reduction claims.
- [x] Confirm archived changes remain historical evidence and are not rewritten.
