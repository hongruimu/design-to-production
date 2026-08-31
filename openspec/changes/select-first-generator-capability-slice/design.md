# Design: select-first-generator-capability-slice

## Overview

This change adds a planning-only capability selection layer for `project-generator`. The approach is to characterize existing evidence, attribute visible gaps to the earliest responsible owner stage, classify unknowns through `unclassified`, score candidate generator capabilities, and produce either a selected first capability slice or a `no-selection` blocker report.

The design deliberately keeps implementation separate: this change creates the decision surface for a later generator capability change, but does not change generated output, Design IR runtime schema, visual thresholds, or experiment baselines.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: Experiment 01 and Experiment 02 have accepted delivery baselines, while `project-generator` still needs evidence-backed capability attribution before behavior changes.
- Problem boundary: this change owns selection artifacts and non-invasive evidence characterization only; it does not own source ingest, Design IR generation, browser runtime, visual threshold tuning, or generator implementation.
- Known unknowns or `unclassified` items: apply must explicitly record unknown owner-stage, category, or candidate-capability findings and classify whether each is high-impact or low-impact.

### 2. Select

- Selected smallest safe slice: the smallest safe slice is the planning capability `generator-capability-selection`, not a generator rendering capability.
- Alternatives rejected: selecting `Layout Stack` by default is rejected because foundational familiarity is not evidence; combining selection and implementation is rejected because implementation pressure can bias attribution.
- Selection evidence: the requirement document, current architecture docs, accepted experiment evidence when available, current generator structure, current tests, and generated source/report references.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add OpenSpec behavior contract `generator-capability-selection` and require evidence characterization, attribution records, candidate scorecard, selection decision, and architecture drift notes during apply.
- Compatibility and migration expectations: existing OpenSpec workflows remain compatible; future implementation changes consume the selected slice or `no-selection` blockers.
- Unsupported, degraded, or legacy behavior: this change does not support direct generator behavior changes, runtime Design IR schema changes, threshold recalibration, provider credential requirements, or baseline replacement.

### 4. Compile

- Implementation seam or documentation landing point: compile step is the OpenSpec change directory and its planning artifacts; no package business code is compiled.
- Fallback or rollback path: rollback is documentation-only by revising or removing the planning artifacts before archive.
- Module boundaries and ownership: OpenSpec artifacts own this change; `packages/project-generator` remains protected from behavior edits until a later implementation change is approved.

### 5. Prove

- Verification commands or skipped-check rationale: run `openspec validate select-first-generator-capability-slice --strict`, `openspec status --change select-first-generator-capability-slice`, and `git diff --check` for affected planning files.
- Evidence to capture: evidence characterization, attribution records, candidate scorecard, selection decision, and architecture drift report.
- Regression, holdout, or hard-guard expectations: Experiment 01 and Experiment 02 are regression benchmarks only; selected follow-up capability must define its own fixture, regression, and holdout expectations.

## Contracts

- API or CLI contract: no new runtime API or CLI is introduced by this planning change; OpenSpec commands remain the execution surface.
- Data contract: attribution records must include `id`, `source`, `stage`, `category`, `candidateCapability`, `confidence`, `evidence`, `reason`, `impact`, and `status`.
- Runtime instruction contract: apply-phase work must stay planning-only and must not modify `project-generator` output behavior, runtime Design IR schema, visual thresholds, provider credential requirements, or accepted experiment baselines.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, `docs/architecture/verification-loop.md`, and `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- Architecture docs requiring updates: none expected before apply; apply must update or record drift if evidence contradicts the current architecture.
- OpenSpec specs requiring updates: this change adds `specs/generator-capability-selection/spec.md`.
- Agent registry or required reads requiring updates: none expected before apply; apply must record if future generator agents require new reads.
- Evidence, baseline, or artifact policy requiring updates: planning evidence artifacts are expected; accepted experiment baselines are not expected to change.
- Accepted drift, if any, with reason and follow-up: none accepted at planning time.

## Alternatives Considered

- Option: implement a first generator capability directly.
- Trade-off: rejected because choosing an implementation target without attribution risks overfitting to Experiment 01 or Experiment 02.
- Option: modify experiment-specific specs.
- Trade-off: rejected because generator capability evolution should be reusable across experiments and future designs.
- Option: build a full capability registry first.
- Trade-off: rejected because it is premature platform work before the first capability is selected.

## Risks

- Risk: the selection layer becomes process overhead without visual improvement.
- Mitigation: keep this change limited to selecting or blocking the first capability slice.
- Risk: scoring appears objective while evidence is weak.
- Mitigation: require evidence references, confidence notes, and `no-selection` when blockers remain.
- Risk: generator scope expands to upstream issues.
- Mitigation: require owner-stage attribution and preserve non-generator ownership.
- Risk: useful work stalls on low-impact unknowns.
- Mitigation: allow low-impact `unclassified` findings only with explicit non-blocking rationale.

## Rollout

- Migration: archive this change only after apply produces the selection artifacts and OpenSpec validation passes.
- Compatibility: existing specs and accepted experiment baselines remain compatible because no runtime behavior changes are made.
- Fallback: if evidence is insufficient, produce `no-selection` and propose an evidence-improvement follow-up instead of implementing generator behavior.
