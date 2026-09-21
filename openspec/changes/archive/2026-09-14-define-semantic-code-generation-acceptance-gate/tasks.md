# Tasks: define-semantic-code-generation-acceptance-gate

## Change Guardrails

- [x] Source-of-truth ownership is unchanged or explicitly updated; verify OpenSpec owns gate requirements, GSD owns execution evidence, architecture docs own durable direction, and Agent Fabric owns structural checks only.
- [x] This change does not create a second interpretation of visual success; verify Visual Diff Gate is necessary but insufficient for semantic code-generation acceptance.
- [x] Forbidden behavior has an explicit check: no `packages/**`, generated app, provider artifact, accepted baseline, screenshot, diff, threshold, or generated-output mutation.
- [x] Affected templates, policies, docs, and current project replay are checked when relevant; verify no runtime instruction drift is introduced.
- [x] Completion claims are backed by fresh verification evidence from OpenSpec validation, Agent Fabric checks, protected-scope checks, and GSD phase evidence.
- [x] Visual diff hard gate is classified as not-applicable for this non-output change; verify future output-affecting changes must use Visual Diff Gate plus Semantic Coverage Gate plus Raster Fallback Budget.
- [x] Issue analysis governance is applied because this change addresses acceptance/evidence/architecture/workflow gaps.

## Generator Capability Work Mode

- [x] Record mode as `not-applicable` because this is acceptance governance, not a specific implementation-iteration, promotion-readiness, baseline-sync, or discovery-probe change.
- [x] Record why each governed mode is excluded and verify no mixed-mode work is included.
- [x] Record allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [x] Verify implementation completion, semantic acceptance, promotion readiness, accepted baseline replacement, and stable mismatch reduction remain separate claims.
- [x] If implementation or measurement code becomes necessary, stop and split into a later implementation change.

## Issue Analysis Governance

- [x] Classify the issue as Acceptance Gap, Evidence Gap, Architecture Drift, and Workflow Gap.
- [x] Map affected gates: Visual Diff Hard Gate interpretation, Semantic Coverage Gate, Raster Fallback Budget, Capability Effect Gate, Promotion Gate, and Workflow Routing Gate.
- [x] Record observed evidence, including Experiment 03 `103/110` fallback-backed sections and why that is degraded visual pass evidence only.
- [x] Record root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [x] Record allowed claims and forbidden claims before marking the issue resolved.
- [x] Route durable updates to OpenSpec, GSD phase artifacts, architecture docs, and Agent Fabric only when each owner is appropriate.

## Decision Governance

- [x] Confirm `proposal.md#decision-context` records this as a selected acceptance-gate decision, not a generator implementation.
- [x] Map the gate to thirteen-layer problem-space categories and retain fallback-masked semantics as `unclassified` for semantic success.
- [x] Ensure high-impact `unclassified` findings block semantic acceptance and promotion claims until classified, scoped out, or resolved by evidence.
- [x] Verify visual safety, semantic code-generation acceptance, capability effect, promotion, baseline replacement, and final acceptance are evaluated separately.
- [x] Verify the change does not hard-code Experiment 03-specific node ids, page ids, or fallback artifacts as universal rules.

## Characterize

- [x] Read `.planning/phases/assess-experiment-03-post-pass-fallback-reliance-and-next-capability/POST_PASS_FALLBACK_RELIANCE.md` and record why Experiment 03 fallback-heavy visual pass triggers this gate.
- [x] Read `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/verification-loop.md` and identify where visual-vs-semantic acceptance must be clarified.
- [x] Read existing specs for `visual-refinement-loop-contract` and `generator-capability-selection` and verify delta specs align with existing concepts.
- [x] Identify impacted project boundaries and verify no protected package scope is silently crossed.
- [x] Record `unclassified` items or explain why any exact numeric budgets remain intentionally uncalibrated and non-authorizing.

## Select

- [x] Confirm gate-definition is the smallest safe slice before semantic extraction or generator implementation.
- [x] Record alternatives rejected: visual-only gate, total fallback ban, immediate implementation, exact universal budget selection, and broad generator rewrite.
- [x] Confirm the next implementation candidate remains source-understanding-first semantic section/component classification under the new gate.
- [x] Confirm stop, split, or re-scope conditions are actionable.

## Contract

- [x] Finalize OpenSpec delta specs for `semantic-code-generation-acceptance`, `visual-refinement-loop-contract`, and `generator-capability-selection`.
- [x] Define metric contracts for section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster distinction, visual-region fallback ratio, fallback budget, and `unclassified` findings.
- [x] Define evidence fields: numerator, denominator, source artifact path, generated artifact path when available, budget/threshold, command or assessment method, timestamp, result, allowed claims, and forbidden claims.
- [x] Record compatibility: existing visual evidence remains valid as visual evidence but not semantic acceptance unless semantic/raster fields are present.
- [x] Run `openspec validate define-semantic-code-generation-acceptance-gate --strict` and record result.

## Implementation

- [x] Update `docs/architecture/project-generator.md` with the semantic code-generation acceptance model and claim boundaries.
- [x] Update `docs/architecture/project-generator-system-roadmap.md` so the next candidate is governed by Semantic Coverage Gate and Raster Fallback Budget.
- [x] Create GSD evidence documenting the issue analysis, gate decision, and future selection rules.
- [x] Update `.planning/ROADMAP.md` with this change and next-step relationship.
- [x] Do not edit `packages/**`, generated app files, provider artifacts, screenshots, diffs, accepted baselines, or thresholds; verify with `git diff --name-only`.

## Verification

- [x] Run `openspec status --change define-semantic-code-generation-acceptance-gate` and verify all required artifacts are present.
- [x] Run `openspec validate define-semantic-code-generation-acceptance-gate --strict` and capture the passing result.
- [x] Run Agent Fabric handoff ready/complete checks during Advance after GSD evidence exists and capture results.
- [x] Run `agent-fabric doctor --target .` and `agent-fabric generate --target . --runtime all --check` and capture results.
- [x] Verify no package/output/baseline/image artifact changed and record protected-scope check output.
- [x] Record evidence in planning verification and verify it supports only allowed completion claims.

## Architecture Drift Check

- [x] Confirm architecture docs, OpenSpec specs, GSD roadmap, and evidence expectations describe the same semantic acceptance model.
- [x] Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`, or regenerate all runtime instructions if needed.
- [x] Confirm Visual Diff Hard Gate remains required for output-affecting changes and is not weakened by semantic gates.
- [x] Confirm raster fallback remains allowed only as degraded/scaffold/reference evidence, not semantic success.
- [x] Confirm skipped checks include a reason and no skipped check replaces required evidence.
