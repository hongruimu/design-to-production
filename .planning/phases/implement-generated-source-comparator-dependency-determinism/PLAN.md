---
phase: implement-generated-source-comparator-dependency-determinism
plan: 01
type: execute
wave: 1
generated_by: codex-fallback
source_change: openspec/changes/implement-generated-source-comparator-dependency-determinism
handoff: .planning/phases/implement-generated-source-comparator-dependency-determinism/OPEN_SPEC_HANDOFF.md
risk_class: medium delivery-runner evidence comparator
review_status: reviewed
depends_on:
  - classify-generated-source-drift-for-candidate-gates
files_modified:
  - packages/delivery-runner/src/generated-source-comparator.ts
  - packages/delivery-runner/src/generated-source-dependency-drift.ts
  - packages/delivery-runner/src/generated-source-drift.ts
  - packages/delivery-runner/src/experiment-candidate-result.ts
  - packages/delivery-runner/src/experiment-candidate-evaluation.ts
  - packages/delivery-runner/test/generated-source-comparator.test.ts
  - packages/delivery-runner/test/experiment-candidate-evaluation.test.ts
  - packages/delivery-runner/test/experiment-provider-refresh-result.test.ts
  - .planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md
  - openspec/changes/implement-generated-source-comparator-dependency-determinism/tasks.md
  - .planning/phases/implement-generated-source-comparator-dependency-determinism/VERIFICATION.md
  - .planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md
autonomous: true
requirements:
  - generated-source-drift-normalization: Generated-source drift inventory is complete
  - generated-source-drift-normalization: Drift classes are separated by semantic risk
  - generated-source-drift-normalization: Generated-source comparator emits deterministic reports
  - generated-source-drift-normalization: Dependency drift determinism is explicit
  - generated-source-drift-normalization: Comparator output preserves claim boundaries
user_setup: []
must_haves:
  truths:
    - Comparator evidence production is required before future output capability claims can rely on generated-source drift classifications.
    - Strict accepted-baseline replay must continue to fail when generated-source tree hash differs.
    - Candidate completion may use only classified, evidenced, owned, non-blocking drift plus required visual/runtime gates.
    - This phase must not alter generated page output, project-generator behavior, accepted evidence, baselines, promotion state, or mismatch claims.
  artifacts:
    - focused generated-source comparator and dependency determinism modules under packages/delivery-runner/src
    - delivery-runner tests for comparator inventory, classification, dependency drift, candidate evaluation consumption, and baseline guards
    - .planning/phases/implement-generated-source-comparator-dependency-determinism/VERIFICATION.md
    - .planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md
  key_links:
    - .planning/phases/implement-generated-source-comparator-dependency-determinism/OPEN_SPEC_HANDOFF.md links this plan to the OpenSpec tasks.
    - openspec/changes/implement-generated-source-comparator-dependency-determinism/specs/generated-source-drift-normalization/spec.md defines the behavior delta.
---

# Plan: implement-generated-source-comparator-dependency-determinism

## Phase Goal

Implement a deterministic delivery-runner generated-source comparator and dependency determinism seam that produces machine-readable drift evidence for candidate gates, without changing `project-generator` output, accepted baselines, Visual Diff Hard Gate requirements, promotion state, or mismatch-improvement claims.

## Context

- Active OpenSpec change: `implement-generated-source-comparator-dependency-determinism`.
- GSD phase: `implement-generated-source-comparator-dependency-determinism`.
- Primary implementation boundary: `packages/delivery-runner/**`.
- Non-output scope: no project-generator package changes, no generated page output changes, no accepted evidence or baseline updates.
- Prior dependency: `classify-generated-source-drift-for-candidate-gates` introduced candidate gate consumption of generated-source drift evidence; this phase must produce that evidence deterministically.

## OpenSpec Coverage

- Goals: deterministic file-level generated-source diff inventory, dependency-drift determinism policy, comparator report shape, candidate evaluation consumption, strict replay preservation, baseline-update guard preservation.
- Non-goals: generator output changes, accepted baseline replacement, capability promotion, stable mismatch reduction, global generator improvement, full semantic TypeScript analysis.
- Success Criteria: comparator reports include stable file inventories and classifications; dependency drift fails closed without determinism evidence; candidate evaluation consumes comparator output; strict replay and baseline update guards remain covered by tests.
- Guardrails: unknown or under-evidenced drift remains blocking; comparator evidence cannot replace Visual Diff Hard Gate; no accepted evidence or generated output changes are allowed.
- Boundary: primary write scope is `packages/delivery-runner/**`, active OpenSpec change artifacts, and GSD phase artifacts.
- Modified capability: `generated-source-drift-normalization`.

## Five-Step Loop

### 1. Characterize

- Inspect current generated-source hashing in `experiment-evidence-hashing.ts` and generated-source artifact creation in `experiment-generated-source.ts`.
- Inspect current candidate evaluation in `experiment-candidate-evaluation.ts` and baseline update protection in `experiment-baseline-update-manifest.ts`.
- Inspect governed probe source diff report patterns to reuse compatible vocabulary where safe.
- Record current comparison gap and strict replay invariants in a GSD characterization artifact.

### 2. Select

- Select the smallest comparator seam that compares two generated-source trees and emits candidate-gate-compatible drift evidence.
- Keep dependency determinism limited to package manifest and lockfile evidence that can be deterministically checked from files.
- Defer broad semantic source analysis and any generator capability implementation.

### 3. Contract

- Define comparator input: accepted generated-source root, candidate generated-source root, optional generated-at timestamp, optional capability hint, optional dependency policy.
- Define comparator output: compared roots, excluded paths, file inventory, diff items, summary status, allowed claims, forbidden claims, and candidate-gate-compatible `generatedSourceDrift` decision.
- Define dependency rules: package manifest runtime/build-impact fields changing blocks; lockfile-only drift can be non-blocking only with deterministic evidence; unknown dependency drift blocks.
- Define failure modes: missing roots, missing comparator report, under-evidenced drift items, and stale report shape fail closed.

### 4. Compile

- Add focused modules under `packages/delivery-runner/src/` rather than growing `index.ts`:
  - `generated-source-comparator.ts` for directory inventory and diff report creation.
  - `generated-source-dependency-drift.ts` for package/lockfile determinism helpers.
  - focused integration updates in candidate result/evaluation if needed.
- Add tests with temporary generated-source fixture directories only.
- Preserve strict `archive-check` behavior and baseline update guards.

### 5. Prove

- Run `npm run test:delivery-runner`.
- Run `npm run test:clean-checkout`.
- Run `npx openspec validate implement-generated-source-comparator-dependency-determinism --strict`.
- Run `npx agent-fabric doctor --target .`.
- Run `npx agent-fabric generate --target . --runtime all --check`.
- Run `git diff --check`.
- Record evidence and claim boundaries in GSD `VERIFICATION.md` and `SUMMARY.md` before handoff completion.

## Tasks

<tasks>

<task type="auto">
  <name>Task 1: Characterize current source drift evidence</name>
  <files>.planning/phases/implement-generated-source-comparator-dependency-determinism/generated-source-comparator-characterization.md</files>
  <read_first>OpenSpec proposal/design/tasks/spec, current hashing/comparison/evaluation code, governed probe reports</read_first>
  <steps>
    <step>Document current generated-source hash calculation and artifact locations.</step>
    <step>Document how candidate evaluation consumes generated-source drift evidence today.</step>
    <step>Document dependency drift ambiguity and strict replay invariants.</step>
  </steps>
  <verification>Characterization names current gap, affected gates, allowed claims, and forbidden claims.</verification>
</task>

<task type="auto">
  <name>Task 2: Implement deterministic comparator modules</name>
  <files>packages/delivery-runner/src/generated-source-comparator.ts, packages/delivery-runner/src/generated-source-dependency-drift.ts</files>
  <steps>
    <step>Create deterministic tree inventory and file diff records with stable ordering.</step>
    <step>Classify metadata/path, format-only, dependency, expected capability, semantic, and unclassified drift conservatively.</step>
    <step>Record per-item evidence, owner, blocking status, allowed claims, and forbidden claims.</step>
  </steps>
  <verification>Focused comparator tests cover changed, added, removed, unchanged, and deterministic ordering cases.</verification>
</task>

<task type="auto">
  <name>Task 3: Wire comparator into candidate gates</name>
  <files>packages/delivery-runner/src/experiment-candidate-result.ts, packages/delivery-runner/src/experiment-candidate-evaluation.ts</files>
  <steps>
    <step>Make candidate result writing create comparator output when generated-source roots are available.</step>
    <step>Make candidate evaluation prefer comparator-produced generated-source drift evidence when present.</step>
    <step>Keep missing, stale, or blocking comparator evidence fail-closed.</step>
  </steps>
  <verification>Candidate result tests prove baseline-comparison reports include comparator-backed drift evidence.</verification>
</task>

<task type="auto">
  <name>Task 4: Protect baseline and visual gates</name>
  <files>packages/delivery-runner/src/experiment-baseline-update-manifest.ts, packages/delivery-runner/test/experiment-baseline-update*.test.ts</files>
  <steps>
    <step>Ensure comparator evidence alone cannot authorize accepted baseline replacement.</step>
    <step>Ensure output-affecting expected capability drift still requires visual gate evidence.</step>
    <step>Keep `archive-check` strict generated-source hash mismatch failing.</step>
  </steps>
  <verification>Regression tests cover baseline update rejection and strict replay invariants.</verification>
</task>

<task type="auto">
  <name>Task 5: Record verification and complete handoff</name>
  <files>openspec/changes/implement-generated-source-comparator-dependency-determinism/tasks.md, .planning/phases/implement-generated-source-comparator-dependency-determinism/VERIFICATION.md, .planning/phases/implement-generated-source-comparator-dependency-determinism/SUMMARY.md</files>
  <steps>
    <step>Run delivery-runner, clean-checkout, OpenSpec, Agent Fabric, and diff checks.</step>
    <step>Update OpenSpec task checkboxes only for verified work.</step>
    <step>Record no accepted baseline updates and no output-affecting generator changes.</step>
    <step>Run handoff completion checks after evidence is recorded.</step>
  </steps>
  <verification>Handoff complete check passes and next safe state is ready-to-archive.</verification>
</task>

</tasks>

## Verification Strategy

- Command: `npm run test:delivery-runner`.
- Command: `npm run test:clean-checkout`.
- Command: `npx openspec validate implement-generated-source-comparator-dependency-determinism --strict`.
- Command: `npx agent-fabric doctor --target .`.
- Command: `npx agent-fabric generate --target . --runtime all --check`.
- Command: `git diff --check`.

## Drift Handling

- Visual Diff Hard Gate: not applicable to this phase because generated page output must not change.
- Accepted evidence drift: forbidden.
- Generator output drift: forbidden.
- Architecture drift: update docs only if durable comparator workflow semantics are introduced.
- Claim boundaries: implementation may claim deterministic comparator evidence only; it may not claim stable mismatch reduction, promotion, accepted baseline replacement, or global generator improvement.
