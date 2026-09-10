# Tasks: add-experiment-03-section-visual-region-fallback

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual diff hard gate is classified as required or not-applicable; if required, skipped or follow-up visual diff evidence blocks completion.
- [x] Issue analysis governance is applied when non-trivial issues affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency; otherwise record `N/A + reason`.

## Generator Capability Work Mode

- [x] Declare mode as `implementation-iteration` before execution.
- [x] Record why `promotion-readiness`, `baseline-sync`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If the mode becomes ambiguous or mixed, stop before execution and split or clarify the change. N/A: mode remained `implementation-iteration`.

## Issue Analysis Governance

- [x] Classify the current blocker as Visual Diff Gate Blocker, Evidence Gap, Capability Direction Risk, and Source Completeness Gap unless new evidence changes the classification.
- [x] Map affected gates: Visual Diff Hard Gate, Capability Effect Gate, Archive Gate, and Workflow Routing Gate.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence in the GSD phase artifacts.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to OpenSpec/specs or architecture docs only when this change establishes durable behavior beyond Experiment 03.

## Decision Governance

- [x] Record consumed decision context from `attribute-experiment-03-residual-mismatch-after-nested-content`.
- [x] Map candidate capability to source completeness / component recognition / section structure problem-space category, with unresolved internals kept as `unclassified`.
- [x] Confirm open high-impact `unclassified` findings block promotion claims.
- [x] Confirm implementation success and capability promotion are evaluated separately.
- [x] Confirm the change does not hard-code a prior decision as a universal prerequisite.

## Characterize

- [x] Read `.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md`.
- [x] Record the current Experiment 03 visual matrix from `generation-visual-evidence-report.json`.
- [x] Inspect Design IR pages and identify high-residual empty/sparse section candidates.
- [x] Inspect available source artifacts and rendered target screenshots for section-level visual evidence feasibility.
- [x] Record blockers if provider token-backed section renders or unavailable artifacts are required.

## Select

- [x] Select the smallest set of high-residual empty/sparse sections for the first fallback slice.
- [x] Reject full-page screenshot substitution, broad component compiler, broad layout compiler rewrite, accepted baseline update, promotion-readiness, and discovery-probe work from this change.
- [x] Define stop/split conditions for missing visual region artifacts, provider credentials, unsupported responsive mapping, semantic hiding, and unrelated source drift.
- [x] If package TypeScript changes are needed, split focused module files instead of expanding `index.ts`.

## Contract

- [x] Define visual-region fallback records with provenance, bounds, artifact path/hash, confidence, fallback reason, semantic status, and unresolved `unclassified` fields.
- [x] Define eligibility rules for empty/sparse sections.
- [x] Define deterministic rendering rules and legacy fallback compatibility.
- [x] Define evidence report fields for fallback coverage and visual delta.
- [x] Update OpenSpec delta specs for Experiment 03 and Design IR generation quality.

## Implementation

- [x] Add focused visual-region fallback creation or validation logic under `packages/design-understanding/**` if Design IR enrichment is required.
- [x] Add focused visual-region fallback rendering logic under `packages/project-generator/**` if generated output changes are required.
- [x] Add focused transparent-baseline masking under `packages/verification-loop/**` so fully transparent provider canvas pixels do not count as opaque design mismatch.
- [x] Wire fallback through existing workflow/reporting only as needed to record fallback coverage and visual delta.
- [x] Preserve legacy fallback behavior when no visual-region facts exist.
- [x] Keep accepted baselines, accepted screenshots, accepted generated source, and provider credentials unchanged.

## Verification

- [x] Run focused tests or fixture checks for fallback record creation/validation.
- [x] Run focused tests or generated-source checks for fallback rendering behavior.
- [x] Run focused verification-loop tests for transparent baseline masking and evidence fields.
- [x] Run `npm run workflow:experiment-03:consume-source` if Design IR/source evidence changes.
- [x] Run `npm run workflow:experiment-03:generate-visual-evidence`.
- [x] Verify selected fallback regions are traceable to source node/page/viewport evidence.
- [x] Verify generated Synkra routes render fallback regions without hand-edited generated page code.
- [x] Verify target screenshots, generated screenshots, visual diff/mismatch reports, thresholds, viewports, commands, timestamps, and results exist for all 14 configured page/viewport targets.
- [x] Record visual delta against the current blocked evidence; if Visual Diff Hard Gate still fails, report the exact safe delivery status and do not claim promotion, baseline replacement, or stable mismatch reduction.
- [x] Verify generated-source drift classification exists and has no blocking unrelated semantic or high-impact `unclassified` drift.
- [x] Run `npx openspec validate add-experiment-03-section-visual-region-fallback --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no accepted baselines changed.
- [x] Verify no stable mismatch reduction, generator promotion, global improvement, or final Experiment 03 acceptance claim is made.

## Architecture Drift Check

- [x] Confirm the change strengthens the authoritative Design IR contract instead of bypassing it with full-page screenshots or hand edits.
- [x] Confirm the generator seam remains deterministic and fallback-compatible.
- [x] Confirm Experiment 03 remains a Design System + multi-page benchmark.
- [x] Confirm Visual Diff Hard Gate remains required for output-affecting work.
- [x] Confirm accepted baseline replacement and promotion are deferred to separate explicit changes.
- [x] Update architecture docs only if implementation establishes a durable visual-region fallback contract beyond Experiment 03.
