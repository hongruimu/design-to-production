# Design: assess-exp03-fallback-retirement-impact-and-next-slice

## Overview

This change creates a planning-only post-retirement assessment. It consumes archived evidence from `retire-exp03-announcement-cookie-banner-raster-fallback`, classifies the remaining semantic-generation problem space, and updates the roadmap with the next safe OpenSpec candidate. It intentionally does not change `packages/**`, generated output, provider artifacts, screenshots, thresholds, or accepted baselines.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: 7 desktop-width announcement/cookie/banner-like Text/Action sections have retired `visual-region-fallback`; Experiment 03 visual evidence passed 14/14 with max mismatch `0.007827812643958012`; generated output still has 96 `visual-region-fallback` nodes.
- Problem boundary: assess what fallback retirement changed and what residual semantic/fallback blockers should drive the next smallest safe slice.
- Known unknowns or `unclassified` items: mobile/small-width visual-risk blocker, remaining internal component semantics unavailable findings, unsupported section/component/layout/style semantics, and whether the next slice should be upstream source-understanding or downstream generator work.

### 2. Select

- Selected smallest safe slice: planning-only promotion-readiness assessment and next-slice selection.
- Alternatives rejected: immediate generator implementation, source-understanding implementation, provider refresh, new visual evidence generation, baseline sync, discovery probes, broad layout compiler rewrite, threshold relaxation, or accepted baseline mutation.
- Selection evidence: architecture roadmap identifies `assess-exp03-fallback-retirement-impact-and-next-slice` as the next safe candidate after fallback retirement.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: update `generator-capability-selection` requirements so post-fallback-retirement selection must consume retired/preserved fallback counts, remaining fallback ratio, mobile visual-risk, Semantic Coverage Gate, Raster Fallback Budget, Visual Diff evidence, generated-source drift, and unresolved `unclassified` findings.
- Compatibility and migration expectations: no runtime behavior changes; existing specs remain backward-compatible with stronger selection evidence requirements.
- Unsupported, degraded, or legacy behavior: if evidence is insufficient or residual blockers cannot be safely classified, the assessment must return `more-evidence-required` or `no-selection` rather than authorizing implementation.

### 4. Compile

- Implementation seam or documentation landing point: GSD phase assessment artifacts plus `docs/architecture/project-generator-system-roadmap.md`; OpenSpec delta under `generator-capability-selection`.
- Fallback or rollback path: no package/runtime changes; rollback is removing the planning-only change before archive or updating the roadmap decision if evidence contradicts it.
- Module boundaries and ownership: no `packages/**` ownership; planning artifacts only.

### 5. Prove

- Verification commands: `openspec validate assess-exp03-fallback-retirement-impact-and-next-slice --strict`, `openspec status --change assess-exp03-fallback-retirement-impact-and-next-slice`, `agent-fabric handoff start/ready/complete`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, and `git diff --check`.
- Evidence required: assessment report with fallback-retirement impact, semantic coverage interpretation, raster fallback budget, mobile visual-risk classification, generated-source drift, unresolved `unclassified` review, next-slice decision, allowed/forbidden claims, and roadmap update.
- Claims allowed: bounded post-retirement assessment and next-slice/no-selection/more-evidence-required decision.
- Claims forbidden: package implementation, generated-output change, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Work Mode Governance

- Mode: `promotion-readiness`.
- Output-affecting status: no.
- Visual Diff Hard Gate: not required for this change because it must not change output; archived visual evidence must be summarized and inconsistencies must block selection.
- Stop/split rule: if the next decision cannot be made without code changes, page generation, token/provider access, probes, baseline sync, or threshold changes, stop and create a separate change with the correct work mode.

## Assessment Artifact Plan

The GSD phase should produce an assessment document that includes:

- Inputs consumed and artifact paths.
- Current fallback-retirement impact: retired count, preserved count, remaining fallback count, fallback ratio movement, covered section family, and unsupported families.
- Gate interpretation: Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift, and architecture drift.
- Residual blocker table: blocker, evidence, problem-space category, work-mode needed, candidate slice, risk, and decision.
- Candidate scoring: mobile announcement fallback retirement, internal component semantics extraction/compilation, layout/style semantic reconstruction, source-understanding enrichment, or more evidence.
- Final next-slice decision: exactly one selected candidate or explicit `no-selection` / `more-evidence-required`.
- Allowed and forbidden claims.

## Risks And Mitigations

- Risk: visual pass is overinterpreted as semantic success. Mitigation: tasks and spec explicitly forbid promotion, stable mismatch reduction, baseline replacement, final broad acceptance, and global improvement claims.
- Risk: selection starts implementation implicitly. Mitigation: this change forbids `packages/**`, generated output, provider, baseline, and threshold changes.
- Risk: remaining fallback count hides distinct problem categories. Mitigation: residual blockers must be classified, with `unclassified` blocking or deferring selection when high impact.
- Risk: mobile visual-risk is bypassed. Mitigation: the assessment must explicitly classify mobile/small-width fallback retirement as a candidate, deferred blocker, or more-evidence-required item.

## Rollout

- Initialize OpenSpec artifacts.
- Create Agent Fabric handoff for the same phase id.
- Add or confirm a GSD roadmap phase entry.
- Advance later through GSD planning/execution to write the assessment and update the roadmap.

## Open Questions

- None at initialization time; evidence insufficiency must become an explicit assessment outcome.
