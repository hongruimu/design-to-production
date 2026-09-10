# Design: attribute-experiment-03-residual-mismatch-after-nested-content

## Overview

This change is a planning-only attribution pass. It consumes the refreshed Experiment 03 visual evidence after nested-content extraction and determines whether the next smallest safe slice should target component recognition/section structure, section classification, asset/vector rendering, layout composition, remaining text extraction, or more evidence.

The design intentionally separates evidence-based selection from implementation. It must not mutate `packages/**`, generated output, accepted baselines, or provider artifacts.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: `extract-nested-section-content-for-experiment-03` recovered `nestedContent = 35`, but `0/14` visual targets pass threshold `0.01`; mismatch values are effectively unchanged from the previous blocked visual matrix.
- Problem boundary: residual visual mismatch after nested-content recovery in Experiment 03 only.
- Known unknowns or `unclassified` items: component structure, section classification, assets/vectors/icons, layout composition, responsive variants, and source completeness may still overlap and require explicit classification.

### 2. Select

- Selected smallest safe slice: attribution and candidate selection only.
- Alternatives rejected: immediate implementation, baseline sync, promotion, broad layout rewrite, and additional text extraction without re-ranking evidence.
- Selection evidence: refreshed visual report, screenshots/diffs, content coverage summary, generated source manifest, Design IR page artifacts, and prior residual attribution.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add an Experiment 03 requirement for post-nested-content residual attribution before another implementation slice is selected.
- Compatibility and migration expectations: no runtime behavior changes; future implementation changes may consume the decision.
- Unsupported, degraded, or legacy behavior: if evidence cannot distinguish causes, the output must be `more-evidence-required` instead of forcing a candidate.

### 4. Compile

- Implementation seam or documentation landing point: GSD planning artifacts such as `RESIDUAL_ATTRIBUTION.md`, `SUMMARY.md`, and `VERIFICATION.md` for the phase.
- Fallback or rollback path: no business-code changes to roll back; delete or revise planning artifacts if attribution is found invalid before archive.
- Module boundaries and ownership: OpenSpec owns durable requirements; GSD owns execution-time attribution evidence; Agent Fabric owns handoff/state checks.

### 5. Prove

- Verification commands or skipped-check rationale: OpenSpec validation, Agent Fabric doctor/generate check, `git diff --check`, and explicit no-`packages/**` change verification.
- Evidence to capture: visual target inventory, mismatch table, content coverage, artifact freshness, bucket scoring, selected/rejected candidates, unclassified findings, allowed/forbidden claims.
- Visual diff hard gate: not-applicable for this planning-only change; required visual diff evidence is consumed from `extract-nested-section-content-for-experiment-03` and must include generation, browser render, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Regression, holdout, or hard-guard expectations: do not treat attribution as implementation completion or mismatch improvement.

## Generator Capability Work Mode

- Mode: promotion-readiness.
- Why this mode: this change evaluates evidence and decides readiness for the next capability implementation direction, without changing output.
- Why other modes are excluded: implementation-iteration would allow business-code edits; baseline-sync would allow accepted baseline changes; discovery-probe would run isolated candidate experiments rather than consume existing governed evidence.
- Mode-specific design constraints: read-only analysis over existing artifacts; no output mutation; no promotion or baseline claims.
- Evidence gates this design must satisfy: current visual evidence exists, content coverage exists, candidate scoring is recorded, outcome is explicit, and forbidden claims are preserved.
- Claims this design intentionally does not make: no stable mismatch reduction, no accepted baseline replacement, no generator promotion, no final Experiment 03 acceptance.
- Stop/split conditions: stale evidence, missing screenshots/diffs, mixed run identity, or insufficient category separation must stop selection or produce `more-evidence-required`.

## Issue Analysis Governance

- Trigger conditions: non-trivial issue affecting visual evidence sufficiency, capability selection, archive readiness, and claims.
- Problem types: Evidence Gap, Capability Selection Risk, Visual Diff Gate Blocker, Unclassified Residual Risk.
- Affected gates: Visual Diff Hard Gate for later implementation, Capability Effect Gate, Archive Gate, Workflow Routing Gate.
- Ownership routing: OpenSpec for requirement/claim boundaries; GSD for attribution evidence; Agent Fabric for handoff/state validation.
- Allowed claims: an attribution decision was produced using refreshed evidence.
- Forbidden claims: implementation completed, mismatch improved, promotion-ready, baseline-ready, accepted baseline replaced.

## Contracts

- API or CLI contract: no new runtime CLI; use existing Advance workflow to execute planning tasks.
- Data contract: attribution output must include visual target identifiers, mismatch values, thresholds, artifact paths, candidate buckets, scoring rationale, high-impact `unclassified` review, selected outcome, rejected alternatives, and next follow-up recommendation.
- Runtime instruction contract: no `packages/**` changes; no provider token requirement; no accepted baseline writes.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`.
- Architecture docs requiring updates: none expected at initialization; update only if the attribution method establishes a durable new architectural rule.
- OpenSpec specs requiring updates: `experiment-03-synkra-design-system-multipage` delta spec.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: no accepted baseline changes.
- Effect drift status: not output-affecting; must cite existing fresh visual evidence and must not claim effect improvement.
- Accepted drift, if any, with reason and follow-up: none.

## Alternatives Considered

- Option: continue improving text extraction.
  - Trade-off: rejected because refreshed evidence shows content recovery did not materially change mismatch.
- Option: immediately implement component recognition.
  - Trade-off: rejected until attribution confirms it remains the top actionable bottleneck.
- Option: relax Visual Diff Hard Gate.
  - Trade-off: rejected because visual mismatch is the core Experiment 03 signal.
- Option: treat the current nested-content change as complete and archive.
  - Trade-off: rejected because the hard gate failed and current workflow requires effect evidence.

## Risks

- Risk: visual diff categories overlap and lead to a false selection.
  - Mitigation: require `unclassified` preservation and allow `more-evidence-required`.
- Risk: attribution becomes too broad and delays implementation.
  - Mitigation: require exactly one outcome and a smallest-follow-up slice.
- Risk: planning decision is mistaken for generator improvement.
  - Mitigation: repeat allowed/forbidden claims and mark output-affecting as `no`.

## Rollout

- Migration: none.
- Compatibility: no runtime behavior changes.
- Fallback: if attribution is inconclusive, choose `more-evidence-required` and do not start implementation.
