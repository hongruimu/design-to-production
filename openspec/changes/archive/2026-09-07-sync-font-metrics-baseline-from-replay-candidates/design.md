# Design: sync-font-metrics-baseline-from-replay-candidates

## Overview

This change evaluates whether deterministic Font Metrics-only replay candidates may replace accepted Font Metrics baseline artifacts. It is a governed `baseline-sync` change, so it may inspect evidence and update accepted artifacts only after an explicit accepted scope is recorded. It must not change generator implementation code or claim promotion.

## Inputs

- Replay candidate runs:
  - Experiment 01: `font-metrics-replay-exp01-v3`
  - Experiment 02: `font-metrics-replay-exp02-v2`
- Candidate profile: `font-metrics-baseline-candidate`
- Prior decisions:
  - `sync-font-metrics-baseline-after-dependency-determinism` ended in `split-investigation`
  - `create-font-metrics-deterministic-baseline-sync-candidate` ended in `split-required`
  - `add-font-metrics-only-baseline-candidate-replay-seam` implemented the explicit replay seam and produced visual-passing candidates
- Architecture sources:
  - `docs/architecture/project-generator-system-roadmap.md`
  - `docs/architecture/project-generator-capability-system-adversarial-review.md`
  - `docs/architecture/project-generator.md`
  - `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`

## Baseline-Sync Decision Model

The execution phase must produce a decision artifact with one of these outcomes:

- `accept`: replay candidates are provenance-clean, dependency-deterministic, generated-source drift is scoped to Font Metrics baseline-sync, visual evidence passes, and exact accepted artifact writes are listed before mutation.
- `reject`: replay candidates fail baseline-sync gates with no useful split path.
- `split-investigation`: evidence is useful but blocked by missing artifacts, dependency nondeterminism, semantic unrelated drift, high-impact `unclassified` drift, provider-refresh needs, or scope that belongs in another change.

## Evidence Requirements

For each experiment candidate, execution must record:

- candidate artifact root and run id
- source command or provenance record
- candidate profile value
- generated dependency manifest status
- generated-source drift classification
- target screenshot path
- generated screenshot path
- visual diff or mismatch report path
- threshold, viewport, timestamp, and pass/fail result
- accepted artifact scope considered for replacement

## Accepted Artifact Write Policy

Accepted artifact writes are forbidden until the decision artifact records:

- decision outcome `accept`
- exact source candidate path for every target accepted path
- reason each source-to-target copy is Font Metrics baseline-sync rather than unrelated generator drift
- visual and source evidence proving the copy is safe
- explicit statement that promotion and stable mismatch-reduction claims remain forbidden

If any evidence is missing or blocking, accepted writes remain zero and the change must end with `reject` or `split-investigation`.

## Source Drift Classification

Generated-source drift must be classified as one of:

- Font Metrics expected drift
- metadata/path-only drift
- dependency-deterministic drift
- semantic unrelated drift
- high-impact `unclassified` drift

Only Font Metrics expected drift plus non-blocking metadata/path/dependency-deterministic drift may be accepted. Semantic unrelated drift or high-impact `unclassified` drift blocks baseline replacement.

## Visual Diff Hard Gate

Any accepted visual baseline, screenshot, or mismatch evidence replacement requires fresh or explicitly reusable visual evidence from browser-rendered candidates. Unit tests, OpenSpec validation, Agent Fabric checks, or generated-source diff checks cannot replace this gate.

## Boundaries

- No `packages/**` edits.
- No default generator behavior changes.
- No provider refresh without explicit provider-refresh scope or user-run output.
- No promotion or stable mismatch-reduction claim.
- No accepted baseline replacement outside the exact accepted manifest.

## Handoff Expectations

OpenSpec owns the baseline-sync contract and accepted behavior delta. GSD owns execution evidence, including decision artifact, visual/source evidence references, and verification results. Agent Fabric validates the handoff state and generated workflow file drift.
