## Context

Experiment 01 produced a reusable visual-fidelity methodology after many iterations. The current implementation already has delivery reports, verification reports, Design IR coverage, source metadata, generated project evidence, and OpenSpec task ledgers. The missing piece is a small contract in the orchestration layer that standardizes how a visual refinement loop reads those artifacts, evaluates phase gates, records decisions, and persists iteration history.

## Goals / Non-Goals

**Goals:**

- Keep the loop contract in `packages/delivery-runner`, where end-to-end orchestration already lives.
- Keep lower-level packages as evidence producers rather than loop-runtime participants.
- Define v0 types and pure helpers before adding runtime behavior.
- Project existing report artifacts into loop evidence instead of changing existing report schemas first.
- Make Experiment 01 the first validation target.

**Non-Goals:**

- Do not build an autonomous repair agent.
- Do not add LangGraph, Temporal, or another loop framework.
- Do not modify visual diff thresholds to produce success.
- Do not hand-edit generated business page output.
- Do not make source-adapters, design-understanding, project-generator, verification-loop, or deployment-adapters import delivery-runner loop types.

## Decisions

### Decision: Contract lives in delivery-runner

`delivery-runner` already owns orchestration and final readiness, so it is the correct place to define phase, state, evidence projection, gates, decisions, and ledger output.

Alternative considered: define phases in every package. This would spread orchestration concerns into source, IR, generator, and verification packages and make future runtime adapters harder.

### Decision: Evidence projection wraps existing reports

The first version should project from `DeliveryReport` and `VerificationReport` instead of replacing them.

Alternative considered: change every package to emit loop-native evidence. That is too invasive for v0 and would make the contract harder to validate incrementally.

### Decision: Phase gates are deterministic and conservative

Gate evaluation should advance only when evidence is present and blockers are absent. When evidence is stale, missing, ambiguous, or contradictory, the decision should point back to the owning phase.

Alternative considered: let an agent infer phase transitions from natural-language reports. That preserves flexibility but loses auditability.

### Decision: Runtime adapters are future work

The contract should allow future `SimpleLoopRuntime`, state-machine, or durable-workflow adapters, but v0 should not depend on any of them.

Alternative considered: implement a generic runtime now. That risks over-abstracting before the Experiment 01 contract has proven useful.

### Decision: Ledger is both resume aid and audit trail

Iteration records should capture enough context to explain why a change was kept, rejected, rolled back, or escalated. This is especially important for negative probes such as font changes that look source-correct but worsen mismatch.

Alternative considered: rely on git history and chat logs. Those are useful but not structured enough for future agents to resume safely.

## Risks / Trade-offs

- Contract grows too generic → keep v0 scoped to Figma-to-site visual refinement and Experiment 01 evidence.
- Gate rules become too rigid → keep decisions explainable and allow human review / open-new-change outcomes.
- Evidence projection duplicates report fields → project existing fields without changing report schemas in the first slice.
- Ledger becomes noisy → record one entry per meaningful iteration or decision, not every throwaway shell probe.
- Current delivery-runner full-suite failure blocks archive → either fix it during implementation or explicitly disposition it before marking the change complete.

## Migration Plan

1. Add contract types and fixtures in `packages/delivery-runner`.
2. Add projection helpers from existing reports to visual refinement evidence.
3. Add phase gate evaluation and decision output.
4. Add iteration ledger writer under the existing artifact root.
5. Wire Experiment 01 workflow to optionally emit the loop evaluation artifact.
6. Keep existing delivery and verification report schemas stable unless a later change explicitly modifies them.

Rollback strategy:

- Because v0 is additive, rollback can remove the loop evaluation artifact generation and contract helpers without changing existing delivery behavior.
- Existing source, Design IR, generated project, verification, and deployment report flows should continue to work if the loop contract is disabled.

## Open Questions

- Should the first ledger output be JSON only, or JSON plus Markdown for human-friendly review?
- Should reuse-source become a first-class CLI flag in `run-experiment-01-workflow.mjs`, or remain an internal API until the contract proves useful?
- Should the known provider-asset delivery-runner test failure be fixed as a prerequisite task or handled inside this change's first implementation slice?
