---
phase: implement-responsive-constraints-generator-capability
plan: 01
type: execute
wave: 1
generated_by: codex-fallback
source_change: openspec/changes/implement-responsive-constraints-generator-capability
handoff: .planning/phases/implement-responsive-constraints-generator-capability/OPEN_SPEC_HANDOFF.md
risk_class: medium packages implementation output-affecting
review_status: reviewed
depends_on:
  - run-first-governed-capability-discovery-probe-batch
files_modified:
  - packages/project-generator/src/responsive-constraints.ts
  - packages/project-generator/src/responsive-css.ts
  - packages/project-generator/src/index.ts
  - packages/project-generator/test/nextjs-generator.test.ts
  - .planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md
  - .planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md
autonomous: true
requirements:
  - project-generator-responsive-constraints
user_setup:
  - Fresh visual diff workflow commands may require user-held provider credentials if source refresh is needed; prefer accepted/reuse-source artifacts when sufficient.
must_haves:
  truths:
    - OpenSpec owns the Responsive Constraints behavior contract.
    - Probe evidence selects Responsive Constraints for implementation only; it does not prove promotion, accepted baseline replacement, stable mismatch reduction, or global generator improvement.
    - Responsive mismatch attribution maps to problem-space category 6 or remains unclassified with evidence.
    - Output-affecting project-generator completion requires fresh browser screenshot and visual diff evidence.
  artifacts:
    - focused project-generator responsive modules instead of large new logic in index.ts
    - tests or fixtures proving deterministic responsive compilation and fallback behavior
    - .planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md
    - .planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md
  key_links:
    - .planning/phases/implement-responsive-constraints-generator-capability/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/implement-responsive-constraints-generator-capability/tasks.md.
    - openspec/changes/implement-responsive-constraints-generator-capability/specs/project-generator-responsive-constraints/spec.md defines the behavior contract.
---

<objective>
Implement the Responsive Constraints generator capability as a bounded `project-generator` output seam.

Purpose: compile explicit Design IR responsive/container facts into deterministic generated output, preserve fallback or degraded behavior when facts are missing, and collect fresh visual/source evidence before claiming implementation completion.
Output: focused TypeScript modules, generator wiring, tests, visual diff evidence, source drift classification, and summary artifacts sufficient to claim implementation within covered evidence scope only.
</objective>

<execution_context>
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/workflows/execute-plan.md
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/implement-responsive-constraints-generator-capability/CONTEXT.md
@.planning/phases/implement-responsive-constraints-generator-capability/OPEN_SPEC_HANDOFF.md
@.planning/phases/run-first-governed-capability-discovery-probe-batch/probe-batch-report.md
@openspec/changes/implement-responsive-constraints-generator-capability/proposal.md
@openspec/changes/implement-responsive-constraints-generator-capability/design.md
@openspec/changes/implement-responsive-constraints-generator-capability/tasks.md
@openspec/changes/implement-responsive-constraints-generator-capability/specs/project-generator-responsive-constraints/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@docs/architecture/project-generator.md
@docs/architecture/design-ir.md
@docs/architecture/design-understanding.md
@docs/architecture/verification-loop.md
@packages/project-generator/src/index.ts
@packages/project-generator/test/nextjs-generator.test.ts
</context>

## OpenSpec Coverage

- Goals: implement a deterministic Responsive Constraints seam in `packages/project-generator/**`, compile explicit responsive/container facts, preserve fallback/degraded reporting, and collect fresh implementation evidence.
- Non-Goals: no promotion, no accepted baseline updates, no stable mismatch-reduction claim, no Layout Stack/Typography/asset rewrite, no hand-edited generated projects, and no protected-scope edits unless split into a separate change.
- Success Criteria: OpenSpec delta requirements are implemented or explicitly blocked; focused modules exist; tests cover supported and unsupported responsive behavior; visual/source evidence is recorded; claims remain bounded.
- Guardrails: no experiment id/file key/node id/page name/benchmark identity branching; no hidden Design IR inference; no probe-only script dependency for normal generation; no output-affecting completion without Visual Diff Hard Gate evidence.
- Boundary: primary implementation write scope is `packages/project-generator/**`; evidence and phase notes may update `.planning/phases/implement-responsive-constraints-generator-capability/**`; durable docs update only when architecture drift is discovered.

<tasks>

<task type="auto">
  <name>Task 1: Characterize current responsive generation path</name>
  <files>.planning/phases/implement-responsive-constraints-generator-capability/responsive-characterization.md</files>
  <read_first>OpenSpec proposal/design/tasks/spec, current project-generator source, archived probe-batch report, project-generator architecture docs</read_first>
  <steps>
    <step>Inspect current generator output flow and identify where viewport, container, wrapping, ordering, and visibility behavior are emitted.</step>
    <step>Map available Design IR facts to Responsive Constraints inputs and record missing or ambiguous facts as unsupported or unclassified.</step>
    <step>Record the minimal implementation seam and kill/split conditions before code changes.</step>
  </steps>
  <verification>Characterization file identifies input facts, generator seam location, fallback path, protected-scope risks, and unclassified findings.</verification>
</task>

<task type="auto">
  <name>Task 2: Define responsive compilation contract in code</name>
  <files>packages/project-generator/src/responsive-constraints.ts, packages/project-generator/src/responsive-css.ts, packages/project-generator/test/nextjs-generator.test.ts</files>
  <steps>
    <step>Add focused modules for responsive input normalization, supported/degraded classification, and CSS/framework output emission.</step>
    <step>Add tests or fixtures for supported responsive facts, missing facts, unsupported facts, and forbidden identity-based branching.</step>
    <step>Ensure generated reports expose whether Responsive Constraints applied, degraded, did not apply, or remained unclassified.</step>
  </steps>
  <verification>Focused tests fail before the seam or assertions are satisfied and pass after implementation.</verification>
</task>

<task type="auto">
  <name>Task 3: Wire seam into generator entrypoint</name>
  <files>packages/project-generator/src/index.ts, packages/project-generator/src/responsive-constraints.ts, packages/project-generator/src/responsive-css.ts</files>
  <steps>
    <step>Connect the Responsive Constraints seam to existing generation without adding large new logic directly to `index.ts`.</step>
    <step>Preserve legacy/default output when supported responsive facts are absent or unsupported.</step>
    <step>Keep normal delivery generation independent of governed probe-only intervention modes.</step>
  </steps>
  <verification>Generated output is deterministic for the same Design IR and does not depend on experiment identity.</verification>
</task>

<task type="auto">
  <name>Task 4: Prove visual and source effects</name>
  <files>.planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md, artifacts or examples phase-scoped evidence paths</files>
  <steps>
    <step>Run focused project-generator checks.</step>
    <step>Regenerate the covered responsive experiment through the normal delivery/generation workflow, using reuse-source unless provider refresh is explicitly required.</step>
    <step>Capture generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and result.</step>
    <step>Classify generated-source drift as expected capability drift, metadata/dependency drift, semantic unrelated drift, or unclassified.</step>
    <step>Record whether visual delta is safer, neutral, or regressed versus the previous generated output within the covered scope.</step>
  </steps>
  <verification>Visual Diff Hard Gate is pass with complete evidence, or the phase stops at `effect-evidence-required` without completion claims.</verification>
</task>

<task type="auto">
  <name>Task 5: Finalize bounded implementation evidence</name>
  <files>openspec/changes/implement-responsive-constraints-generator-capability/tasks.md, .planning/phases/implement-responsive-constraints-generator-capability/VERIFICATION.md, .planning/phases/implement-responsive-constraints-generator-capability/SUMMARY.md</files>
  <steps>
    <step>Update OpenSpec task checkboxes only for verified work.</step>
    <step>Write summary with changed files, issue analysis records, allowed claims, forbidden claims, and follow-up conditions.</step>
    <step>Run OpenSpec validation, Agent Fabric doctor, runtime generation check, and repository formatting/drift checks.</step>
    <step>Run handoff completion checks only after Visual Diff Hard Gate evidence is complete.</step>
  </steps>
  <verification>Handoff can report `ready-to-archive` only when OpenSpec tasks are complete and visual/source evidence satisfies the hard gates.</verification>
</task>

</tasks>

## Verification Strategy

- Command: run focused `project-generator` tests after implementation.
- Command: run the normal delivery/generation workflow for the covered responsive scenario to produce fresh browser screenshot and visual diff evidence.
- Command: `npx openspec validate implement-responsive-constraints-generator-capability --strict`.
- Command: `npx agent-fabric handoff ready --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --check` before execution.
- Command: `npx agent-fabric handoff complete --target . --change implement-responsive-constraints-generator-capability --phase implement-responsive-constraints-generator-capability --check` only after all evidence exists.
- Expected evidence: tests, generated project artifact paths, browser render logs, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, source drift classification, and bounded claim summary.
- Risk if skipped: implementation could be mistaken for promotion, probe evidence could be overclaimed, or responsive output could regress while workflow checks still pass.

## Drift Handling

- Architecture docs update needed: only if implementation reveals a durable Responsive Constraints rule or changes capability lifecycle semantics.
- OpenSpec update needed: update change tasks during execution; main specs update through archive only.
- Agent runtime regeneration needed: not expected unless agent workflow contracts change.
- Evidence or baseline update needed: phase/change-scoped evidence required; accepted baseline changes are out of scope.
- Cross-project split needed: required if missing responsive facts demand `design-understanding` or Design IR changes, or if visual tooling gaps demand `verification-loop` changes.
