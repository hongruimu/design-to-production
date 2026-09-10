---
phase: extract-nested-section-content-for-experiment-03
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/extract-nested-section-content-for-experiment-03
handoff: .planning/phases/extract-nested-section-content-for-experiment-03/OPEN_SPEC_HANDOFF.md
risk_class: implementation output-affecting project-generator design-understanding
review_status: reviewed
depends_on:
  - experiment-03-multipage-generation-visual-evidence
files_modified:
  - packages/design-understanding/src/nested-content.ts
  - packages/design-understanding/src/index.ts
  - packages/project-generator/src/nested-content.ts
  - packages/project-generator/src/index.ts
  - run-experiment-03-workflow.mjs
  - openspec/changes/extract-nested-section-content-for-experiment-03/tasks.md
  - .planning/phases/extract-nested-section-content-for-experiment-03/VERIFICATION.md
  - .planning/phases/extract-nested-section-content-for-experiment-03/SUMMARY.md
autonomous: true
requirements:
  - figma-to-design-ir-generation-quality
  - experiment-03-synkra-design-system-multipage
user_setup:
  - Generated project dependency installation may require network access or a user-approved npm workflow run.
must_haves:
  truths:
    - Current Experiment 03 visual evidence is blocked because content is missing or ambiguous before generation.
    - This phase is implementation-iteration, not promotion-readiness, baseline-sync, or discovery-probe.
    - Visual Diff Hard Gate is required because generated output changes.
    - Content coverage or partial visual delta cannot be claimed as stable mismatch reduction or promotion.
  artifacts:
    - openspec/changes/extract-nested-section-content-for-experiment-03/tasks.md
    - openspec/changes/extract-nested-section-content-for-experiment-03/specs/figma-to-design-ir-generation-quality/spec.md
    - openspec/changes/extract-nested-section-content-for-experiment-03/specs/experiment-03-synkra-design-system-multipage/spec.md
    - .planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
  key_links:
    - .planning/phases/extract-nested-section-content-for-experiment-03/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/extract-nested-section-content-for-experiment-03/tasks.md.
    - .planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md selects nested section content extraction and rendering as the next minimum slice.
---

<objective>
Implement the smallest safe nested visible content extraction/rendering slice for Experiment 03 so Design IR preserves more section-local text/button-like content and the generated Synkra output produces measurable visual delta evidence without baseline replacement or promotion claims.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/extract-nested-section-content-for-experiment-03/CONTEXT.md
@.planning/phases/extract-nested-section-content-for-experiment-03/OPEN_SPEC_HANDOFF.md
@.planning/phases/experiment-03-multipage-generation-visual-evidence/RESIDUAL_ATTRIBUTION.md
@.planning/phases/experiment-03-multipage-generation-visual-evidence/VERIFICATION.md
@openspec/changes/extract-nested-section-content-for-experiment-03/proposal.md
@openspec/changes/extract-nested-section-content-for-experiment-03/design.md
@openspec/changes/extract-nested-section-content-for-experiment-03/tasks.md
@openspec/changes/extract-nested-section-content-for-experiment-03/specs/figma-to-design-ir-generation-quality/spec.md
@openspec/changes/extract-nested-section-content-for-experiment-03/specs/experiment-03-synkra-design-system-multipage/spec.md
@docs/architecture/design-understanding.md
@docs/architecture/design-ir.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@AGENTS.md
</context>

## OpenSpec Coverage

- Goals: preserve more visible nested section content from Figma in Design IR, render it deterministically in generated pages, and produce fresh Experiment 03 visual delta evidence.
- Non-Goals: no full Design System compiler, no broad layout rewrite, no asset rendering claim, no accepted baseline replacement, no promotion, no stable mismatch-reduction claim, no final Experiment 03 acceptance.
- Success Criteria: content coverage increases from the current baseline, generated routes render recovered content, full 14-target visual matrix exists, delta is recorded, checks pass, and all forbidden claims remain unmade.
- Guardrails: keep work in implementation-iteration mode; preserve legacy fallback; classify unresolved assets/components/layout as scoped-out or `unclassified`; split if broad layout or asset compiler work becomes necessary.
- Boundary: `packages/design-understanding/**`, `packages/project-generator/**`, Experiment 03 workflow/reporting, OpenSpec/GSD evidence only.

## Execution Plan

### 1. Characterize Existing Content Loss

- Inspect Figma node tree shapes, current Design IR section extraction, current generator text/button rendering, and current Experiment 03 content coverage.
- Record baseline counts for visible Figma text nodes versus Design IR text/button-like content per page/viewport.
- Identify duplicate-risk and unsupported nested nodes before implementation.

Expected output: implementation notes in `VERIFICATION.md` and evidence values for baseline content coverage.

### 2. Add Design IR Nested Content Extraction

- Add a focused `packages/design-understanding/src/nested-content.ts` module.
- Recursively collect visible text-like descendants from section/component/instance subtrees.
- Infer button-like role when text is inside interactive/button-named ancestors or visual button-like containers.
- Preserve source node id, text, source bounds, relative bounds, typography/style hints, extraction strategy, confidence, and ancestor path.
- Dedupe deterministically against existing section text/button fields.
- Wire the module into Design IR creation while preserving existing fields and fallback behavior.

Expected output: Design IR page artifacts include section-local nested content candidates.

### 3. Add Generator Nested Content Rendering

- Add a focused `packages/project-generator/src/nested-content.ts` module.
- Render recovered nested text/button-like children deterministically when no richer structured section content exists.
- Use source-relative bounds/style hints conservatively without changing layout compiler architecture.
- Avoid duplicate rendering when existing text/button arrays already represent the same content.
- Preserve legacy behavior for sections without nested content.

Expected output: generated Synkra route files include recovered nested content without manual page edits.

### 4. Update Experiment 03 Evidence Reporting

- Extend Experiment 03 source consumption or visual evidence reports with content coverage counts and prior-baseline comparison.
- Produce visual delta against current `experiment-03-multipage-generation-visual-evidence` mismatch values.
- Keep accepted baselines unchanged.

Expected output: machine-readable coverage/delta in Experiment 03 ignored artifacts and GSD verification.

### 5. Verify And Complete Or Block Safely

- Run focused extraction/rendering tests or generated-source checks.
- Run `npm run workflow:experiment-03:consume-source`.
- Run `npm run workflow:experiment-03:generate-visual-evidence`.
- Run OpenSpec validation, Agent Fabric checks, and `git diff --check`.
- If the Visual Diff Hard Gate still fails, record `effect-evidence-required` and do not complete/archive.
- Only mark tasks complete and run handoff complete when required evidence gates support it.

## Visual Diff Hard Gate

- Required: yes.
- Reason: this change affects generated page output by rendering newly preserved nested content.
- Required evidence: generated project artifacts, browser render evidence, target screenshots, generated screenshots, visual diff or mismatch reports, threshold, viewport, command, timestamp, result, and blocking status for all 14 configured Experiment 03 page/viewport targets.
- Delta requirement: compare new mismatch values against the current blocked evidence; partial delta is evidence only and is not promotion or stable mismatch reduction.

## Forbidden Claims

- Do not claim stable mismatch reduction.
- Do not claim accepted baseline replacement.
- Do not claim generator promotion.
- Do not claim global generator improvement.
- Do not claim final Experiment 03 acceptance.
