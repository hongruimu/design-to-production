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
- [x] Create governed capability discovery probe workflow — `create-governed-capability-discovery-probe-workflow`, archived at `openspec/changes/archive/2026-09-04-create-governed-capability-discovery-probe-workflow/`; added an evidence-producing discovery lane so blocked capability selection can generate isolated visual/source probe evidence without bypassing baseline, promotion, or Visual Diff Hard Gate requirements.
- [x] Run first governed capability discovery probe batch — `run-first-governed-capability-discovery-probe-batch`, archived at `openspec/changes/archive/2026-09-04-run-first-governed-capability-discovery-probe-batch/`; exit decision is `select-for-implementation` with `responsive-constraints` selected only as the next implementation candidate, not as promoted behavior.
- [x] Implement Responsive Constraints generator capability — `implement-responsive-constraints-generator-capability`, archived at `openspec/changes/archive/2026-09-05-implement-responsive-constraints-generator-capability/`; implemented a bounded `project-generator` Responsive Constraints seam with covered Experiment 02 visual/responsive safety, while keeping promotion, accepted baseline replacement, and stable mismatch-reduction claims deferred.
- [x] Classify generated-source drift for candidate gates — `classify-generated-source-drift-for-candidate-gates`, archived at `openspec/changes/archive/2026-09-05-classify-generated-source-drift-for-candidate-gates/`; separated strict baseline replay hash equality from implementation-candidate drift classification so visual-safe generator changes can complete without weakening baseline replacement, promotion, or Visual Diff Hard Gate requirements.
- [x] Implement generated-source comparator and dependency determinism — `implement-generated-source-comparator-dependency-determinism`, archived at `openspec/changes/archive/2026-09-05-implement-generated-source-comparator-dependency-determinism/`; produced deterministic generated-source diff inventory and dependency drift evidence for candidate gates without changing `project-generator` output, accepted baselines, promotion, or Visual Diff Hard Gate requirements.
- [x] Tighten format-only generated-source drift classification — `tighten-format-only-drift-classification`, archived at `openspec/changes/archive/2026-09-05-tighten-format-only-drift-classification/`; made code-like generated-source drift fail closed unless deterministic file-type-specific equivalence evidence proves it is format-only.
- [x] Add Responsive Constraints probe mode — `add-responsive-constraints-probe-mode`, archived at `openspec/changes/archive/2026-09-04-add-responsive-constraints-probe-mode/`; added the smallest deterministic `responsive-constraints-probe` runner intervention so the first probe batch can complete comparable Typography, Layout, and Responsive evidence without changing default `project-generator` behavior.
- [x] Add Layout Stack probe mode — `add-layout-stack-probe-mode`, archived at `openspec/changes/archive/2026-09-04-add-layout-stack-probe-mode/`; added the smallest deterministic `layout-stack-probe` runner intervention so the first probe batch can compare Layout evidence against Typography without changing default `project-generator` behavior.
- [x] Add Typography Stabilization probe mode — `add-typography-stabilization-probe-mode`, archived at `openspec/changes/archive/2026-09-04-add-typography-stabilization-probe-mode/`; added the smallest deterministic `typography-stabilization-probe` runner intervention so the first probe batch can collect real visual/source evidence without changing default `project-generator` behavior.
- [x] Add deterministic governed probe runner — `add-deterministic-governed-probe-runner`, archived at `openspec/changes/archive/2026-09-04-add-deterministic-governed-probe-runner/`; added the manifest-backed `noop-control` runner seam, dependency preflight, isolated reports, source diff classification, and Visual Diff Hard Gate evidence without selecting or promoting an output capability.
- [x] Evaluate Layout Stack capability readiness — `evaluate-layout-stack-capability-readiness`, archived at `openspec/changes/archive/2026-09-05-evaluate-layout-stack-capability-readiness/`; outcome is `more-evidence-required`, so Layout Stack remains a candidate but is not selected for implementation; next safe work is post-Responsive residual mismatch attribution.
- [x] Attribute residual mismatch after Responsive Constraints — `attribute-residual-mismatch-after-responsive-constraints`, archived at `openspec/changes/archive/2026-09-05-attribute-residual-mismatch-after-responsive-constraints/`; outcome is `more-evidence-required`, with current visual/responsive evidence safe but too aggregate to select Layout Stack or another output capability.
- [x] Add region-level residual attribution evidence — `add-region-level-residual-attribution-evidence`, archived at `openspec/changes/archive/2026-09-05-add-region-level-residual-attribution-evidence/`; produced section/component-level residual attribution from existing visual diff artifacts without changing generated output, accepted evidence, baselines, promotion status, or Visual Diff Hard Gate requirements.
- [x] Select next generator capability from region attribution — `select-next-generator-capability-from-region-attribution`, archived at `openspec/changes/archive/2026-09-05-select-next-generator-capability-from-region-attribution/`; selected `Layout Stack / Repeated Section Composition` only as the next implementation candidate from region residual attribution evidence, without editing business code, promoting capabilities, replacing baselines, or claiming stable mismatch reduction.
- [x] Implement Layout Stack repeated section composition — `implement-layout-stack-repeated-section-composition`; handoff completed with bounded Layout Stack seam, fresh Experiment 02 Visual Diff Hard Gate evidence, per-region neutral delta, classified generated-source drift, and no promotion or accepted baseline replacement claim.
- [ ] Promote or kill each capability using regression, holdout, and architecture drift evidence.

## Workflow Governance

- [x] Add issue analysis governance protocol — `add-issue-analysis-governance-protocol`, archived at `openspec/changes/archive/2026-09-04-add-issue-analysis-governance-protocol/`; project-local workflow governance only, with no `packages/**` business code or experiment evidence changes.
