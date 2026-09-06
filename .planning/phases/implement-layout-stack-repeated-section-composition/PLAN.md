---
phase: implement-layout-stack-repeated-section-composition
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/implement-layout-stack-repeated-section-composition
handoff: .planning/phases/implement-layout-stack-repeated-section-composition/OPEN_SPEC_HANDOFF.md
risk_class: high output-affecting project-generator capability
review_status: reviewed
depends_on:
  - select-next-generator-capability-from-region-attribution
files_modified:
  - packages/project-generator/src/layout-stack.ts
  - packages/project-generator/src/layout-stack-css.ts
  - packages/project-generator/src/index.ts
  - packages/project-generator/test/nextjs-generator.test.ts
  - openspec/changes/implement-layout-stack-repeated-section-composition/tasks.md
  - .planning/phases/implement-layout-stack-repeated-section-composition/LAYOUT_STACK_IMPLEMENTATION.md
  - .planning/phases/implement-layout-stack-repeated-section-composition/VERIFICATION.md
  - .planning/phases/implement-layout-stack-repeated-section-composition/SUMMARY.md
autonomous: true
requirements:
  - project-generator-layout-stack
user_setup: []
must_haves:
  truths:
    - This is an output-affecting project-generator change; Visual Diff Hard Gate is mandatory.
    - Layout Stack is an implementation candidate only and must not be claimed promoted or stable.
    - Implement the smallest repeated/card/grid-like section seam, not a broad layout compiler rewrite.
    - Preserve legacy fallback for unsupported, ambiguous, or predicate-missing sections.
    - Split TypeScript changes into focused modules; do not add large logic directly to index.ts.
  artifacts:
    - focused Layout Stack project-generator module(s)
    - focused project-generator tests with TDD red/green evidence
    - generated output evidence through normal workflow
    - visual diff and per-region delta evidence
    - generated-source drift classification
  key_links:
    - .planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md selects this implementation candidate.
    - openspec/changes/implement-layout-stack-repeated-section-composition/tasks.md owns the checklist.
    - openspec/changes/implement-layout-stack-repeated-section-composition/specs/project-generator-layout-stack/spec.md owns the behavior contract.
---

<objective>
Implement the minimal Layout Stack / Repeated Section Composition generator seam behind explicit Design IR predicates, preserve fallback, and prove output safety with fresh visual evidence before handoff completion.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/implement-layout-stack-repeated-section-composition/CONTEXT.md
@.planning/phases/implement-layout-stack-repeated-section-composition/OPEN_SPEC_HANDOFF.md
@.planning/phases/select-next-generator-capability-from-region-attribution/CAPABILITY_SELECTION_DECISION.md
@.planning/phases/add-region-level-residual-attribution-evidence/REGION_RESIDUAL_ATTRIBUTION.md
@.planning/phases/add-region-level-residual-attribution-evidence/region-residual-attribution-report.json
@openspec/changes/implement-layout-stack-repeated-section-composition/proposal.md
@openspec/changes/implement-layout-stack-repeated-section-composition/design.md
@openspec/changes/implement-layout-stack-repeated-section-composition/tasks.md
@openspec/changes/implement-layout-stack-repeated-section-composition/specs/project-generator-layout-stack/spec.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
@packages/project-generator/src/index.ts
@packages/project-generator/src/responsive-constraints.ts
@packages/project-generator/src/responsive-css.ts
@packages/project-generator/test/nextjs-generator.test.ts
</context>

## OpenSpec Coverage

- Goals: add a minimal Layout Stack seam for repeated/card/grid-like sections, with reportable applied/unsupported/fallback findings.
- Non-Goals: no broad layout compiler rewrite, no experiment-specific branching, no promotion, no stable mismatch-reduction claim, no accepted baseline replacement.
- Success Criteria: focused tests pass, generated output is produced through normal workflow, fresh visual diff evidence passes or blocks completion, per-region delta exists, generated-source drift is classified.
- Guardrails: Visual Diff Hard Gate is mandatory; skipped/deferred visual evidence blocks handoff completion.
- Boundary: `packages/project-generator/**` implementation plus phase evidence artifacts only.

## Execution Plan

### 1. Characterize Existing Generator

Inspect current `project-generator` page rendering, section predicates, responsive/typography reports, and Experiment 02 generated evidence. Record where Layout Stack can be added with minimal wiring.

### 2. Add Failing Tests

Add focused tests for supported repeated section compilation and unsupported fallback/degraded reporting before production code.

### 3. Implement Focused Seam

Create `layout-stack.ts` and `layout-stack-css.ts`, wire only small orchestration into `index.ts`, and expose a Layout Stack report through generated project/stage results.

### 4. Generate Candidate Evidence

Run normal project-generator and Experiment 02 workflow paths to produce fresh candidate output, browser render, screenshots, visual diff, and per-region delta evidence.

### 5. Complete Evidence And Handoff

Classify generated-source drift, record Capability Effect Gate, update OpenSpec tasks, write verification/summary artifacts, run validation and complete handoff only if Visual Diff Hard Gate passes.

## Visual Diff Hard Gate

- Required: yes.
- Reason: this changes `packages/project-generator/**` and generated page output can change.
- Required evidence: generated project artifacts, browser render evidence, target/generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, generated-source drift classification, per-region delta, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion and ready-to-archive.
