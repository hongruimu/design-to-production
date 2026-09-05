# Design: attribute-residual-mismatch-after-responsive-constraints

## Overview

This change initializes a planning-only evidence assessment. It follows directly from the Layout Stack readiness outcome `more-evidence-required`: before Layout Stack or any other output-affecting generator capability can be selected, the project must attribute residual mismatch after the current Responsive Constraints implementation and generated-source comparator tightening.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Responsive Constraints is implemented as a bounded seam with Experiment 02 visual/responsive safety, but no promotion or accepted baseline replacement; Layout Stack readiness remains blocked by insufficient post-Responsive attribution.
- Problem boundary: evidence attribution and candidate-readiness decision only.
- Known unknowns or `unclassified` items: residual mismatch owner is currently unknown and may be Layout Stack, Responsive follow-up, Typography, Assets, Tokens, source/IR, verification scaling, generated-source drift, or non-generator ownership.

### 2. Select

- Selected smallest safe slice: initialize and later execute a post-Responsive residual attribution report.
- Alternatives rejected: immediate Layout Stack implementation, immediate candidate promotion, accepted baseline replacement, or treating probe evidence as sufficient selection proof.
- Selection evidence: `.planning/phases/evaluate-layout-stack-capability-readiness/READINESS_DECISION.md` identifies post-Responsive residual attribution as the next safe requirement.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: OpenSpec delta adds post-Responsive attribution scenarios to `residual-mismatch-baseline-readiness`.
- Compatibility and migration expectations: no runtime behavior changes.
- Unsupported, degraded, or legacy behavior: capability selection remains blocked when high-impact residual findings are unclassified or non-generator-owned.

### 4. Compile

- Implementation seam or documentation landing point: OpenSpec artifacts and GSD phase artifacts only.
- Fallback or rollback path: keep the decision as `more-evidence-required`, `no-selection`, or `split-investigation` when evidence is insufficient.
- Module boundaries and ownership: no `packages/**` edits; future TypeScript package edits must use focused modules and avoid growing `index.ts` unnecessarily.

### 5. Prove

- Verification commands or skipped-check rationale: OpenSpec validation, handoff start, Agent Fabric doctor, generated runtime check, and `git diff --check`.
- Evidence to capture: initialized change artifacts, GSD handoff paths, roadmap linkage, and non-output scope.
- Visual diff hard gate: not applicable for this initialization; future output-affecting implementation remains blocked without fresh visual diff evidence.

## Decision Model For Execution

The later GSD execution should produce a decision artifact with:

- `evidenceInventory`: accepted and candidate artifacts used for attribution
- `residualFindings`: owner stage, category, candidate, confidence, evidence, reason, impact, status
- `unclassifiedFindings`: blocker status and required next step
- `candidateImpact`: how each finding affects Layout Stack, Responsive follow-up, Typography, Assets, Tokens, source/IR, verification scaling, and generated-source drift explanations
- `nextSafeAction`: one of `ready-to-select-output-capability`, `no-selection`, `split-investigation`, `more-evidence-required`, or `non-generator-follow-up-required`
- `followUpContract`: required facts, seam expectations, fallback/degraded behavior, visual/source evidence, kill criteria, allowed claims, forbidden claims

## Visual Diff Hard Gate

- Required: no.
- Reason: initialization and later attribution are non-output unless explicitly re-scoped; consuming existing visual reports does not change generated page output.
- Constraint: this change cannot satisfy Visual Diff Hard Gate evidence for a future generator implementation.

## Architecture Drift Control

- Confirm alignment with `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, and `docs/architecture/project-generator.md`.
- Confirm the attribution decision does not bypass generated-source drift, baseline, promotion, or Visual Diff Hard Gate requirements.
- Confirm `.planning/STATE.md`, `.planning/ROADMAP.md`, OpenSpec artifacts, and generated runtime files remain synchronized.

## Risks And Mitigations

- Risk: residual attribution becomes a disguised capability selection. Mitigation: require bounded next-safe-action states and forbidden claims.
- Risk: visual evidence is too aggregate to classify regions. Mitigation: mark findings `unclassified` and require follow-up evidence rather than forcing a candidate.
- Risk: generator candidates absorb upstream issues. Mitigation: preserve non-generator owner stages explicitly.
- Risk: source drift obscures visual conclusions. Mitigation: require generated-source comparator output as evidence input.
