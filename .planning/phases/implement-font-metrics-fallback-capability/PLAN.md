---
phase: implement-font-metrics-fallback-capability
plan: 01
type: execute
wave: 1
generated_by: codex-fallback
source_change: openspec/changes/implement-font-metrics-fallback-capability
handoff: .planning/phases/implement-font-metrics-fallback-capability/OPEN_SPEC_HANDOFF.md
risk_class: medium packages implementation
review_status: reviewed
depends_on: []
files_modified:
  - packages/project-generator/src/typography-capability.ts
  - packages/project-generator/src/typography-css.ts
  - packages/project-generator/src/index.ts
  - packages/project-generator/test/nextjs-generator.test.ts
  - docs/architecture/project-generator.md
  - .planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
  - .planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
autonomous: true
requirements:
  - project-generator-font-metrics-fallback
user_setup: []
must_haves:
  truths:
    - OpenSpec owns the behavior contract for Font Metrics and Fallback.
    - project-generator compiles explicit Design IR typography facts and must not infer hidden design intent from experiment identity.
    - Typography mismatch attribution maps to problem-space category 7 or remains unclassified with evidence.
    - Implementation completion and capability promotion are separate claims.
  artifacts:
    - packages/project-generator/src/typography-capability.ts
    - packages/project-generator/src/typography-css.ts
    - packages/project-generator/test/nextjs-generator.test.ts
    - .planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md
    - .planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md
  key_links:
    - .planning/phases/implement-font-metrics-fallback-capability/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/implement-font-metrics-fallback-capability/tasks.md.
    - openspec/changes/implement-font-metrics-fallback-capability/specs/project-generator-font-metrics-fallback/spec.md defines the behavior contract.
---

<objective>
Implement the Font Metrics and Fallback capability as the first systematic `project-generator` capability slice.

Purpose: move typography handling from scattered generator helpers into an explicit deterministic capability seam that compiles Design IR typography facts, preserves fallback behavior, and records degraded or unclassified evidence when source facts are missing.
Output: focused TypeScript modules, tests, verification evidence, and summary artifacts sufficient to claim implementation completion but not universal mismatch reduction.
</objective>

<execution_context>
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/workflows/execute-plan.md
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/implement-font-metrics-fallback-capability/CONTEXT.md
@.planning/phases/implement-font-metrics-fallback-capability/OPEN_SPEC_HANDOFF.md
@openspec/changes/implement-font-metrics-fallback-capability/proposal.md
@openspec/changes/implement-font-metrics-fallback-capability/design.md
@openspec/changes/implement-font-metrics-fallback-capability/tasks.md
@openspec/changes/implement-font-metrics-fallback-capability/specs/project-generator-font-metrics-fallback/spec.md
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

- Goals: define and implement a deterministic typography capability seam for Design IR font metrics and fallback behavior; preserve degraded and unclassified reporting; gather evidence for implementation completion.
- Non-Goals: do not implement Layout Stack, Responsive Constraints, token promotion, asset/vector handling, full typography inference, or universal mismatch reduction claims.
- Success Criteria: delta spec requirements are implemented or explicitly blocked; focused modules exist; tests cover supported, missing, ambiguous, and forbidden identity-based behavior; verification evidence is recorded.
- Guardrails: no experiment id/file key/node id/page name/benchmark identity branching; no hidden Design IR inference; no unchecked promotion claim; future TypeScript changes are split into focused modules instead of growing `index.ts`.
- Boundary: primary write scope is `packages/project-generator/**` plus OpenSpec/GSD/docs evidence; cross-project implementation requires split or explicit follow-up.

<tasks>

<task type="auto">
  <name>Task 1: Characterize current typography behavior</name>
  <files>.planning/phases/implement-font-metrics-fallback-capability/typography-characterization.md</files>
  <read_first>packages/project-generator/src/index.ts, packages/project-generator/test/nextjs-generator.test.ts, openspec/changes/implement-font-metrics-fallback-capability/tasks.md</read_first>
  <action>Create a concise characterization artifact describing current typography tokens, inline text style emission, font asset copying, `@font-face` output, fallback stack construction, centered-text fallback offset, existing tests, and known unknowns. Classify known typography issues as category 7 or `unclassified` with rationale.</action>
  <verify>rg -n "Typography and text layout|font asset|@font-face|fallback stack|centered-text|unclassified|category 7" .planning/phases/implement-font-metrics-fallback-capability/typography-characterization.md</verify>
  <acceptance_criteria>
    - Current behavior references concrete repo paths and functions.
    - At least one regression fixture candidate and one holdout or cross-experiment rationale are identified or recorded as limitations.
    - No implementation work starts before characterization is recorded.
  </acceptance_criteria>
  <done>OpenSpec tasks 2.1-2.4 and decision governance tasks 1.1-1.5 have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 2: Add typography capability seam tests</name>
  <files>packages/project-generator/test/nextjs-generator.test.ts</files>
  <read_first>openspec/changes/implement-font-metrics-fallback-capability/specs/project-generator-font-metrics-fallback/spec.md, .planning/phases/implement-font-metrics-fallback-capability/typography-characterization.md</read_first>
  <action>Add tests for the desired typography capability behavior before implementation. Cover supported explicit typography facts, unavailable font fallback, ambiguous or missing facts producing degraded reporting, and a hard guard that generation does not branch on experiment identity fields.</action>
  <verify>node --experimental-strip-types --test packages/project-generator/test/nextjs-generator.test.ts</verify>
  <acceptance_criteria>
    - Tests fail before implementation for new behavior or the red/green limitation is recorded in VERIFICATION.md.
    - Tests use public project-generator behavior or focused exported seam APIs, not private implementation details that prevent refactoring.
    - Forbidden identity-based behavior is covered by a test or explicit N/A reason.
  </acceptance_criteria>
  <done>OpenSpec tasks 0.3, 4.1, 4.2, and 5.2 have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 3: Implement focused typography modules</name>
  <files>packages/project-generator/src/typography-capability.ts, packages/project-generator/src/typography-css.ts, packages/project-generator/src/index.ts</files>
  <read_first>packages/project-generator/src/index.ts, packages/project-generator/test/nextjs-generator.test.ts, openspec/changes/implement-font-metrics-fallback-capability/design.md</read_first>
  <action>Extract font stack construction, font-face CSS rendering, supported metric emission, stable fallback decisions, and degraded reason representation into focused typography modules. Route existing Next.js generation through the seam while keeping public entrypoints stable and minimizing `index.ts` changes.</action>
  <verify>node --experimental-strip-types --test packages/project-generator/test/nextjs-generator.test.ts</verify>
  <acceptance_criteria>
    - Existing generated output remains compatible unless a spec-backed test documents the change.
    - Missing or ambiguous typography facts produce deterministic fallback/degraded evidence instead of hidden intent.
    - New behavior is not keyed to experiment id, file key, node id, page name, or benchmark identity.
    - `index.ts` delegates to focused modules rather than absorbing the new capability.
  </acceptance_criteria>
  <done>OpenSpec tasks 4.2-4.4 and 5.1-5.4 have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 4: Update docs and evidence surfaces</name>
  <files>docs/architecture/project-generator.md, packages/project-generator/README.md, .planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md</files>
  <read_first>docs/architecture/project-generator.md, docs/architecture/project-generator-system-roadmap.md, openspec/changes/implement-font-metrics-fallback-capability/design.md</read_first>
  <action>Update architecture or package documentation only if the implementation introduces new module seams, degraded reporting semantics, or verification expectations. Create VERIFICATION.md with exact command outputs, evidence paths, skipped-check reasons, and the distinction between implementation completion and capability promotion.</action>
  <verify>rg -n "Font Metrics|typography|degraded|promotion|implementation completion|agent-fabric generate --target . --runtime all --check" .planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md docs/architecture/project-generator.md packages/project-generator/README.md</verify>
  <acceptance_criteria>
    - Documentation updates match implemented behavior and do not overclaim mismatch reduction.
    - Verification evidence records browser or visual-diff blockers if they cannot run locally.
    - Runtime generation drift is checked with all runtimes when docs or registry change.
  </acceptance_criteria>
  <done>OpenSpec tasks 5.5 and 6.1-6.5 have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 5: Complete OpenSpec tasks and handoff summary</name>
  <files>openspec/changes/implement-font-metrics-fallback-capability/tasks.md, .planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md</files>
  <read_first>.planning/phases/implement-font-metrics-fallback-capability/OPEN_SPEC_HANDOFF.md, .planning/phases/implement-font-metrics-fallback-capability/VERIFICATION.md, openspec/changes/implement-font-metrics-fallback-capability/tasks.md</read_first>
  <action>Mark OpenSpec tasks complete only when each has supporting evidence. Write SUMMARY.md with changed files, behavior implemented, evidence, limitations, unclassified status, promotion status, and next steps. Do not mark handoff complete until the Agent Fabric completion check passes.</action>
  <verify>openspec validate implement-font-metrics-fallback-capability --strict && openspec status --change implement-font-metrics-fallback-capability && node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check && node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target . && git diff --check && node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change implement-font-metrics-fallback-capability --phase implement-font-metrics-fallback-capability --check</verify>
  <acceptance_criteria>
    - OpenSpec tasks are checked only after matching evidence exists.
    - SUMMARY.md separates implemented capability behavior from promotion readiness.
    - Handoff completion check passes before reporting ready-to-archive.
  </acceptance_criteria>
  <done>OpenSpec tasks 7.1-7.4 have supporting evidence.</done>
</task>

</tasks>

<verification>
Before declaring this phase complete:
- [ ] node --experimental-strip-types --test packages/project-generator/test/nextjs-generator.test.ts
- [ ] openspec validate implement-font-metrics-fallback-capability --strict
- [ ] openspec status --change implement-font-metrics-fallback-capability
- [ ] node --experimental-strip-types ../agent-fabric/src/cli.ts generate --target . --runtime all --check
- [ ] node --experimental-strip-types ../agent-fabric/src/cli.ts doctor --target .
- [ ] git diff --check
- [ ] node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change implement-font-metrics-fallback-capability --phase implement-font-metrics-fallback-capability --check
</verification>

<success_criteria>

- Typography capability behavior is implemented behind focused project-generator modules.
- Existing generator entrypoints remain compatible.
- Unsupported or ambiguous typography input creates deterministic fallback/degraded evidence.
- Typography mismatch attribution uses category 7 or preserves `unclassified`.
- Fresh tests and verification evidence support all checked OpenSpec tasks.
- Capability promotion is not claimed unless required evidence exists.

</success_criteria>

<output>
After completion, create `.planning/phases/implement-font-metrics-fallback-capability/SUMMARY.md`.
</output>
