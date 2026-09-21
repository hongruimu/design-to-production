# Context

## Request

- User goal: Implement controlled Experiment 03 announcement/cookie/banner raster fallback retirement for the selected Text/Action Semantics slice.
- Trigger: agent-fabric handoff start
- Date: 2026-09-20

<domain>

## Phase Boundary

- OpenSpec change: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback
- Target project: project-generator
- Write scope: packages/project-generator/**, .planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/**, openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/**, docs/architecture/project-generator-system-roadmap.md, .planning/ROADMAP.md
- Protected scope: packages/source-adapters/**, packages/design-understanding/**, packages/agent-environment/**, packages/verification-loop/**, packages/deployment-adapters/**, packages/delivery-runner/**, provider artifacts, accepted baselines, accepted screenshots/source, visual thresholds, generated app business code by hand

</domain>

<decisions>

## Decision Context

- **D-GOV-01:** Applies to generator capability governance: yes
- **D-GOV-02:** Source decision change: `assess-exp03-text-action-semantic-compile-impact-and-next-slice`, archived at `openspec/changes/archive/2026-09-20-assess-exp03-text-action-semantic-compile-impact-and-next-slice/`
- **D-GOV-03:** Decision status: selected
- **D-GOV-04:** Candidate capability: controlled announcement/cookie/banner raster fallback retirement for already-supported Text/Action Semantics sections
- **D-GOV-05:** Problem-space category: semantic code generation, raster fallback budget, text/action DOM compilation, visual-region fallback retirement
- **D-GOV-06:** Open `unclassified` findings: `internal component semantics unavailable` remains high-impact for promotion/final acceptance and blocks retirement for unsupported internal components
- **D-GOV-07:** Allowed implementation claim: bounded fallback retirement implementation exists for supported announcement/cookie/banner-like Text/Action sections when all gates pass
- **D-GOV-08:** Forbidden implementation claim: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation quality
- **D-GOV-09:** Promotion evidence required: separate promotion-readiness change with cross-evidence review and accepted gates; this change cannot promote

### Proposal Decision Context

- Applies to generator capability governance: yes
- Source decision change: `assess-exp03-text-action-semantic-compile-impact-and-next-slice`, archived at `openspec/changes/archive/2026-09-20-assess-exp03-text-action-semantic-compile-impact-and-next-slice/`
- Decision status: selected
- Candidate capability: controlled announcement/cookie/banner raster fallback retirement for already-supported Text/Action Semantics sections
- Problem-space category: semantic code generation, raster fallback budget, text/action DOM compilation, visual-region fallback retirement
- Open `unclassified` findings: `internal component semantics unavailable` remains high-impact for promotion/final acceptance and blocks retirement for unsupported internal components
- Evidence consumed: `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md`, `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`, refreshed Experiment 03 Design IR artifacts, generated source manifest, and visual evidence report
- Allowed implementation claim: bounded fallback retirement implementation exists for supported announcement/cookie/banner-like Text/Action sections when all gates pass
- Forbidden implementation claim: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation quality
- Promotion evidence required: separate promotion-readiness change with cross-evidence review and accepted gates; this change cannot promote

</decisions>

<specifics>

## OpenSpec Source

- OpenSpec change: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback
- OpenSpec proposal: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/proposal.md
- OpenSpec design: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/design.md
- OpenSpec specs: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/specs/
- OpenSpec tasks: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/tasks.md

## Source Artifacts

- Project docs: docs/architecture/project-generator.md, docs/architecture/design-ir.md, docs/architecture/project-generator-capability-system-adversarial-review.md, docs/architecture/project-generator-system-roadmap.md, docs/architecture/agent-workflow-generator-capability-work-mode-governance.md, docs/architecture/design-understanding.md, docs/architecture/verification-loop.md
- Agent registry entry: project-generator-agent
- Evidence or baseline inputs: .planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md, .planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md, examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json, examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json

</specifics>

<canonical_refs>

## Canonical References

- OpenSpec proposal: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/proposal.md
- OpenSpec design: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/design.md
- OpenSpec tasks: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/tasks.md
- Relevant architecture docs: docs/architecture/project-generator.md, docs/architecture/project-generator-system-roadmap.md, docs/architecture/agent-workflow-generator-capability-work-mode-governance.md, docs/architecture/verification-loop.md

</canonical_refs>

## Assumptions

- This is an output-affecting `implementation-iteration` change.
- Implementation must remain modular under `packages/project-generator/**` and avoid broad `index.ts` growth.
- Legacy fallback must remain available for unsupported, ambiguous, incomplete, or visually unsafe sections.

## Constraints

- Do not edit protected package scopes or provider/baseline artifacts.
- Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation quality.
- Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated source manifest evidence, and source-drift classification are required before handoff completion.
