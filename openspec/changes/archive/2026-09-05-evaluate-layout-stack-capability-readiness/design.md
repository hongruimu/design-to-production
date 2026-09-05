# Design: evaluate-layout-stack-capability-readiness

## Overview

This change creates a governed readiness decision for `Layout Stack` as a possible next `project-generator` capability. It intentionally stops before implementation. The output is a follow-up-ready decision that either authorizes a later implementation change or explains why Layout Stack must be deferred, rejected, split, or supported by more evidence.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Font Metrics is implementation-complete but not promoted; Responsive Constraints has been implemented as a bounded candidate; generated-source drift has a stricter comparator and classification path; governed probes exist for Typography, Layout Stack, and Responsive evidence.
- Problem boundary: candidate selection readiness for Layout Stack only, not generator code modification.
- Known unknowns or `unclassified` items: execution must identify whether residual mismatches are truly layout-stack-owned or better explained by responsive constraints, typography, assets, tokens, upstream source/IR, verification scaling, or generated-source drift.

### 2. Select

- Selected smallest safe slice: a readiness evaluation contract and GSD handoff for Layout Stack candidate selection.
- Alternatives rejected: direct Layout Stack implementation, baseline replacement, promotion, or declaring mismatch improvement from probe evidence.
- Selection evidence: architecture roadmap says Layout Stack remains a future candidate and must compete through evidence-backed scoring; capability rules forbid selecting it solely because it appears foundational.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: OpenSpec delta adds required readiness outcomes and evidence fields to `generator-capability-selection-post-font-metrics`.
- Compatibility and migration expectations: no runtime compatibility impact because no generated output or package code changes.
- Unsupported, degraded, or legacy behavior: a readiness result may be `more-evidence-required` or `split-upstream-downstream` instead of selecting a generator capability.

### 4. Compile

- Implementation seam or documentation landing point: OpenSpec change artifacts and GSD phase artifacts only.
- Fallback or rollback path: abandon or archive the planning change without modifying business code if evidence is insufficient.
- Module boundaries and ownership: no `packages/**` files; future package TypeScript changes must be split into focused modules and must not expand package `index.ts` files unnecessarily.

### 5. Prove

- Verification commands or skipped-check rationale: run OpenSpec validation, Agent Fabric doctor, runtime generation check, and diff checks; visual diff is not required because this change is non-output.
- Evidence to capture: commands, output summaries, active change status, handoff paths, and no-output/no-baseline-change assertion.
- Visual diff hard gate: not applicable to this planning-only initialization; future output-affecting Layout Stack implementation must pass it.

## Decision Model

The execution phase must produce a decision record with:

- `candidate`: `Layout Stack`
- `decision`: one of `select-layout-stack-for-implementation`, `defer-layout-stack`, `reject-layout-stack`, `more-evidence-required`, or `split-upstream-downstream`
- `evidenceConsumed`: concrete artifact paths and summaries
- `problemSpaceAttribution`: owner stage, category, candidate capability, confidence, evidence, reason, impact, status
- `alternativesRejected`: candidate, reason, evidence, and risk
- `unclassifiedFindings`: blocker status and required next step
- `followUpContract`: required IR facts, generator seam, fallback/degraded behavior, visual evidence, generated-source drift evidence, kill criteria
- `allowedClaims` and `forbiddenClaims`

## Visual Diff Hard Gate

- Required: no.
- Reason: this change does not change generated page output.
- Constraint: prior visual evidence can be consumed for readiness, but it cannot prove stable mismatch reduction, promotion, accepted baseline replacement, or Layout Stack implementation.

## Architecture Drift Control

- Confirm the change still follows `docs/architecture/project-generator-system-roadmap.md` and `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- Confirm the selection decision does not bypass governed probe, generated-source drift, baseline, promotion, or Visual Diff Hard Gate requirements.
- Confirm `.planning/STATE.md`, `.planning/ROADMAP.md`, OpenSpec artifacts, and generated runtime files remain synchronized.

## Risks And Mitigations

- Risk: Layout Stack is selected because it feels foundational. Mitigation: require evidence-backed alternative comparison and problem-space attribution.
- Risk: probe evidence is treated as promotion. Mitigation: preserve forbidden claims and require a separate implementation/promotion path.
- Risk: residual mismatch belongs upstream. Mitigation: allow `split-upstream-downstream` and non-generator ownership instead of forcing generator work.
- Risk: generated-source drift obscures visual conclusions. Mitigation: consume comparator classification and block selection when drift remains high-impact and unclassified.
