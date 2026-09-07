# Proposal: add-font-metrics-baseline-sync-drift-decision-path

## Problem

Font Metrics deterministic replay candidates now exist and pass covered visual evidence with exact generated dependency declarations, but accepted baseline replacement is still blocked because the official baseline update path only sees generated-source drift as blocking `semantic-output-drift`. The current gate cannot consume a scoped Font Metrics baseline-sync decision that says which generated-source drift is authorized for this replay candidate and which drift must remain blocking.

Without this path, the project has two bad options: manually copy accepted artifacts, which bypasses governance, or globally weaken generated-source drift classification, which would let unrelated semantic output drift pass. The required next step is a narrow, fail-closed decision path that allows Font Metrics baseline-sync evidence to be represented without changing default generator behavior or updating accepted baselines in the same change.

## Change Classification

- Risk level: medium
- Change type: implementation + verification + workflow governance
- Minimum loop applicability: Characterize the blocked Font Metrics replay baseline-sync evidence; Select a narrow decision path rather than broad drift weakening; Contract explicit decision shape, allowed classifications, and fail-closed behavior; Compile a bounded baseline-sync evaluation seam only; Prove with unit/fixture checks, candidate replay report checks, OpenSpec validation, Agent Fabric checks, protected-scope checks, and architecture drift review.

## Affected Foundations

- Layered problem space plus `unclassified`: the path must keep unclassified/high-impact drift blocking and distinguish Font Metrics expected drift from unrelated semantic output drift.
- Authoritative Design IR contract: the path must not infer design intent or mutate Design IR facts; it only classifies generated-source drift for a scoped baseline-sync candidate.
- Deterministic generator compilation seam: default generator output remains unchanged; the path consumes replay candidate evidence produced by explicit generation profiles.
- Visual evidence and regression acceptance: visual evidence remains required for output-affecting accepted baseline replacement, but this change itself must not update accepted visual artifacts or claim mismatch improvement.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `sync-font-metrics-baseline-from-replay-candidates`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync drift decision path
- Problem-space category: Typography / Font Metrics and Fallback; Generated-source drift normalization
- Open `unclassified` findings: generated-source drift stays blocking when not explicitly classified as Font Metrics expected drift, metadata/path drift, dependency-deterministic drift, or another non-blocking allowed class
- Evidence consumed: `sync-font-metrics-baseline-from-replay-candidates`, `add-font-metrics-only-baseline-candidate-replay-seam`, candidate `baseline-comparison.json` files, visual reports, and exact dependency manifests
- Allowed implementation claim: a fail-closed baseline-sync drift decision path exists and can classify scoped Font Metrics replay drift for later baseline-sync evaluation
- Forbidden implementation claim: accepted baseline replacement, Font Metrics promotion, stable mismatch reduction, global generator improvement, or global weakening of `semantic-output-drift`
- Promotion evidence required: separate future promotion-readiness or holdout decision after any accepted baseline-sync; not part of this change

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this change implements a bounded evaluation/decision seam needed before a later baseline-sync change can accept artifacts; it does not perform accepted baseline mutation.
- Why other modes are excluded: `baseline-sync` is excluded because accepted artifacts must not change in this change; `promotion-readiness` is excluded because no capability is being promoted/deferred/killed; `discovery-probe` is excluded because the candidate replay evidence already exists.
- Allowed actions: implement a scoped generated-source drift decision contract and reader/evaluator path, add tests/fixtures, update OpenSpec/GSD planning evidence, and verify the official baseline update remains fail-closed without an explicit valid decision.
- Forbidden actions: update accepted baselines, accepted screenshots, accepted generated source, provider artifacts, or default generator behavior; make `semantic-output-drift` globally non-blocking; promote Font Metrics; claim stable mismatch reduction.
- Required evidence gates: explicit decision schema/contract, fail-closed missing/invalid decision tests, unrelated semantic drift remains blocking, Font Metrics expected drift requires visual evidence and exact scope, dependency determinism is preserved, and protected accepted artifacts remain unchanged.
- Allowed claims: bounded decision path implemented; classified replay drift may become evaluable by a later baseline-sync change if all gates pass.
- Forbidden claims: accepted baseline replacement, promotion, stable mismatch reduction, holdout readiness, global generator improvement, or baseline acceptance.
- Output-affecting: no; generated page output and accepted artifacts must not change.
- Visual Diff Hard Gate: not-applicable for this implementation change because no generated output or accepted visual artifact changes; existing visual evidence must be consumed as a precondition for any later baseline-sync acceptance.
- Stop/split conditions: if implementation requires `packages/project-generator/**` output changes, accepted artifact mutation, provider refresh, broad comparator policy changes, or global non-blocking treatment of semantic drift, stop and split.

## Goals

- Add a fail-closed decision path for Font Metrics baseline-sync generated-source drift.
- Allow only explicitly scoped Font Metrics replay drift to be classified as expected capability drift for baseline-sync evaluation.
- Preserve blocking behavior for missing decisions, invalid decisions, unrelated semantic output drift, dependency instability, and high-impact `unclassified` drift.
- Keep accepted baseline replacement as a separate later `baseline-sync` change.

## Non-Goals

- Do not update accepted baselines, screenshots, generated accepted source, provider artifacts, or evidence/accepted artifacts.
- Do not change default generator output.
- Do not promote Font Metrics or any generator capability.
- Do not claim stable mismatch reduction or global generator improvement.
- Do not make `semantic-output-drift` globally non-blocking.

## Proposed Change

Introduce a scoped Font Metrics baseline-sync drift decision path that the candidate evaluation/update flow can consume. The path should read an explicit decision artifact or structured decision input, validate candidate run id, profile, experiment scope, allowed paths, evidence references, visual gate status, dependency determinism, and forbidden claims, then convert only the authorized Font Metrics drift items into non-blocking expected-capability drift for baseline-sync evaluation. Missing or invalid decisions must fail closed.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-font-metrics-fallback`: records how Font Metrics baseline-sync replay drift can be explicitly authorized without accepting baselines in the same change.
- `generated-source-drift-normalization`: records fail-closed scoped baseline-sync drift decision behavior and forbids global semantic drift weakening.

## Minimum Slice Rationale

- Why this is the smallest safe change: it adds only the decision path required by the last `split-investigation` blocker and does not attempt another baseline replacement.
- Why broader work is deferred: accepted artifact replacement, promotion, holdout evidence, and Experiment 03 remain separate gates.
- What would make this change stop, split, or be re-scoped: any need to mutate accepted artifacts, change `project-generator` output, refresh provider source, or broaden drift policy beyond explicit Font Metrics replay decisions.

## Affected Projects

- Project: `delivery-runner`
- Reason: candidate evaluation and official baseline update eligibility consume generated-source drift evidence.
- Boundary impact: implementation may touch focused modules under `packages/delivery-runner/**`; no `packages/project-generator/**` edits are planned. If TypeScript changes are needed, keep logic modular and do not grow `index.ts` with decision logic.

## Success Criteria

- OpenSpec proposal, design, tasks, and delta specs are complete and valid.
- GSD handoff is initialized and Roadmap has a phase entry.
- The implementation plan requires fail-closed handling for missing/invalid decisions and unrelated semantic drift.
- The implementation plan forbids accepted baseline mutation and promotion/mismatch-improvement claims.
- `openspec validate add-font-metrics-baseline-sync-drift-decision-path --strict`, `openspec status --change add-font-metrics-baseline-sync-drift-decision-path`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` pass after initialization.

## Issue Analysis Governance

- Required: yes
- Reason: this change is created because of a non-trivial gate/evidence issue affecting generated-source drift, baseline-sync, accepted artifact replacement, promotion boundaries, and workflow routing.
- Problem Type: Generated-Source Drift, Baseline Sync Gate, Evidence Sufficiency, Workflow Routing Gate
- Affected Gate: Generated Source Drift Gate, Baseline Sync Gate, Visual Diff Hard Gate, Promotion Gate, Archive/Handoff Gate
- Allowed Claims: a scoped fail-closed drift decision path was specified or implemented
- Forbidden Claims: baseline accepted, promotion, stable mismatch reduction, global generator improvement, or generated-source gate bypass

## Visual Diff Hard Gate

- Required: no
- Reason: this change is non-output-affecting and must not update generated output or accepted visual artifacts.
- Required evidence when `yes`: N/A for this change; later baseline-sync acceptance must cite generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: if execution changes generated output or accepted visual artifacts, stop and split into an output-affecting or baseline-sync change with Visual Diff Hard Gate evidence.

## Drift Expectations

- Architecture docs expected to change: no additional architecture change expected beyond the already-updated roadmap unless implementation discovers a durable policy gap.
- OpenSpec specs expected to change: yes, `project-generator-font-metrics-fallback` and `generated-source-drift-normalization` delta specs.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: GSD phase evidence only; accepted baselines and provider artifacts must remain unchanged.

## Open Questions

- None blocking for initialization. Execution must choose the minimal representation for the explicit drift decision artifact/input.
