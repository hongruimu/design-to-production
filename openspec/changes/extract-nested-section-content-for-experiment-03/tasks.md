# Tasks: extract-nested-section-content-for-experiment-03

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as required because this change affects generated output.
- [x] Issue analysis governance is applied because this change affects visual evidence sufficiency, generated-output gates, and capability selection.

## Generator Capability Work Mode

- [x] Declare mode `implementation-iteration` before execution.
- [x] Record why this mode is appropriate and why promotion-readiness, baseline-sync, and discovery-probe are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If the mode becomes ambiguous or mixed, stop before execution and split or clarify the change.

## Issue Analysis Governance

- [x] Classify non-trivial issues with one or more problem types, or record that no trigger occurred.
- [x] Map each non-trivial issue to affected gates, including safety, delta, capability effect, baseline sync, promotion, archive, or workflow routing when relevant.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to the right owner: OpenSpec, GSD, Agent Fabric, architecture docs, or inline response.

## Characterize

- [x] Read `.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md`.
- [x] Record the current Experiment 03 visual matrix baseline from `generation-visual-evidence-report.json`.
- [x] Record current Design IR coverage baseline: text counts, button-like content counts, asset counts, section counts, and ambiguous section counts per page/viewport.
- [x] Inspect `packages/design-understanding/**` and `packages/project-generator/**` seams before implementation.
- [x] Identify unsupported nested content cases and keep them classified or `unclassified`.

## Select

- [x] Confirm nested visible text/button-like extraction is the smallest safe implementation slice.
- [x] Reject broad layout compiler rewrite, full Design System compiler, accepted baseline update, promotion-readiness, and discovery-probe work from this change.
- [x] Define stop/split conditions for asset rendering, duplicated content, unsupported component semantics, and layout rewrites.
- [x] If package TypeScript changes are needed, split focused module files instead of expanding `index.ts`.

## Contract

- [x] Define section-local nested content fields in Design IR-compatible structures.
- [x] Define extraction rules for visible text-like and button-like descendants from Figma node subtrees.
- [x] Define deterministic dedupe and ordering rules.
- [x] Define generator fallback rendering behavior and legacy fallback compatibility.
- [x] Define content coverage evidence fields and visual delta evidence fields.
- [x] Define allowed and forbidden claims.

## Implementation

- [x] Add focused nested-content extraction logic under `packages/design-understanding/**`.
- [x] Wire nested-content extraction into Design IR creation without breaking existing fields.
- [x] Add focused nested-content rendering logic under `packages/project-generator/**`.
- [x] Wire rendering into the existing project-generator fallback path without broad layout compiler rewrite.
- [x] Update Experiment 03 workflow/reporting only as needed to record content coverage and visual delta.
- [x] Preserve legacy fallback behavior for pages without nested content.
- [x] Keep accepted baselines unchanged.

## Verification

- [x] Run focused tests or fixture checks for nested content extraction.
- [x] Run focused tests or generated-source checks for nested content rendering.
- [x] Run `npm run workflow:experiment-03:consume-source`.
- [x] Run `npm run workflow:experiment-03:generate-visual-evidence`.
- [x] Verify Experiment 03 Design IR content coverage improves versus the current baseline.
- [x] Verify generated Synkra routes render recovered text/button-like content without hand-edited generated page code.
- [x] Verify target screenshots, generated screenshots, visual diff/mismatch reports, thresholds, viewports, commands, timestamps, and results exist for all 14 configured page/viewport targets.
- [x] Record visual delta against current blocked evidence; if Visual Diff Hard Gate still fails, report `effect-evidence-required` and do not archive as completed.
- [x] Verify generated-source drift classification exists and has no blocking unclassified drift.
- [x] Run `npx openspec validate extract-nested-section-content-for-experiment-03 --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no accepted baselines changed.
- [x] Verify no stable mismatch reduction, generator promotion, global improvement, or final Experiment 03 acceptance claim is made.

## Architecture Drift Check

- [x] Confirm the change strengthens the authoritative Design IR contract instead of bypassing it with screenshots or hand edits.
- [x] Confirm the generator seam remains deterministic and fallback-compatible.
- [x] Confirm Experiment 03 remains a Design System + multi-page benchmark.
- [x] Confirm Visual Diff Hard Gate remains required for output-affecting work.
- [x] Confirm accepted baseline replacement and promotion are deferred to separate explicit changes.
- [x] Update architecture docs only if implementation establishes a durable nested-content contract.
