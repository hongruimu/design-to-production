# Design: select-next-generator-capability-after-font-metrics

## Overview

This change creates a planning-only decision gate between the completed Font Metrics implementation seam and the next output-affecting `project-generator` capability. The design prevents a premature jump into Layout Stack or Responsive Constraints by requiring post-Font Metrics evidence reconciliation, residual mismatch attribution, candidate scoring, and explicit claim boundaries first.

## Five-Step Loop

### Characterize

- Read Font Metrics archived proposal, tasks, specs, and GSD summary/verification.
- Record the current safe state: `implementation-complete-not-promoted` unless new evidence proves otherwise.
- Capture baseline-sync status, visual safety, visual delta, capability effect, and remaining `unclassified` findings.
- Identify whether residual mismatch evidence belongs to `source-adapters`, `design-understanding`, `design-ir`, `project-generator`, framework adapter output, environment, or verification.

### Select

- Build a candidate pool that includes at least:
  - `Layout Stack`
  - `Responsive Constraints`
  - `Asset and Vector Handling`
  - `Token and Theme Emission`
  - Typography stabilization
- Score each candidate using the approved criteria:
  - visual-fidelity impact: 30%
  - recurrence: 20%
  - cross-design relevance: 20%
  - observability/testability: 15%
  - semantic readiness: 10%
  - migration safety: 5%
- Reject experiment-specific candidates and candidates that require hidden intent not represented in Design IR.

### Contract

The selection output must produce a decision record containing:

- `decision`: `selected`, `deferred`, or `no-selection`
- `selectedCapability`: candidate name or `none`
- `problemSpaceCategory`: one or more of the thirteen categories or `unclassified`
- `priorCapabilityState`: Font Metrics state and claim boundaries
- `residualAttributions`: evidence-backed findings
- `scorecard`: weighted candidate scores and citations
- `requiredDesignIRFacts`: explicit facts required by the follow-up implementation
- `generatorSeam`: narrow seam expectations
- `legacyFallback`: fallback or degraded behavior expectations
- `visualEvidenceRequired`: follow-up Visual Diff Hard Gate requirements
- `killCriteria`: conditions that stop or defer implementation
- `allowedClaims` and `forbiddenClaims`

### Compile

This change compiles only planning artifacts and documentation:

- OpenSpec proposal, design, tasks, and delta specs.
- A post-Font Metrics selection report or equivalent GSD artifact during execution.
- Roadmap updates if the next candidate changes from the stale Font Metrics wording.

No `packages/**` implementation files should change in this selection change.

### Prove

- `openspec validate select-next-generator-capability-after-font-metrics --strict` passes.
- `agent-fabric doctor --target .` passes.
- `agent-fabric generate --target . --runtime all --check` passes.
- `git diff --check` passes.
- `git status --short -- packages examples` shows no business-code, generated evidence, screenshot, or baseline modifications.
- If the selection report is produced, it includes the required scorecard, residual attribution, baseline-sync status, and claim boundaries.

## Issue Analysis Governance

- Problem: selecting the next generator capability too early could mix unresolved typography baseline/promotion state with new output changes.
- Problem Type: Requirement Gap + Evidence Gap + Architecture Drift.
- Affected Gate: Workflow Routing Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate.
- Evidence Observed: Font Metrics summary records visual safety for covered fixtures, Experiment 01 improvement, Experiment 02 neutral delta, baseline-sync deferral, and no promotion claim.
- Root Cause: the roadmap has not yet converted post-Font Metrics evidence into a governed next-capability decision.
- Adversarial Objections: adding a selection change may look like process overhead; however, implementing Layout Stack directly would risk unprovable capability attribution and baseline contamination.
- Decision: create a planning-only decision gate before any new output-affecting generator capability implementation.
- Verification Evidence: OpenSpec validation, Agent Fabric doctor, runtime drift check, no-business-code scope check, and selection-report completeness during execution.
- Allowed Claims: this change may choose or block the next capability based on evidence.
- Forbidden Claims: this change may not claim generated output improvement, capability implementation, baseline replacement, or promotion.

## Architecture Drift Control

- Keep `docs/architecture/project-generator-system-roadmap.md` aligned with the post-Font Metrics state.
- Keep `docs/architecture/project-generator-capability-system-adversarial-review.md` as the scoring and adversarial-review source; do not replace it with a new methodology.
- Keep `docs/architecture/project-generator.md` as the generator architecture source for problem space, attribution, Visual Diff Hard Gate, and implemented seams.
- If execution finds high-impact `unclassified` evidence, stop selection or record why it cannot change candidate ranking or ownership.
