# Roadmap

This file is the GSD phase backlog and execution queue. ROADMAP is not the architecture source of truth; use OpenSpec for accepted requirement contracts and `docs/architecture/` for durable system direction.

## Bootstrap

- [x] Initialize Agent Fabric workflow files.
- [x] Create first OpenSpec change.
- [x] Create first GSD phase for an active OpenSpec change.

## Experiment Sequence

- [x] Experiment 01 — Simple Light: basic Figma-to-Web conversion and accepted regression baseline.
- [x] Experiment 02 — Landwind: reusable components, desktop/mobile responsive behavior, and accepted workflow evidence.
- [ ] Experiment 03 — Synkra: design-system consistency and multi-page project generation.

## Project Generator Systematic Evolution

Architecture source: `docs/architecture/project-generator-system-roadmap.md`.

- [x] Select first generator capability slice — `select-first-generator-capability-slice`, archived at `openspec/changes/archive/2026-09-02-select-first-generator-capability-slice/`.
- [x] Implement Font Metrics and Fallback capability — `implement-font-metrics-fallback-capability`, archived at `openspec/changes/archive/2026-09-03-implement-font-metrics-fallback-capability/`; implementation seam plus visual safety/delta/effect evidence exist, while generated-source baseline replacement and stable promotion are deferred.
- [x] Select next generator capability after Font Metrics — `select-next-generator-capability-after-font-metrics`, archived at `openspec/changes/archive/2026-09-04-select-next-generator-capability-after-font-metrics/`; decision is `no-output-capability-selected`, and the next safe requirement is residual mismatch attribution plus baseline-sync readiness before any new `project-generator` implementation.
- [x] Assess residual mismatch and baseline readiness — `assess-residual-mismatch-baseline-readiness`, archived at `openspec/changes/archive/2026-09-04-assess-residual-mismatch-baseline-readiness/`; decision is `split-investigation` and `no-selection`, with generated-source drift normalization as the next safe requirement.
- [x] Investigate generated-source drift normalization — `investigate-generated-source-drift-normalization`, archived at `openspec/changes/archive/2026-09-04-investigate-generated-source-drift-normalization/`; decision remains `split-investigation`, with generated-source comparator/dependency determinism as the next safe non-output follow-up before output capability selection.
- [ ] Evaluate Layout Stack capability after typography evidence is stable.
- [ ] Evaluate Responsive Constraints capability after layout and typography evidence are separated.
- [ ] Promote or kill each capability using regression, holdout, and architecture drift evidence.

## Workflow Governance

- [x] Add issue analysis governance protocol — `add-issue-analysis-governance-protocol`, archived at `openspec/changes/archive/2026-09-04-add-issue-analysis-governance-protocol/`; project-local workflow governance only, with no `packages/**` business code or experiment evidence changes.
