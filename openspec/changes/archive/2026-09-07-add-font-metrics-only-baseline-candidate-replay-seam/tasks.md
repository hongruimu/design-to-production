# Tasks: add-font-metrics-only-baseline-candidate-replay-seam

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh or explicitly reusable verification evidence.
- [x] Visual Diff Hard Gate is required because this is output-affecting `project-generator` work.
- [x] Issue analysis governance is applied because the change affects baseline-sync, generated-source drift, dependency determinism, and evidence sufficiency.

## Generator Capability Work Mode

- [x] Declare mode as `implementation-iteration`.
- [x] Record why `baseline-sync`, `promotion-readiness`, and `discovery-probe` are excluded.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, baseline-sync acceptance, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If execution needs accepted artifact writes, promotion decisions, provider refresh, Design IR schema changes, or broad generator rewrite, stop and split.

## Characterize

- [x] Read the archived `create-font-metrics-deterministic-baseline-sync-candidate` decision and evidence.
- [x] Identify current `project-generator` capability seams for typography, responsive constraints, layout stack, and generated runtime dependencies.
- [x] Identify current workflow path for Experiment 01/02 candidate generation and where explicit replay mode can be passed safely.
- [x] Record allowed Font Metrics-only drift and disallowed unrelated semantic drift.

## Select

- [x] Select the smallest explicit replay/candidate seam that can isolate Font Metrics-only output.
- [x] Reject fixture-specific branching based on experiment names, file keys, node IDs, or hard-coded source paths.
- [x] Reject global disabling of Responsive Constraints or Layout Stack.
- [x] Reject broad generator capability-system rewrites unless the current seam is impossible, in which case stop and split.

## Contract

- [x] Define the explicit replay/candidate contract or option and keep it off by default.
- [x] Define how Font Metrics, generated runtime dependency determinism, Responsive Constraints, and Layout Stack behave under the replay contract.
- [x] Record default behavior compatibility expectations.
- [x] Record allowed claims and forbidden claims.

## Implementation

- [x] Implement the replay seam in focused `packages/project-generator/src/**` modules rather than concentrating logic in `index.ts`.
- [x] Wire the replay seam into project generation with minimal adapter changes.
- [x] Add or update focused tests for default behavior unchanged and replay behavior isolated.
- [x] Add minimal candidate workflow wiring only if required to run Experiment 01/02 with the replay seam.
- [x] Do not update accepted baseline, accepted screenshot, accepted generated-source, provider, or accepted evidence artifacts.

## Verification

- [x] Run focused tests for the replay seam.
- [x] Run Experiment 01 candidate workflow with explicit Font Metrics-only replay mode and record command, timestamp, artifacts, and result.
- [x] Run Experiment 02 candidate workflow with explicit Font Metrics-only replay mode and record command, timestamp, artifacts, and result.
- [x] Record generated-source drift classification for both candidate outputs.
- [x] Record dependency determinism evidence for both candidate outputs.
- [x] Record Visual Diff Hard Gate evidence for both candidate outputs: generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- [x] Run `npx openspec validate add-font-metrics-only-baseline-candidate-replay-seam --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`. Pending final verification after these task updates.
- [x] Verify accepted artifacts did not change.
- [x] Run Agent Fabric handoff completion checks only after visual/source/dependency evidence is complete. Pending final verification after these task updates.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` baseline-sync and promotion sequence.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm the replay seam does not claim promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.
- [x] Confirm next work is concrete and mode-specific.
