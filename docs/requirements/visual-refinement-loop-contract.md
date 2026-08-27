# Visual Refinement Loop Contract

Requirement ID: `REQ-VISUAL-REFINEMENT-LOOP-CONTRACT`

Proposed OpenSpec change id: `add-visual-refinement-loop-contract`

Readiness: requirements-ready; promote through the OpenSpec change before writing business code.

## Goal

Define a small, implementation-ready contract for running visual refinement as a phased, evidence-backed loop. The contract should make Experiment 01's repeated Figma-to-site improvement process reusable without binding the business workflow to a specific loop framework such as LangGraph, Temporal, or a future custom agent runtime.

## Problem Statement

Experiment 01 reached a strong visual result after many iterations, but those iterations were mostly coordinated through conversation, ad hoc probes, and repeated workflow runs. The project now has enough evidence to extract a reusable pattern:

```text
Inspect → Evaluate → Plan → Repair → Verify → Decide
```

However, that pattern is currently implicit. Without a contract:

1. Future agents may treat visual refinement as an unstructured screenshot-tweaking loop.
2. Runtime implementations may couple directly to package internals instead of consuming evidence artifacts.
3. It is unclear which phase owns a visual gap: source, structure, asset, layout, typography, runtime, or polish.
4. Iteration history is not captured in a standard machine-readable ledger.
5. Stop/continue/archive decisions are not explicit enough to prevent endless micro-optimization.
6. A future loop framework could force business semantics to be rewritten around its runtime model.

## Desired Outcome

Introduce `VisualRefinementLoopContract` as the business protocol for visual refinement. The contract defines what a loop must understand: target, phase, state, artifacts, evidence, gates, iteration records, and decisions.

The first version should be concrete to Figma-to-site visual refinement and Experiment 01. It should not become a universal agent-loop framework.

## Scope

### In Scope

- Define a v0 visual refinement loop contract for the delivery orchestration layer.
- Represent the 7-phase visual fidelity methodology in contract data.
- Project existing delivery and verification reports into loop evidence.
- Evaluate phase gates and stop/continue decisions from existing evidence.
- Write an iteration ledger record for each loop run or evaluation.
- Keep the contract runtime-agnostic so later adapters can run it with a simple while loop, a state machine, or an agent framework.
- Use Experiment 01 as the first consumer and validation target.

### Out Of Scope

- Do not implement an autonomous repair agent.
- Do not integrate LangGraph, Temporal, or any external workflow framework.
- Do not generalize to every possible agent loop.
- Do not change visual diff thresholds to force success.
- Do not hand-edit generated business page output.
- Do not make source-adapters, design-understanding, project-generator, verification-loop, or deployment-adapters depend on delivery-runner.

## Package Boundary

Primary implementation package:

- `packages/delivery-runner`

Supporting packages remain evidence producers:

- `packages/source-adapters`: source evidence.
- `packages/design-understanding`: Design IR and coverage evidence.
- `packages/project-generator`: generated project evidence.
- `packages/verification-loop`: build/browser/screenshot/diff evidence.
- `packages/deployment-adapters`: deployment handoff evidence.

The phase model and loop decisions should live in `delivery-runner`; lower-level packages should not know about loop phases.

## Phase Model

The contract shall support these phases:

1. `workflow-readiness`
2. `source-completeness`
3. `structure-coverage`
4. `asset-coverage`
5. `layout-geometry`
6. `text-typography`
7. `runtime-viewport`
8. `polish-stop`

The earlier 7-stage shorthand counted `Polish And Stop` as the final phase after the core loop. The executable contract should model it explicitly, making the enum eight values so the stop/archive decision has its own state.

## Conceptual Contract Shape

```typescript
type VisualRefinementPhase =
  | 'workflow-readiness'
  | 'source-completeness'
  | 'structure-coverage'
  | 'asset-coverage'
  | 'layout-geometry'
  | 'text-typography'
  | 'runtime-viewport'
  | 'polish-stop';

interface VisualRefinementLoopContractV0 {
  schemaVersion: 'delivery-runner.visual-refinement-loop.v0';

  target: {
    requirementId: string;
    changeId: string;
    sourceId: string;
  };

  state: {
    phase: VisualRefinementPhase;
    iteration: number;
    maxIterations: number;
    previousMismatchRatio?: number;
    currentMismatchRatio?: number;
    noImprovementCount: number;
  };

  artifacts: {
    sourceMetadataPath?: string;
    designIrPath?: string;
    generatedProjectPath?: string;
    screenshotPath?: string;
    diffPath?: string;
    verificationReportPath?: string;
    deliveryReportPath?: string;
    deployDryRunPath?: string;
  };

  evidence: VisualRefinementEvidence;
  gates: VisualRefinementGateSet;
  decision?: VisualRefinementDecision;
}
```

This shape is illustrative. The implementation should keep names consistent with the repository's TypeScript style and existing delivery report contracts.

## Evidence Model

The evidence model should be projected from existing artifacts rather than duplicating business logic inside the loop contract.

Minimum evidence groups:

- Source evidence: `sourceMode`, source artifact paths, node tree hash, baseline hash, capture timestamp, provider export failures, source warnings.
- Structure evidence: discovered/classified/ambiguous sections, source-backed section ids, generated section count.
- Text evidence: total/mapped/unmapped text counts and unmapped node ids.
- Asset evidence: candidates/referenced/exported/failed/deferred counts, generated asset count, broken asset request count.
- Runtime evidence: build status, browser status, screenshot status, preview URL, viewport assumptions, runtime warnings when available.
- Visual evidence: baseline path, screenshot path, diff path, mismatch ratio, mismatch pixels, threshold, visual diff status, review gate, known differences, manual follow-ups, blockers.
- Handoff evidence: deploy dry-run path, provider, mode, expected URL.

## Decision Model

The contract should distinguish multiple outcomes, not just pass/fail:

```typescript
type VisualRefinementDecision =
  | { action: 'continue-same-phase'; reason: string }
  | { action: 'advance-phase'; nextPhase: VisualRefinementPhase; reason: string }
  | { action: 'rollback-change'; reason: string }
  | { action: 'request-human-review'; question: string }
  | { action: 'open-new-change'; proposedScope: string; reason: string }
  | { action: 'stop-and-archive'; reason: string };
```

Decision records should preserve enough context to explain why a loop continued, stopped, rolled back, or escalated to human review.

## Functional Requirements

### FR-001: Contract Schema

Define a versioned visual refinement loop contract schema with target, state, phase, artifacts, evidence, gates, and decision fields.

### FR-002: Phase Gate Evaluation

Provide deterministic gate evaluation for each visual refinement phase using existing evidence fields.

### FR-003: Evidence Projection

Project current `DeliveryReport` and `VerificationReport` data into the visual refinement evidence model without changing the existing reports' public shape.

### FR-004: Iteration Ledger

Write a durable iteration ledger entry that records phase, source mode, artifact hashes, mismatch before/after, dominant gap, owner package, files changed, tests run, decision, and evidence paths.

### FR-005: Runtime-Agnostic Execution Boundary

Expose a minimal runtime contract that can be executed by a simple local loop now and adapted to other loop runtimes later.

### FR-006: Experiment 01 Adapter

Provide an Experiment 01-oriented adapter or helper that can evaluate the current delivery artifacts against the visual refinement contract.

### FR-007: Human Review Checkpoint

Represent manual review findings such as wide-browser layout issues as first-class evidence or decision input.

### FR-008: Negative Result Handling

Represent regressions, neutral probes, inconclusive results, and disabled-by-default evidence so failed hypotheses are not lost.

## Acceptance Criteria

- AC-001: Given a current Experiment 01 delivery report and verification report, the system can produce a `delivery-runner.visual-refinement-loop.v0` contract/evidence object without rerunning source ingest.
- AC-002: The evidence object includes source, structure, text, asset, runtime, visual, and handoff evidence groups.
- AC-003: The evidence object preserves `mismatchRatio`, `mismatchPixels`, `maxMismatchRatio`, `reviewGate`, `knownDifferences`, `manualFollowUps`, and blockers.
- AC-004: The evidence object records source artifact hash and baseline image hash when present.
- AC-005: The phase gate evaluator can classify the current Experiment 01 evidence as ready for `polish-stop` when visual diff passes, blockers are empty, and maintainability guardrails are satisfied.
- AC-006: The phase gate evaluator can identify earlier-phase blockers when source mode is fallback, section coverage is incomplete, asset exports fail, broken asset requests exist, screenshot comparison cannot run, or review gate is active.
- AC-007: The decision model can represent continue, advance, rollback, human review, open-new-change, and stop-and-archive outcomes.
- AC-008: The iteration ledger writer creates a machine-readable file under the configured artifact root and does not include secrets.
- AC-009: Experiment 01 can run the contract evaluation without hand-editing generated page output.
- AC-010: No lower-level package depends on the loop contract or imports `delivery-runner` to understand phases.

## Suggested Implementation Slices

### Slice 1: Contract Types And Fixtures

Project boundary: `delivery-runner`.

- Add contract types for phase, evidence, gate, decision, and iteration record.
- Add fixtures based on the current Experiment 01 delivery and verification reports.
- Verify schema shape with targeted tests.

### Slice 2: Evidence Projection

Project boundary: `delivery-runner`.

- Add a pure projection function from existing delivery/verification report data to visual refinement evidence.
- Preserve source hashes, text coverage, asset coverage, visual diff fields, and handoff evidence.
- Verify with tests that no secret fields are included.

### Slice 3: Phase Gate Evaluator

Project boundary: `delivery-runner`.

- Add deterministic gate evaluation for the methodology phases.
- Verify blockers map to the right phase.
- Verify Experiment 01's current evidence reaches `polish-stop` only when acceptance fields pass.

### Slice 4: Iteration Ledger Writer

Project boundary: `delivery-runner`.

- Add a ledger writer that persists one iteration record under the artifact root.
- Verify it records phase, decision, metrics, artifact paths, tests, changed files, and timestamps.
- Verify it redacts or omits secrets.

### Slice 5: Experiment 01 Contract Evaluation Entry

Project boundary: `delivery-runner` and `run-experiment-01-workflow.mjs` configuration only.

- Add an explicit Experiment 01 contract-evaluation output path.
- Ensure a workflow run can write both the existing delivery report and the new loop ledger/evaluation artifact.
- Verify OpenSpec validation and relevant package tests pass.

## Open Questions

- Should the first ledger format be JSON only, or JSON plus Markdown for human review?
- Should reuse-source become a first-class CLI flag on `run-experiment-01-workflow.mjs`, or remain a test/helper-only API until the loop contract is implemented?
- Should the known `delivery-runner` full-suite provider-asset test failure be fixed before or inside this change?
