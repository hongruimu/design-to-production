# Design: select-next-generator-capability-from-region-attribution

## Overview

This change turns region-level residual attribution evidence into a governed capability-selection decision. It is a planning/decision change, not an implementation change. The output should decide whether the next `project-generator` capability should be selected for implementation, rejected, split, or deferred for more evidence.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: region attribution now maps all `17,534` residual mismatch pixels to regions and analyzes `164` bounded components.
- Problem boundary: selection decision only; no generated output or package behavior changes.
- Known unknowns or `unclassified` items: some high-residual region hints remain `Unclassified`, notably Social proof and FAQ.

### 2. Select

- Selected smallest safe slice: produce a selection decision from the existing evidence and architecture-approved scoring model.
- Alternatives rejected: direct Layout Stack implementation, promotion, accepted baseline replacement, and threshold changes.
- Selection evidence: top residual regions show repeated/grid-like mismatch concentration but not enough by itself to bypass scoring and `Unclassified` review.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add a selection contract requiring region attribution evidence consumption, weighted scoring, `Unclassified` review, and claim boundaries.
- Compatibility and migration expectations: existing selection contracts remain valid; this adds post-region-attribution criteria.
- Unsupported, degraded, or legacy behavior: evidence hints cannot be promoted to selection without scoring and explicit decision record.

### 4. Compile

- Implementation seam or documentation landing point: OpenSpec and GSD decision artifacts only.
- Package boundary: no `packages/**` edits.
- Runtime behavior: no generated project output changes.

### 5. Prove

- Verification evidence required: OpenSpec validation, Agent Fabric doctor, runtime generation check, ROADMAP/STATE sync, and evidence path checks.
- Visual Diff Hard Gate: not applicable because no generated output changes.
- Decision proof: the final GSD artifact must include score table, candidate ranking, `Unclassified` review, selected outcome, rejected alternatives, follow-up change recommendation, and claim boundaries.

## Candidate Scoring Model

Use the architecture-approved weighted criteria:

| Criterion | Weight |
| --- | ---: |
| Visual-fidelity impact | 30% |
| Recurrence | 20% |
| Cross-design relevance | 20% |
| Observability and testability | 15% |
| Semantic readiness | 10% |
| Migration safety | 5% |

Candidates must cite evidence for each score. Familiarity, foundational intuition, or convenience is insufficient.

## Decision Outcomes

The change must choose exactly one primary outcome:

- `select-for-implementation`: one capability is selected only as the next implementation candidate.
- `more-evidence-required`: region attribution is insufficient or high-impact `Unclassified` items can change ranking.
- `split-upstream-downstream`: a source/Design IR/verification gap must be resolved before generator implementation.
- `reject-candidates`: available candidates do not meet evidence or safety thresholds.
- `kill-candidate`: a named candidate is removed or deprioritized with evidence.

## Guardrails

- Do not edit `packages/**`.
- Do not modify generated output, screenshots, accepted evidence, baselines, or probe artifacts.
- Do not claim stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.
- Treat Layout Stack as a candidate, not a default.
- High-impact `Unclassified` findings block selection unless classified, scoped out as non-generator-owned, or shown not to affect ranking.

## Architecture Drift Control

- Confirm this change stays aligned with `docs/architecture/project-generator-system-roadmap.md` and `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- Confirm OpenSpec owns durable selection behavior and GSD owns execution-time decision evidence.
- Confirm future output-affecting implementation still requires Visual Diff Hard Gate evidence.
