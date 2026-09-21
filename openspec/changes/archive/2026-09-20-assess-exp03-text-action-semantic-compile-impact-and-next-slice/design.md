# Design: assess-exp03-text-action-semantic-compile-impact-and-next-slice

## Overview

This change is a planning-only promotion-readiness assessment. It consumes the archived Text/Action Semantics compile evidence, separates semantic DOM/CSS impact from retained raster fallback reliance, and updates roadmap guidance to the next real candidate. It deliberately avoids `packages/**` edits and generated-output changes.

## Five-Step Loop

### 1. Characterize

- Read archived Text/Action Semantics evidence from `.planning/phases/compile-exp03-announcement-text-action-semantics/`.
- Record implementation status, visual safety, semantic coverage, raster fallback reliance, generated-source drift, and claim boundaries.
- Identify remaining high-impact `unclassified` findings or missing evidence that could alter next-slice selection.

### 2. Select

- Compare plausible next actions: expand text/action compilation, compile component structure, improve asset/vector handling, improve layout composition, return upstream to source-understanding, run discovery probe, or record no-selection.
- Select exactly one next safe action or record `no-selection` / `more-evidence-required`.
- Reject broader work unless evidence shows it is the minimum safe slice.

### 3. Contract

- Update the `generator-capability-selection` contract to require post Text/Action compile impact assessment before next semantic-generation selection.
- Define required assessment outputs: semantic DOM coverage, fallback reliance, Semantic Coverage Gate, Raster Fallback Budget, Visual Diff evidence, source drift, residual classification, and next candidate.

### 4. Compile

- N/A for business code: this change does not compile generator/source-understanding behavior.
- Compile planning evidence and roadmap text only.
- Update `docs/architecture/project-generator-system-roadmap.md` to replace the stale Next OpenSpec Candidate.

### 5. Prove

- Run OpenSpec validation, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check`.
- Record that no package or generated-output changes occurred.
- Record allowed and forbidden claims in GSD evidence.

## Contracts

### API/CLI Contracts

- No public package API or CLI behavior changes.
- No workflow command should regenerate Experiment 03 outputs during this assessment.

### Data Contracts

- Inputs: archived GSD evidence, archived OpenSpec change, Experiment 03 visual evidence report, generated source manifest, architecture roadmap.
- Outputs: assessment evidence under `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/`, updated roadmap next-candidate text, OpenSpec delta spec.

### Runtime Instruction Contracts

- No Agent Fabric runtime instruction changes are expected.
- If `agent-fabric generate --runtime all --check` fails, stop and classify runtime drift before proceeding.

## Architecture Drift Control

- Reviewed docs: `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- Docs requiring updates: `docs/architecture/project-generator-system-roadmap.md` Next OpenSpec Candidate section.
- OpenSpec specs: `generator-capability-selection` modified.
- Agent required reads: no change expected.
- Evidence/baseline policy: consume archived evidence only; no accepted baselines, screenshots, thresholds, or generated source baselines change.
- Accepted drift with follow-up: if the next candidate cannot be selected, record `no-selection` or `more-evidence-required` and update roadmap accordingly.

## Alternatives Considered

- Directly implement the next generator slice: rejected because the current impact of Text/Action Semantics must be assessed first.
- Promote Text/Action Semantics: rejected because promotion requires separate visual delta, capability-effect, baseline-sync, and holdout evidence.
- Run a discovery probe: rejected for this change because it is an assessment of archived evidence; probe work would be a separate discovery-probe mode.
- Baseline sync: rejected because no accepted baseline replacement is authorized.

## Risks

- Risk: the assessment overstates semantic generation progress because visual diff passed.
  - Mitigation: require separate Semantic Coverage Gate and Raster Fallback Budget reporting.
- Risk: roadmap remains stale after archive.
  - Mitigation: make roadmap next-candidate update a required task.
- Risk: residual gaps are forced into a convenient candidate.
  - Mitigation: allow `no-selection`, upstream source-understanding, discovery-probe, or `unclassified` outcomes.

## Rollout

- No runtime rollout.
- The next user-visible effect is a clearer roadmap candidate for a future OpenSpec change.
- Compatibility is preserved because no business code or generated output changes.
