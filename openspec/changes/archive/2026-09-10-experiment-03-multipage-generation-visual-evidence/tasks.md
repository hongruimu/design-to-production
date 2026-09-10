# Tasks: experiment-03-multipage-generation-visual-evidence

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as required because this change generates browser output.
- [x] Issue analysis governance is applied because this change affects visual evidence sufficiency, generated-output gates, baselines, promotion boundaries, and workflow routing.

## Generator Capability Work Mode

- [x] Declare mode `implementation-iteration` before execution.
- [x] Record why this mode is appropriate and why promotion-readiness, baseline-sync, and discovery-probe are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, visual safety, accepted baseline replacement, stable mismatch reduction, and generator promotion are not collapsed into one claim.
- [x] Stop and split if the work becomes promotion-readiness, baseline-sync, discovery-probe, or broad layout compiler rewrite.

## Issue Analysis Governance

- [x] Classify non-trivial issues with problem type and affected gates before fixes.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Route durable requirement changes to OpenSpec, execution evidence to GSD, and deterministic workflow checks to Agent Fabric if needed.
- [x] Record allowed claims and forbidden claims before marking issues resolved.

## Characterize

- [x] Read archived Experiment 03 source preparation and Design IR source-consumption changes.
- [x] Validate `npm run workflow:experiment-03:reuse-source`.
- [x] Validate `npm run workflow:experiment-03:consume-source`.
- [x] Inspect current Experiment 03 workflow and current delivery-runner/project-generator/verification-loop seams.
- [x] Inventory all configured Experiment 03 routes and page/viewport visual targets.
- [x] Record current unsupported or `unclassified` Design IR, Design System, route, responsive, or generated-output facts.

## Select

- [x] Select the smallest safe Experiment 03 multi-page generation/evidence slice.
- [x] Decide whether current generator can cover all configured routes/viewports or must report blockers.
- [x] Reject accepted baseline updates in this change.
- [x] Reject stable mismatch-reduction, generator-promotion, and global improvement claims in this change.
- [x] Reject hand-edited generated business code as the completion path.
- [x] If package TypeScript changes are needed, select focused module files instead of expanding `index.ts`.

## Contract

- [x] Define Experiment 03 generated-output command contract.
- [x] Define generated project artifact and source manifest paths.
- [x] Define route coverage and page × viewport evidence report schema.
- [x] Define Visual Diff Hard Gate evidence fields for every configured target.
- [x] Define generated-source drift classification output.
- [x] Define allowed and forbidden claims.
- [x] Define fail-closed behavior for missing source artifacts, Design IR artifacts, build/run failures, missing screenshots, missing visual diffs, above-threshold mismatch, or unclassified high-impact drift.

## Implementation

- [x] Add Experiment 03 multi-page generation workflow behavior after source preparation and Design IR source consumption are ready.
- [x] Generate a runnable multi-page project for the configured Synkra routes or record explicit blockers.
- [x] Preserve deterministic generated runtime dependencies.
- [x] Capture browser-rendered screenshots for every configured page/viewport target.
- [x] Resolve target screenshots from provider-backed source artifacts.
- [x] Produce visual diff or mismatch reports for every configured page/viewport target.
- [x] Write machine-readable generated-output evidence and visual matrix reports.
- [x] Record Design System/reuse evidence and unresolved `unclassified` findings.
- [x] Classify generated-source drift.
- [x] Keep accepted baselines unchanged.

## Verification

- [x] Run `npm run workflow:experiment-03:reuse-source`.
- [x] Run `npm run workflow:experiment-03:consume-source`.
- [x] Run the Experiment 03 multi-page generation/evidence command added by this change.
- [x] Verify generated project artifacts and generated source manifest exist.
- [x] Verify build evidence exists and passes.
- [x] Verify browser render evidence exists for every configured route.
- [x] Verify target screenshots, generated screenshots, visual diff/mismatch reports, thresholds, viewports, commands, timestamps, and results exist for all configured page/viewport targets.
- [x] Verify Visual Diff Hard Gate passes for all required targets before handoff completion. Final integrated run `experiment-03-2026-09-10T03:08:04.014Z` passes 14/14 targets in `generation-visual-evidence-report.json`.
- [x] Verify generated-source drift classification exists and has no blocking unclassified drift.
- [x] Verify Design System/reuse evidence is recorded separately from page visual mismatch.
- [x] Run `npx openspec validate experiment-03-multipage-generation-visual-evidence --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no accepted baselines changed.
- [x] Verify no stable mismatch reduction, generator promotion, global improvement, or final Experiment 03 acceptance claim is made.

## Architecture Drift Check

- [x] Confirm Experiment 03 remains a Design System + multi-page generation benchmark.
- [x] Confirm source/Design IR artifacts are consumed as inputs, not treated as generated-output baselines.
- [x] Confirm Visual Diff Hard Gate is required and satisfied before handoff completion. Final integrated run passes 14/14 targets and keeps promotion/baseline/stable-improvement claims out of scope.
- [x] Confirm accepted baseline replacement is deferred to a separate explicit baseline-sync change.
- [x] Confirm generator capability promotion is deferred to a separate promotion-readiness change.
- [x] Update architecture docs only if implementation reveals durable generation, evidence, or workflow contract drift.
