# Tasks: sync-font-metrics-baseline-with-explicit-drift-decision

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated.
- [x] This change does not create a second interpretation of the same fact.
- [x] Forbidden behavior has tests, evidence gates, or explicit N/A reasons.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant.
- [x] Completion claims are backed by fresh verification evidence.
- [x] Visual Diff Hard Gate is required before any accepted baseline, screenshot, generated-source, or evidence artifact is replaced.
- [x] Issue analysis governance is applied because this change affects generated-source drift, baseline-sync, accepted baseline replacement, promotion boundaries, and evidence sufficiency.

## Generator Capability Work Mode

- [x] Declare mode as `baseline-sync`.
- [x] Record why `implementation-iteration`, `promotion-readiness`, and `discovery-probe` are excluded from this change.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify accepted baseline replacement, promotion readiness, implementation completion, and stable mismatch reduction are not collapsed into one claim.
- [x] If execution needs `packages/**` business code changes, default generator behavior changes, or broad semantic drift policy changes, stop and split.

## Characterize

- [x] Read archived `sync-font-metrics-baseline-from-replay-candidates` decision and verification evidence.
- [x] Read archived `add-font-metrics-only-baseline-candidate-replay-seam` evidence and candidate replay reports.
- [x] Read archived `add-font-metrics-baseline-sync-drift-decision-path` implementation evidence and specs.
- [x] Identify candidate run ids, experiment ids, generation profile, generated-source roots, accepted roots, and available visual/dependency evidence.
- [x] Identify whether any provider-token, network, or user-only command is required before baseline-sync can continue.
- [x] Record open `unclassified`, unrelated semantic drift, dependency instability, or stale evidence blockers.

## Select

- [x] Select the exact candidate(s) and accepted artifact scope to evaluate.
- [x] Select one outcome per candidate: `accept`, `reject`, or `split-investigation`.
- [x] Reject manual accepted artifact copying as an implementation shortcut.
- [x] Reject global reclassification of `semantic-output-drift` as non-blocking.
- [x] Record stop/split conditions before any accepted artifact mutation.

## Contract

- [x] Define or cite each `generated-source-baseline-sync-drift-decision.json` path used by the official update path.
- [x] Define exact accepted artifact scope: generated source, visual baseline, screenshots, manifests, and evidence records.
- [x] Define required Visual Diff Hard Gate, dependency determinism, generated-source drift decision, and official update eligibility evidence.
- [x] Define rollback or reject behavior when any gate fails.
- [x] Update OpenSpec specs for Font Metrics baseline-sync and generated-source drift normalization.

## Baseline Sync Execution

- [x] Run or inspect official baseline-sync/update commands for the selected candidate(s).
- [x] If provider credentials or token-only commands are required, stop and provide exact commands for the user to run.
- [x] Verify candidate evaluation consumes the explicit drift decision seam and reports baseline update eligibility accurately.
- [x] Update accepted baseline artifacts only if every required gate passes and accepted scope is exact.
- [x] If any gate fails, leave accepted artifacts unchanged and record `reject` or `split-investigation` with blockers.
- [x] Do not modify `packages/**` business code.

## Verification

- [x] Run official baseline update/evaluation verification for the selected candidate(s).
- [x] Record generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing/failing result.
- [x] Record dependency determinism evidence and generated-source comparator/decision evidence.
- [x] Record exact accepted artifact diff or prove no accepted artifacts changed for `reject`/`split-investigation`.
- [x] Run `npx openspec validate sync-font-metrics-baseline-with-explicit-drift-decision --strict`.
- [x] Run `npx openspec validate --all --strict`.
- [x] Run `npx agent-fabric doctor --target .`.
- [x] Run `npx agent-fabric generate --target . --runtime all --check`.
- [x] Run `git diff --check`.
- [x] Verify no `packages/**` business code changed.

## Architecture Drift Check

- [x] Confirm the result aligns with `docs/architecture/project-generator-system-roadmap.md` Next OpenSpec Candidate.
- [x] Confirm the result aligns with `docs/architecture/project-generator-capability-system-adversarial-review.md` capability lifecycle constraints.
- [x] Confirm the result aligns with `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md` baseline-sync boundaries.
- [x] Confirm the result does not claim promotion, stable mismatch reduction, holdout readiness, or global generator improvement.
- [x] Confirm next work is concrete and mode-specific.
