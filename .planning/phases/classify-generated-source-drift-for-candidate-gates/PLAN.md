---
phase: classify-generated-source-drift-for-candidate-gates
plan: 01
type: execute
wave: 1
generated_by: codex-fallback
source_change: openspec/changes/classify-generated-source-drift-for-candidate-gates
handoff: .planning/phases/classify-generated-source-drift-for-candidate-gates/OPEN_SPEC_HANDOFF.md
risk_class: medium delivery-runner verification policy
review_status: reviewed
depends_on:
  - implement-responsive-constraints-generator-capability
files_modified:
  - packages/delivery-runner/src/generated-source-drift.ts
  - packages/delivery-runner/src/generated-source-policy.ts
  - packages/delivery-runner/src/experiment-candidate-evaluation.ts
  - packages/delivery-runner/src/experiment-candidate-result.ts
  - packages/delivery-runner/test/experiment-candidate-evaluation.test.ts
  - openspec/changes/classify-generated-source-drift-for-candidate-gates/tasks.md
  - .planning/phases/classify-generated-source-drift-for-candidate-gates/VERIFICATION.md
  - .planning/phases/classify-generated-source-drift-for-candidate-gates/SUMMARY.md
autonomous: true
requirements:
  - generated-source-drift-normalization
user_setup: []
must_haves:
  truths:
    - Strict accepted-baseline replay must continue to fail when generated-source tree hash differs.
    - Candidate implementation may complete only when source drift is classified as non-blocking and required visual/runtime gates pass.
    - Drift classification cannot prove promotion, accepted baseline replacement, stable mismatch reduction, or global generator improvement.
    - This change must not alter generated page output or accepted evidence.
  artifacts:
    - focused generated-source drift and policy modules in packages/delivery-runner/src
    - delivery-runner tests for non-blocking and blocking drift classes
    - .planning/phases/classify-generated-source-drift-for-candidate-gates/VERIFICATION.md
    - .planning/phases/classify-generated-source-drift-for-candidate-gates/SUMMARY.md
  key_links:
    - .planning/phases/classify-generated-source-drift-for-candidate-gates/OPEN_SPEC_HANDOFF.md links this plan to the OpenSpec tasks.
    - openspec/changes/classify-generated-source-drift-for-candidate-gates/specs/generated-source-drift-normalization/spec.md defines the behavior delta.
---

<objective>
Implement generated-source drift classification for candidate implementation gates without weakening strict baseline replay.

Purpose: separate byte-for-byte baseline replay status from implementation-candidate status so visual-safe generator changes can complete with classified non-blocking drift while still forbidding baseline replacement and promotion.
Output: focused delivery-runner modules, evaluator/report updates, tests, and verification artifacts.
</objective>

<execution_context>
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/workflows/execute-plan.md
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/classify-generated-source-drift-for-candidate-gates/CONTEXT.md
@.planning/phases/classify-generated-source-drift-for-candidate-gates/OPEN_SPEC_HANDOFF.md
@.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md
@openspec/changes/classify-generated-source-drift-for-candidate-gates/proposal.md
@openspec/changes/classify-generated-source-drift-for-candidate-gates/design.md
@openspec/changes/classify-generated-source-drift-for-candidate-gates/tasks.md
@openspec/changes/classify-generated-source-drift-for-candidate-gates/specs/generated-source-drift-normalization/spec.md
@openspec/specs/generated-source-drift-normalization/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-issue-analysis-governance.md
@packages/delivery-runner/src/experiment-candidate-evaluation.ts
@packages/delivery-runner/src/experiment-evidence-hashing.ts
@packages/delivery-runner/src/experiment-generated-source.ts
@packages/delivery-runner/test/experiment-candidate-evaluation.test.ts
</context>

## OpenSpec Coverage

- Goals: preserve strict generated-source hash replay, add drift classification for implementation candidates, separate baseline comparison status from candidate gate status, and record claim boundaries.
- Non-Goals: no accepted baseline updates, no generator output changes, no capability promotion, no Visual Diff Hard Gate weakening.
- Success Criteria: tests cover all drift classes, strict replay still fails on hash mismatch, candidate mode can pass with classified non-blocking drift and required evidence, blocking drift remains failed.
- Guardrails: unknowns default to `unclassified`; visual evidence cannot substitute for source classification; source classification cannot substitute for visual evidence; reports must preserve backward-compatible strict status fields.
- Boundary: primary write scope is `packages/delivery-runner/**`, active OpenSpec tasks, and GSD verification/summary artifacts.

<tasks>

<task type="auto">
  <name>Task 1: Characterize current generated-source gate</name>
  <files>.planning/phases/classify-generated-source-drift-for-candidate-gates/generated-source-gate-characterization.md</files>
  <read_first>OpenSpec proposal/design/tasks/spec, current candidate evaluation code, hashing code, Responsive Constraints verification</read_first>
  <steps>
    <step>Record how generated-source hash is calculated and compared today.</step>
    <step>Record why Responsive Constraints produced visual-safe evidence but strict generated-source failed.</step>
    <step>Record strict baseline replay invariants that must not change.</step>
  </steps>
  <verification>Characterization file names the current root cause, affected gates, allowed claims, and forbidden claims.</verification>
</task>

<task type="auto">
  <name>Task 2: Add drift classifier and policy modules</name>
  <files>packages/delivery-runner/src/generated-source-drift.ts, packages/delivery-runner/src/generated-source-policy.ts</files>
  <steps>
    <step>Define drift classes, record shape, summary status, candidate gate status, baseline sync status, allowed claims, and forbidden claims.</step>
    <step>Normalize provided generated-source drift records deterministically and fail closed when evidence, owner, or classification is missing.</step>
    <step>Default unknown or under-evidenced differences to `unclassified` or blocking.</step>
  </steps>
  <verification>Unit tests can construct reports without changing generated output.</verification>
</task>

<task type="auto">
  <name>Task 3: Update candidate evaluation report semantics</name>
  <files>packages/delivery-runner/src/experiment-candidate-evaluation.ts, packages/delivery-runner/src/experiment-candidate-result.ts</files>
  <steps>
    <step>Preserve strict baseline comparison as explicit report fields while top-level `status` remains the candidate gate status used by workflow exit decisions.</step>
    <step>Add candidate implementation fields that distinguish strict baseline failure from classified non-blocking drift, including strict and candidate generated-source status.</step>
    <step>Ensure semantic-output or unclassified drift blocks candidate implementation.</step>
  </steps>
  <verification>Report-shape tests prove candidate gate status and baseline sync status are distinct.</verification>
</task>

<task type="auto">
  <name>Task 4: Add regression tests</name>
  <files>packages/delivery-runner/test/experiment-candidate-evaluation.test.ts, packages/delivery-runner/test/experiment-candidate-update-eligibility.test.ts, packages/delivery-runner/test/experiment-baseline-update-manifest.test.ts, packages/delivery-runner/test/experiment-baseline-update.test.ts, packages/delivery-runner/test/experiment-cached-source-result.test.ts, packages/delivery-runner/test/experiment-provider-refresh-result.test.ts</files>
  <steps>
    <step>Add non-blocking drift tests for metadata/path, dependency, format-only, and expected capability drift.</step>
    <step>Add blocking tests for semantic-output and unclassified drift.</step>
    <step>Add strict replay test proving hash mismatch still fails strict baseline comparison.</step>
  </steps>
  <verification>Targeted delivery-runner tests pass and fail for the intended reasons before implementation is considered complete.</verification>
</task>

<task type="auto">
  <name>Task 5: Record verification and complete handoff</name>
  <files>openspec/changes/classify-generated-source-drift-for-candidate-gates/tasks.md, .planning/phases/classify-generated-source-drift-for-candidate-gates/VERIFICATION.md, .planning/phases/classify-generated-source-drift-for-candidate-gates/SUMMARY.md</files>
  <steps>
    <step>Run delivery-runner, clean-checkout, OpenSpec, Agent Fabric, and diff checks.</step>
    <step>Update OpenSpec task checkboxes only for verified work.</step>
    <step>Record allowed/forbidden claims and note that Visual Diff Hard Gate is preserved but not directly required for this non-output change.</step>
    <step>Run handoff completion checks after evidence is recorded.</step>
  </steps>
  <verification>Handoff complete check passes without accepted baseline or generated page output changes.</verification>
</task>

</tasks>

## Verification Strategy

- Command: `npm run test:delivery-runner`.
- Command: `npm run test:clean-checkout`.
- Command: `npx openspec validate classify-generated-source-drift-for-candidate-gates --strict`.
- Command: `npx agent-fabric doctor --target .`.
- Command: `npx agent-fabric generate --target . --runtime all --check`.
- Command: `git diff --check`.
- Expected evidence: tests pass, no accepted baseline writes, strict hash behavior remains, candidate status separation is visible in report fixtures/tests.
- Risk if skipped: future generator capability changes may be misreported as failed or may bypass source drift gates.

## Drift Handling

- Architecture docs update needed: only if implementation introduces durable terms not already in OpenSpec.
- OpenSpec update needed: active tasks only during execution; main spec updates during archive.
- Agent runtime regeneration needed: not expected.
- Evidence or baseline update needed: no accepted baseline/evidence changes.
- Cross-project split needed: required if solution needs project-generator, verification-loop, or baseline update changes.
