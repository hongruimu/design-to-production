# Design: add-layout-stack-probe-mode

## Overview

Add exactly one deterministic candidate intervention mode to the governed probe runner: `layout-stack-probe`. This is a probe-only execution seam that creates isolated Layout Stack evidence for the active first probe batch.

## Five-Step Loop

### 1. Characterize

- Current behavior: Typography probe evidence exists, while Layout Stack remains `unsupported-intervention-mode` and cannot be ranked.
- Problem boundary: runner candidate intervention support and isolated probe artifacts only.
- Known unknowns or `unclassified` items: whether a bounded layout CSS intervention provides meaningful ranking evidence; broad semantic drift remains blocking.

### 2. Select

- Selected smallest safe slice: support `layout-stack-probe` only.
- Alternatives rejected: direct generator implementation, baseline replacement, Responsive mode, broad page rewrite, manual generated-source proof.
- Selection evidence: probe batch needs a second comparable candidate after Typography.

### 3. Contract

- API/CLI contract: existing `npm run probe:governed -- --manifest <manifest>` supports `mode: layout-stack-probe`.
- Data contract: report records `intervention.changedFiles`, source diff `expected-capability-drift`, visual diff evidence, allowed claims, and forbidden claims.
- Unsupported behavior: Responsive and any undeclared modes still fail closed.

### 4. Compile

- Implementation seam: new focused delivery-runner module for layout intervention and small runner dispatch change.
- Fallback/rollback: remove the layout module/dispatch and reports return to `unsupported-intervention-mode`.
- Module boundaries: no `index.ts` growth; no `packages/project-generator/**` edits.

### 5. Prove

- Verification commands: targeted runner tests, full delivery-runner tests, OpenSpec validation, Agent Fabric doctor/generate checks, `git diff --check`.
- Evidence to capture: generated project artifact, browser render evidence, target screenshot, generated screenshot, visual diff report, threshold, viewport, command, timestamp, result, and source diff classification.
- Visual diff hard gate: required; skipped or follow-up visual diff evidence blocks Layout ranking claims.

## Issue Analysis Governance

- Trigger conditions: unsupported Layout intervention mode blocks candidate ranking.
- Problem types: Evidence Gap, Capability Effect Attribution, Gate Bypass Risk.
- Affected gates: Visual Diff Hard Gate, source diff classification, candidate ranking, future implementation selection.
- Ownership routing: OpenSpec owns requirement, GSD owns evidence, Agent Fabric validates handoff, delivery-runner owns runner implementation.
- Allowed claims: Layout probe evidence was collected if gates pass.
- Forbidden claims: Layout selected, default generator improved, stable mismatch reduction, baseline replacement, promotion.

## Contracts

- API or CLI contract: no new CLI; existing governed probe manifest mode expands to `layout-stack-probe`.
- Data contract: source diff classification must be `expected-capability-drift` for successful layout-only source changes.
- Runtime instruction contract: Visual Diff Hard Gate remains mandatory for output-affecting probe evidence.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`.
- Architecture docs requiring updates: only if implementation reveals new durable runner boundary.
- OpenSpec specs requiring updates: `governed-probe-runner`, `first-governed-capability-discovery-probe-batch`.
- Agent registry or required reads requiring updates: not expected.
- Evidence, baseline, or artifact policy requiring updates: none; probe artifacts remain ignored/local evidence.
- Effect drift status: no capability or mismatch-improvement claim unless fresh visual diff evidence supports the narrower probe claim.

## Alternatives Considered

- Option: select Typography now.
  - Trade-off: faster but biased because Layout lacks comparable evidence.
- Option: implement Layout Stack in `project-generator`.
  - Trade-off: violates discovery sequence and risks default behavior changes before selection.
- Option: add Layout and Responsive modes together.
  - Trade-off: larger surface and less deterministic review.

## Risks

- Risk: layout probe changes too many visual regions.
  - Mitigation: keep intervention scoped to section stack/gap/alignment CSS and classify broad drift as blocking.
- Risk: probe evidence is mistaken for Layout implementation.
  - Mitigation: report forbidden claims and keep artifact isolated.

## Rollout

- Implement mode behind manifest value only.
- Run active Layout manifest through `npm run probe:governed`.
- Feed results back into `run-first-governed-capability-discovery-probe-batch`.
