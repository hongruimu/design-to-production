# Tasks: assess-experiment-03-post-pass-fallback-reliance-and-next-capability

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; verify OpenSpec owns the requirement, GSD owns execution evidence, and Agent Fabric owns handoff/drift checks.
- [x] This change does not create a second interpretation of the same fact; verify final visual pass, fallback reliance, and allowed claims cite the archived Experiment 03 report paths.
- [x] Forbidden behavior has an explicit N/A reason or evidence check: no `packages/**`, generated-output, provider-source, accepted-baseline, threshold, or screenshot updates are allowed.
- [x] Affected templates, policies, docs, and current project replay were checked when relevant; verify `agent-workflow/policies.json`, `.planning/STATE.md`, `.planning/ROADMAP.md`, and architecture roadmap alignment.
- [x] Completion claims are backed by fresh verification evidence from this assessment plus cited archived Experiment 03 reports.
- [x] Visual diff hard gate is classified as not-applicable for this non-output change; verify archived visual evidence is consumed but not replaced or reinterpreted as new output evidence.
- [x] Issue analysis governance is applied because this change affects evidence sufficiency, claim boundaries, roadmap status, and next capability selection.

## Generator Capability Work Mode

- [x] Declare exactly one mode: `promotion-readiness`, because this change evaluates archived evidence and next readiness/outcome without implementation, baseline sync, or discovery probes.
- [x] Record why `implementation-iteration`, `baseline-sync`, and `discovery-probe` are excluded and verify no mixed-mode work is included.
- [x] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions in the GSD assessment.
- [x] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [x] If the assessment selects code work, stop at a next-change recommendation instead of implementing it in this change.

## Issue Analysis Governance

- [x] Classify the issue as evidence sufficiency / claim-boundary risk / roadmap status drift and map it to Visual Diff Hard Gate interpretation, generator work mode governance, Experiment 03 closure, and next capability selection.
- [x] Record observed evidence: final `visual-evidence-passed` report path, run id, 14/14 visual matrix, 103/110 visual-region fallback count, semantic/nested content counts, and relevant archived change paths.
- [x] Record root cause or `Unclassified`: distinguish between source-backed fallback success, missing semantic extraction, component recognition gaps, asset/vector gaps, layout composition gaps, and unresolved unknowns.
- [x] Record adversarial objections, decision, minimal fix, durable fix, and verification evidence in the phase assessment.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to OpenSpec, GSD phase artifacts, architecture roadmap, and Agent Fabric checks only when each owner is the correct source of truth.

## Decision Governance

- [x] Confirm `proposal.md#decision-context` records the consumed Experiment 03 evidence and does not claim generator implementation, mismatch improvement, promotion, or baseline replacement.
- [x] Map the selected next candidate, if any, to the thirteen generator problem-space categories or leave it `unclassified` with a blocking/non-blocking rationale.
- [x] Ensure high-impact `unclassified` findings block promotion claims until classified, scoped out, or resolved by evidence.
- [x] Evaluate Experiment 03 visual-evidence completion and generator capability promotion separately.
- [x] Verify the change does not hard-code Experiment 03 visual-region fallback as a universal generator strategy.

## Characterize

- [x] Read archived final report `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json` and record run id, status, target count, pass count, thresholds, top mismatch ratios, and blockers.
- [x] Read archived content coverage from the same report and record total sections, visual-region fallback sections, fallback reliance ratio, text nodes, nested content, nested text, nested button-like counts, and per-page/per-viewport counts.
- [x] Read relevant archived phase summaries or reports for source preparation, Design IR source consumption, nested content, post-nested residual attribution, and visual-region fallback; verify paths are cited or missing paths are blockers.
- [x] Identify impacted project boundaries and required reads; verify no protected package scope is silently crossed.
- [x] Record unresolved `unclassified` items or explain why none apply, with blocking rules for high-impact unknowns.

## Select

- [x] Select exactly one outcome from `select-for-implementation`, `promotion-readiness-needed`, `more-evidence-required`, `defer-experiment-03`, `roadmap-close-experiment-03-visual-evidence-only`, or `split-upstream-downstream`.
- [x] If selecting a capability slice, record the smallest safe slice, affected problem-space categories, required Design IR facts, package boundary, expected evidence gates, and why it is not a page-specific fix.
- [x] Record rejected alternatives, including immediate broad generator rewrite, baseline update, capability promotion, and treating visual fallback as semantic generation.
- [x] Confirm stop, split, or re-scope conditions are actionable and verify broader work is explicitly deferred.

## Contract

- [x] Keep the OpenSpec delta spec synchronized with proposal/design/tasks and verify it defines the post-pass assessment behavior in `experiment-03-synkra-design-system-multipage`.
- [x] Define the assessment artifact contract: evidence paths, visual pass summary, fallback reliance metrics, semantic coverage metrics, residual buckets, selected outcome, rejected alternatives, allowed claims, forbidden claims, and roadmap recommendation.
- [x] Record compatibility, migration, unsupported, degraded, and legacy behavior: no runtime migration; existing artifacts consumed read-only; missing evidence fails closed.
- [x] Run `openspec validate assess-experiment-03-post-pass-fallback-reliance-and-next-capability --strict` and record the result.

## Implementation

- [x] Create the GSD phase assessment evidence, preferably `.planning/phases/assess-experiment-03-post-pass-fallback-reliance-and-next-capability/POST_PASS_FALLBACK_RELIANCE.md`, and verify it satisfies the data contract.
- [x] Update `.planning/ROADMAP.md` only to reconcile Experiment 03 top-level visual-evidence scope and the selected next safe roadmap item; verify it does not over-claim final acceptance.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` only if the next architecture candidate changes; verify accepted drift is recorded if no architecture update is needed.
- [x] Do not edit `packages/**`, generated app files, provider artifacts, screenshots, diffs, accepted baselines, or thresholds; verify with `git diff --name-only`.

## Verification

- [x] Run `openspec status --change assess-experiment-03-post-pass-fallback-reliance-and-next-capability` and verify all required artifacts are present.
- [x] Run `openspec validate assess-experiment-03-post-pass-fallback-reliance-and-next-capability --strict` and capture the passing result.
- [x] Run Agent Fabric handoff ready/complete checks during Advance after the assessment exists and capture results.
- [x] Run `agent-fabric doctor --target .` and `agent-fabric generate --target . --runtime all --check` and capture results.
- [x] Verify generated artifacts have no runtime drift, or record exact accepted drift and follow-up.
- [x] Verify no visual diff rerun is required because the change is non-output-affecting; archived visual evidence path is cited instead.
- [x] Record evidence in planning verification and verify it supports only allowed completion claims.

## Architecture Drift Check

- [x] Confirm the assessment still matches `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, and `docs/architecture/project-generator-capability-system-adversarial-review.md`, or update the docs.
- [x] Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`, or regenerate all runtime instructions.
- [x] Confirm OpenSpec specs, GSD evidence, roadmap, docs, and baseline policy are synchronized, or record accepted drift with follow-up.
- [x] Confirm effect drift is absent: no output-affecting generator claims are made, and archived visual evidence is not used to claim stable mismatch reduction or promotion.
- [x] Confirm skipped checks include a reason and no skipped check replaces required evidence.
