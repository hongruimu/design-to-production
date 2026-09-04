# Tasks: add-issue-analysis-governance-protocol

## Change Guardrails

- [x] 0.1 Confirm this change is workflow governance only and does not modify `packages/**` business code.
- [x] 0.2 Confirm OpenSpec owns durable protocol requirements, GSD owns execution-time records, architecture docs own long-term principles, and Agent Fabric owns only deterministic structural checks.
- [x] 0.3 Confirm Visual Diff Hard Gate is `not-applicable` because generated page output cannot change.
- [x] 0.4 Confirm the protocol is tiered and does not force heavyweight analysis for trivial issues.

## Characterize

- [x] 1.1 Review current `AGENTS.md`, `agent-workflow/policies.json`, `.planning/phases/_template/VERIFICATION.md`, `.planning/phases/_template/SUMMARY.md`, OpenSpec templates, and relevant architecture docs for existing issue-analysis language.
- [x] 1.2 Record the current gap: issue review exists informally, but no durable trigger, taxonomy, gate mapping, or claim-boundary protocol exists for non-trivial problems.
- [x] 1.3 Identify at least one concrete prior example, such as Visual Diff Hard Gate safety versus improvement confusion, without rewriting archived evidence.

## Select

- [x] 2.1 Select the minimum local governance slice: templates, policies, runtime instructions, and docs only.
- [x] 2.2 Defer global Agent Fabric enforcement unless a deterministic structural check is clearly required.
- [x] 2.3 Defer business-code, visual-attribution, and generator-scoring changes to separate future changes.

## Contract

- [x] 3.1 Define the trigger conditions for mandatory issue analysis.
- [x] 3.2 Define the multi-label issue taxonomy: `Requirement Gap`, `Acceptance Gap`, `Evidence Gap`, `Architecture Drift`, `Implementation Defect`, `Baseline Drift`, `Workflow Gap`, `External Constraint`, and `Unclassified`.
- [x] 3.3 Define affected gate mapping, including safety, delta, capability effect, baseline sync, promotion, archive, and workflow routing gates.
- [x] 3.4 Define the standard issue-analysis block with `Problem`, `Problem Type`, `Affected Gate`, `Evidence Observed`, `First-Principles Impact`, `Root Cause`, `Adversarial Objections`, `Decision`, `Minimal Fix`, `Durable Fix`, `Verification Evidence`, `Allowed Claims`, and `Forbidden Claims`.
- [x] 3.5 Define routing rules for when the issue belongs in OpenSpec, GSD, Agent Fabric, architecture docs, or inline response only.

## Implementation

- [x] 4.1 Update project-local workflow policy or runtime instructions so agents apply the protocol before fixing non-trivial issues.
- [x] 4.2 Update GSD phase templates so execution-time issues have a stable place to record issue analysis when needed.
- [x] 4.3 Update OpenSpec change templates so requirements or acceptance gaps can be captured without mixing them into implementation evidence.
- [x] 4.4 Add or update a concise workflow/architecture doc if templates alone are insufficient to explain the protocol.
- [x] 4.5 Regenerate runtime instructions from `agent-workflow/agents.json` if generated files are affected.

## Verification

- [x] 5.1 Run `openspec validate add-issue-analysis-governance-protocol --strict`.
- [x] 5.2 Run `node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .`.
- [x] 5.3 Run `node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check` after any workflow registry or template changes.
- [x] 5.4 Run `git diff --check`.
- [x] 5.5 Verify no experiment evidence, accepted baselines, screenshots, or generated page artifacts were changed.

## Architecture Drift Check

- [x] 6.1 Confirm the protocol strengthens existing Advance/Archive workflows without redefining OpenSpec, GSD, or Agent Fabric ownership.
- [x] 6.2 Confirm the protocol preserves the distinction between issue analysis governance and business feature changes.
- [x] 6.3 Confirm future generator changes can use the protocol to distinguish visual safety, visual delta, capability effect, baseline sync, promotion, allowed claims, and forbidden claims.
