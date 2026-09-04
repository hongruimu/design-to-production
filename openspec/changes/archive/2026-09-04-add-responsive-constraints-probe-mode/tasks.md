# Tasks: add-responsive-constraints-probe-mode

## Change Guardrails

- [x] Confirm this change is a probe intervention mode only and does not modify `packages/project-generator/**` default behavior.
- [x] Confirm accepted evidence, accepted generated source, baseline manifests, and promoted specs remain untouched.
- [x] Confirm the active probe batch consumes the result as candidate-ranking evidence only.
- [x] Confirm Visual Diff Hard Gate is required before any Responsive ranking claim.
- [x] Apply issue-analysis governance to unsupported intervention mode, source drift attribution, and evidence sufficiency.

## Issue Analysis Governance

- [x] Classify evidence sufficiency, capability effect attribution, gate bypass risk, and any execution blocker.
- [x] Map issues to Visual Diff Hard Gate, source diff classification, candidate ranking, future implementation selection, and promotion gates.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, verification evidence, allowed claims, and forbidden claims.
- [x] Route durable updates to OpenSpec, GSD, Agent Fabric, architecture docs, or inline response as appropriate.

## Decision Governance

- [x] Confirm the candidate maps to Responsive constraints, breakpoints, and container behavior.
- [x] Confirm open high-impact `unclassified` findings block Responsive ranking until classified, scoped out, or resolved by evidence.
- [x] Confirm implementation success and capability promotion remain separate decisions.
- [x] Confirm this change does not hard-code Responsive as the selected capability.

## Characterize

- [x] Inspect the Responsive candidate manifest and current `unsupported-intervention-mode` report from `run-first-governed-capability-discovery-probe-batch`.
- [x] Identify the generated responsive source file that can be modified inside the isolated generated project root.
- [x] Record kill criteria for missing source file, unsafe path, non-responsive drift, dependency failure, missing visual diff, or multi-viewport ambiguity.

## Select

- [x] Select the smallest deterministic responsive-only intervention.
- [x] Reject broad typography, layout-stack, asset, dependency, or semantic component rewrites for this change.
- [x] Confirm Typography and Layout modes remain unchanged.

## Contract

- [x] Update runner contract for `responsive-constraints-probe`.
- [x] Define report fields for applied intervention, changed files, source diff classification, allowed claims, and forbidden claims.
- [x] Validate OpenSpec with `openspec validate add-responsive-constraints-probe-mode --strict`.

## Implementation

- [x] Add focused delivery-runner module(s) for responsive intervention dispatch; do not grow `index.ts`.
- [x] Add tests for successful responsive intervention, unsafe/missing responsive target, and unsupported mode preservation.
- [x] Implement deterministic responsive-only source edit inside the generated project root.
- [x] Ensure probe reports classify successful source drift as expected responsive capability drift.

## Verification

- [x] Run targeted governed probe runner tests.
- [x] Run full delivery-runner tests if implementation touches shared runner behavior.
- [x] Run `npm run probe:governed -- --manifest artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/responsive-constraints/experiment-02-generalization-challenge/responsive-constraints-probe-20260904/manifest.json`.
- [x] Record generated project artifact, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, and blockers.
- [x] Update `run-first-governed-capability-discovery-probe-batch` GSD evidence with the Responsive probe result.
- [x] Run `openspec validate add-responsive-constraints-probe-mode --strict`.
- [x] Run `agent-fabric doctor --target .`.
- [x] Run `agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.

## Architecture Drift Check

- [x] Confirm `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, governed probe specs, and active probe batch docs agree that this is probe evidence only.
- [x] Confirm no capability selection, baseline replacement, or promotion claim is introduced.
- [x] Confirm any remaining visual or source blocker is recorded rather than bypassed.
