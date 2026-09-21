# Design: select-next-semantic-generation-slice-after-exp03-classification

## Overview

This change is a promotion-readiness-style selection step. It consumes archived Experiment 03 semantic/fallback evidence and produces a bounded next-slice decision. It intentionally does not implement code or generate pages.

## Five-Step Loop

### 1. Characterize

- Read the archived semantic classification evidence and record the baseline metrics: 7/110 semantic sections, 0/14 text DOM readiness, 7/49 component recognition, and 103/110 fallback reliance.
- Classify the issue as Evidence Gap + Workflow Routing Gate + Capability Selection Gate.
- Preserve `unclassified`/fallback-backed regions as blockers for semantic acceptance.

### 2. Select

- Compare four candidate classes:
  - upstream semantic extraction for dominant fallback regions
  - downstream semantic rendering for already source-backed sections
  - asset-vs-raster reduction
  - bounded layout/component recognition
- Score each candidate for expected semantic coverage impact, fallback ratio impact, determinism, verification cost, implementation boundary, and risk of overclaiming.
- Exit with exactly one decision: `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.

### 3. Contract

- Decision evidence must include candidate id, problem-space category, evidence baseline, expected metric movement, allowed actions, forbidden actions, verification gates, next safe change, allowed claims, and forbidden claims.
- No package implementation contract is created in this change.

### 4. Compile

- Compile only OpenSpec/GSD decision artifacts.
- Do not edit `packages/**`, generated output, accepted baselines, provider artifacts, thresholds, screenshots, or generated app code.

### 5. Prove

- Run OpenSpec validation, Agent Fabric doctor/generate checks, protected-scope checks, and handoff completion checks.
- Record Visual Diff Hard Gate as not applicable with full evidence fields because generated output does not change.

## Generator Capability Work Mode

- Mode: `promotion-readiness`.
- Why this mode: evaluates archived evidence and chooses/defer/blocks the next capability slice.
- Excluded modes: no implementation, no baseline sync, no discovery probe.
- Output-affecting: no.

## Candidate Scoring Model

| Dimension | Purpose |
| --- | --- |
| Semantic coverage impact | Expected movement in section semantic coverage, text DOM readiness, or component recognition. |
| Fallback budget impact | Expected ability to reduce 103/110 fallback-backed sections later. |
| Boundary fit | Whether the follow-up can stay in one project boundary. |
| Visual safety risk | Whether generated output changes are likely and require Visual Diff Hard Gate. |
| Determinism | Whether evidence and output can be reproduced without provider/token ambiguity. |
| Claim safety | Whether the candidate avoids promotion, baseline, and mismatch overclaims. |

## Evidence Outputs

- `.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md`
- `.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/VERIFICATION.md`
- `.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md`

## Architecture Drift Control

- Update `docs/architecture/project-generator-system-roadmap.md` only after a decision is recorded, replacing the generic next-candidate text with the selected follow-up.
- Do not update runtime agent instructions unless the decision reveals a stable workflow rule.
- Do not mutate accepted evidence or baseline artifacts.

## Alternatives Considered

- Directly implement downstream generator behavior: rejected because the next seam has not been selected from semantic evidence.
- Promote Experiment 03 visual pass: rejected because 103/110 sections remain fallback-backed.
- Run another discovery probe: deferred unless archived evidence cannot rank candidates.
- Baseline replacement: rejected because this is not a baseline-sync work mode.

## Risks

- Risk: selection becomes performative and chooses a candidate without enough evidence.
  - Mitigation: allow `more-evidence-required` or `unclassified-blocked` instead of forcing a candidate.
- Risk: selection is mistaken for implementation success.
  - Mitigation: explicit forbidden claims and protected-scope checks.
- Risk: roadmap drifts after decision.
  - Mitigation: update architecture roadmap only after decision evidence exists.

## Rollout

- Migration: none.
- Compatibility: no runtime behavior changes.
- Fallback: if selection cannot be justified, produce a blocked decision and propose the smallest evidence-gathering follow-up.
