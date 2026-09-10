# Tasks: attribute-experiment-03-residual-mismatch-after-nested-content

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is classified as not-applicable for this planning-only change, while consumed visual evidence remains mandatory.
- [x] Issue analysis governance is applied because this change affects visual evidence sufficiency, generated-output gates, and capability selection.

## Generator Capability Work Mode

- [x] Declare mode `promotion-readiness` before execution.
- [x] Record why this mode is appropriate and why implementation-iteration, baseline-sync, and discovery-probe are excluded.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If the mode becomes ambiguous or mixed, stop before execution and split or clarify the change.

## Issue Analysis Governance

- [x] Classify the residual mismatch issue with one or more problem types.
- [x] Map the issue to affected gates, including Visual Diff Hard Gate, Capability Effect Gate, Archive Gate, and Workflow Routing Gate.
- [x] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to the right owner: OpenSpec, GSD, Agent Fabric, architecture docs, or inline response.

## Characterize

- [x] Read `.planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md` and `SUMMARY.md`.
- [x] Read `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`.
- [x] Inventory all 14 visual targets: page id, viewport, mismatch ratio, threshold, status, target screenshot path, generated screenshot path, diff path, and visual report path.
- [x] Inventory refreshed content coverage: direct text nodes, nested text, nested button-like entries, sections with nested content, and remaining sparse sections.
- [x] Confirm artifact freshness and detect stale/missing/mixed-run evidence before scoring.

## Select

- [x] Define candidate buckets: remaining text extraction, component recognition/section structure, section classification, asset/vector rendering, layout composition, responsive behavior, source artifact completeness, and `unclassified`.
- [x] Score candidates using visual impact, recurrence across pages/viewports, observability, Design IR readiness, implementation locality, cross-design relevance, and migration safety.
- [x] Review high-impact `unclassified` findings and decide whether they block selection.
- [x] Choose exactly one outcome: `select-for-implementation`, `more-evidence-required`, `split-upstream-downstream`, `reject-candidates`, or `kill-candidate`.

## Contract

- [x] Record the attribution method, assumptions, limitations, and why it does not replace Visual Diff Hard Gate.
- [x] Record selected or rejected candidate decision with evidence references.
- [x] Record follow-up implementation requirements if a capability/source-understanding slice is selected.
- [x] Record allowed claims and forbidden claims, including no promotion, no stable mismatch reduction, no accepted baseline replacement, and no final Experiment 03 acceptance.

## Implementation

- [x] Update planning/GSD attribution artifacts only.
- [x] Do not edit `packages/**` business code.
- [x] Do not modify generated project source as implementation output.
- [x] Do not modify screenshots, accepted evidence, accepted baselines, provider source artifacts, or probe outputs.

## Verification

- [x] Run `npx openspec validate attribute-experiment-03-residual-mismatch-after-nested-content --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**` files changed in this change.
- [x] Record verification evidence in GSD phase artifacts.

## Architecture Drift Check

- [x] Confirm the decision follows `docs/architecture/project-generator-system-roadmap.md`.
- [x] Confirm the candidate scoring follows `docs/architecture/project-generator-capability-system-adversarial-review.md` where applicable.
- [x] Confirm Experiment 03 remains a Design System + multi-page benchmark.
- [x] Confirm this decision cannot satisfy future output-affecting implementation Visual Diff Hard Gate evidence by itself.
- [x] Confirm OpenSpec, GSD, ROADMAP, STATE, and Agent Fabric generated runtime files remain synchronized.
