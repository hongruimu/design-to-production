---
phase: tighten-format-only-drift-classification
plan: 01
type: execute
wave: 1
generated_by: codex-fallback
source_change: openspec/changes/tighten-format-only-drift-classification
handoff: .planning/phases/tighten-format-only-drift-classification/OPEN_SPEC_HANDOFF.md
risk_class: medium delivery-runner evidence gate
review_status: reviewed
depends_on:
  - implement-generated-source-comparator-dependency-determinism
files_modified:
  - packages/delivery-runner/src/generated-source-comparator.ts
  - packages/delivery-runner/test/generated-source-comparator.test.ts
  - openspec/changes/tighten-format-only-drift-classification/tasks.md
  - .planning/phases/tighten-format-only-drift-classification/format-only-drift-characterization.md
  - .planning/phases/tighten-format-only-drift-classification/VERIFICATION.md
  - .planning/phases/tighten-format-only-drift-classification/SUMMARY.md
autonomous: true
requirements:
  - generated-source-drift-normalization: Drift classes are separated by semantic risk
user_setup: []
must_haves:
  truths:
    - Code-like generated-source drift must fail closed unless deterministic file-type-specific equivalence evidence proves it is format-only.
    - Broad whitespace, punctuation, or semicolon normalization is not enough to prove code-like source equivalence.
    - This phase must not alter generated page output, project-generator behavior, accepted evidence, baselines, promotion state, or mismatch claims.
  artifacts:
    - focused comparator regression tests
    - minimal comparator classification update
    - GSD verification and summary evidence
  key_links:
    - .planning/phases/tighten-format-only-drift-classification/OPEN_SPEC_HANDOFF.md links this plan to OpenSpec tasks.
    - openspec/changes/tighten-format-only-drift-classification/specs/generated-source-drift-normalization/spec.md defines the behavior delta.
---

# Plan: tighten-format-only-drift-classification

## Phase Goal

Make `format-only-drift` conservative for code-like generated-source files so comparator evidence cannot accidentally mark semantic source drift as non-blocking.

## Context

- Active OpenSpec change: `tighten-format-only-drift-classification`.
- GSD phase: `tighten-format-only-drift-classification`.
- Primary implementation boundary: `packages/delivery-runner/**`.
- Non-output scope: no project-generator package changes, generated page output changes, accepted evidence, baseline updates, screenshot updates, promotion claims, or mismatch-improvement claims.
- Prior dependency: `implement-generated-source-comparator-dependency-determinism` introduced broad whitespace-based `format-only-drift`; this phase tightens that classification.

## OpenSpec Coverage

- Goals: fail closed for code-like generated-source files when only broad formatting normalization evidence exists; preserve deterministic comparator reports; keep metadata/path and dependency drift behavior unchanged.
- Non-goals: full AST equivalence, formatter round-trip equivalence, generator output changes, accepted baseline replacement, capability promotion, stable mismatch reduction.
- Success Criteria: tests prove code-like string/JSX/template-literal drift is blocking; tests preserve metadata/path and dependency behavior; all workflow checks pass.
- Guardrails: candidate completion may use only classified, evidenced, owned, non-blocking drift; ambiguous code-like source drift remains blocking.
- Boundary: delivery-runner comparator and tests plus active OpenSpec/GSD artifacts.
- Modified capability: `generated-source-drift-normalization`.

## Issue Analysis

- Problem: broad whitespace/semicolon normalization can under-classify semantic generated-source drift as `format-only-drift`.
- Problem Type: Evidence Gap + Implementation Defect + Gate Bypass Risk.
- Affected Gate: Candidate Implementation Gate, Generated-Source Baseline Gate, Baseline Sync Gate, Promotion Gate, Archive Gate.
- Evidence Observed: existing comparator normalizes whitespace and semicolons for all files before non-blocking classification.
- Root Cause: comparator lacks file-type-specific semantic equivalence proof but treats normalized equality as safe.
- Decision: code-like files require stronger proof; otherwise they classify as blocking semantic drift.
- Allowed Claims: comparator `format-only-drift` classification is more conservative.
- Forbidden Claims: stable mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement.

## Execution Tasks

<tasks>

<task type="auto">
  <name>Task 1: Characterize broad format-only behavior</name>
  <files>.planning/phases/tighten-format-only-drift-classification/format-only-drift-characterization.md</files>
  <steps>
    <step>Document current normalization behavior and why code-like files are risky.</step>
    <step>List code-like extensions that should fail closed.</step>
    <step>Record allowed and forbidden claims.</step>
  </steps>
  <verification>Characterization names affected gates and non-output scope.</verification>
</task>

<task type="auto">
  <name>Task 2: Add failing comparator tests</name>
  <files>packages/delivery-runner/test/generated-source-comparator.test.ts</files>
  <steps>
    <step>Add tests for string, JSX/text, or template-literal semantic drift that currently normalizes equal.</step>
    <step>Assert these cases classify as blocking semantic drift, not format-only drift.</step>
  </steps>
  <verification>Targeted tests fail before production code changes.</verification>
</task>

<task type="auto">
  <name>Task 3: Tighten comparator classification</name>
  <files>packages/delivery-runner/src/generated-source-comparator.ts</files>
  <steps>
    <step>Add code-like extension detection.</step>
    <step>Skip broad format-only classification for code-like files.</step>
    <step>Keep dependency and metadata/path classification order unchanged.</step>
  </steps>
  <verification>Targeted tests pass after minimal implementation.</verification>
</task>

<task type="auto">
  <name>Task 4: Verify gates and record evidence</name>
  <files>openspec/changes/tighten-format-only-drift-classification/tasks.md, .planning/phases/tighten-format-only-drift-classification/VERIFICATION.md, .planning/phases/tighten-format-only-drift-classification/SUMMARY.md</files>
  <steps>
    <step>Run delivery-runner, clean-checkout, OpenSpec, Agent Fabric, and diff checks.</step>
    <step>Record no output, baseline, screenshot, or project-generator changes.</step>
    <step>Update OpenSpec tasks only after evidence exists.</step>
  </steps>
  <verification>Handoff complete check passes and next safe state is ready-to-archive.</verification>
</task>

</tasks>

## Verification Strategy

- Command: `node --experimental-strip-types --test packages/delivery-runner/test/generated-source-comparator.test.ts`.
- Command: `npm run test:delivery-runner`.
- Command: `npm run test:clean-checkout`.
- Command: `npx openspec validate tighten-format-only-drift-classification --strict`.
- Command: `npx agent-fabric doctor --target .`.
- Command: `npx agent-fabric generate --target . --runtime all --check`.
- Command: `git diff --check`.

## Drift Handling

- Visual Diff Hard Gate: not applicable because generated page output must not change.
- Accepted evidence drift: forbidden.
- Generator output drift: forbidden.
- Architecture drift: no durable architecture docs expected unless comparator lifecycle guidance changes.
- Claim boundaries: implementation may claim more conservative comparator classification only.
