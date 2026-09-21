# Summary: define-semantic-code-generation-acceptance-gate

## Outcome

Defined a new semantic code generation acceptance model: Visual Diff Gate remains necessary, but true design-to-production acceptance also requires Semantic Coverage Gate and Raster Fallback Budget.

## Key Decisions

- Visual diff success alone cannot prove real code-generation quality.
- Raster fallback is allowed only as degraded/scaffold/reference evidence and must not count as semantic success.
- Fallback-heavy Experiment 03 evidence remains a bounded visual pass, not semantic acceptance.
- Future capability selection must account for section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, and visual mismatch safety.

## Files Updated

- `openspec/changes/define-semantic-code-generation-acceptance-gate/proposal.md`
- `openspec/changes/define-semantic-code-generation-acceptance-gate/design.md`
- `openspec/changes/define-semantic-code-generation-acceptance-gate/tasks.md`
- `openspec/changes/define-semantic-code-generation-acceptance-gate/specs/semantic-code-generation-acceptance/spec.md`
- `openspec/changes/define-semantic-code-generation-acceptance-gate/specs/visual-refinement-loop-contract/spec.md`
- `openspec/changes/define-semantic-code-generation-acceptance-gate/specs/generator-capability-selection/spec.md`
- `.planning/phases/define-semantic-code-generation-acceptance-gate/SEMANTIC_CODE_GENERATION_GATE.md`
- `.planning/phases/define-semantic-code-generation-acceptance-gate/semantic-code-generation-gate.json`
- `docs/architecture/project-generator.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `.planning/ROADMAP.md`

## Verification

See `.planning/phases/define-semantic-code-generation-acceptance-gate/VERIFICATION.md`.
