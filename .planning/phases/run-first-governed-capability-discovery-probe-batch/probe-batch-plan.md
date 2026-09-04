# Probe Batch Plan: run-first-governed-capability-discovery-probe-batch

## Scope

- **Change:** `run-first-governed-capability-discovery-probe-batch`
- **Phase:** `run-first-governed-capability-discovery-probe-batch`
- **Created At:** 2026-09-04T08:31:41Z
- **Purpose:** produce bounded candidate-ranking evidence for the next `project-generator` output capability without changing accepted baselines, promoted specs, or default generator behavior.

## Source-Of-Truth Boundary

- **OpenSpec owns:** probe requirements, candidate set, required evidence, and forbidden claims.
- **GSD owns:** execution evidence, blockers, per-probe observations, and exit decision artifacts.
- **Architecture docs own:** durable system direction and future capability taxonomy.
- **Agent Fabric owns:** deterministic workflow routing, handoff state, generated runtime drift checks, and policy validation.

This plan consumes `governed-capability-discovery-probe-workflow`; it does not redefine the workflow.

## Probe Artifact Boundary

- **Allowed artifact root:** `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/`
- **Allowed generated-source root pattern:** `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/<candidate>/<experiment>/<run-id>/generated/`
- **Allowed reports root pattern:** `artifacts/governed-probes/run-first-governed-capability-discovery-probe-batch/<candidate>/<experiment>/<run-id>/artifacts/reports/`
- **Forbidden write roots:** `examples/*/evidence/accepted/`, `examples/*/evidence/accepted/visual/`, `examples/*/evidence/accepted/source/`, accepted `baseline-manifest.json`, and promoted `openspec/specs/**` content unrelated to this change.
- **Git policy:** probe screenshots and generated projects remain under ignored `artifacts/` paths; committed durable evidence is summarized in this GSD phase.

## Candidate Probe Records

### Candidate 1: Typography Stabilization

- **Problem-space category:** Typography and text layout.
- **Hypothesis:** residual mismatch may be sensitive to text box metrics, font fallback behavior, text smoothing, and line-height alignment after Font Metrics was implemented but not promoted.
- **Expected affected regions:** headings, labels, centered hero text, button labels, and text blocks with explicit source bounds.
- **Required Design IR facts:** `fontFamily`, `fallbackFamilies`, `fontSize`, `lineHeight`, `fontWeight`, `fontStyle`, `letterSpacing`, `textAlign`, `sourceBounds`, font asset references, and ambiguity findings.
- **Experiment scope:** isolated generated output only; default `packages/project-generator` behavior must remain unchanged unless a later implementation change is opened.
- **Probe method allowed:** deterministic generated-source ablation or temporary isolated generator patch with the exact source diff recorded.
- **Kill criteria:** no browser screenshot, no comparable visual diff, source diff cannot be isolated to typography, or observed changes are dominated by dependency/runtime drift.

### Candidate 2: Layout Stack

- **Problem-space category:** Layout primitives and component composition.
- **Hypothesis:** residual mismatch may be dominated by section composition and stack/group reconstruction rather than typography or individual asset handling.
- **Expected affected regions:** section ordering, section content stacking, button/text grouping, pricing cards, FAQ separators, hero composition, and component-level spacing.
- **Required Design IR facts:** section bounds, section kind, layout intent, direction, alignment, gap, padding, text/button/image bounds, background layers, and layout ambiguities.
- **Experiment scope:** isolated generated output only; no accepted baseline writes and no default behavior promotion.
- **Probe method allowed:** bounded ablation or alternate section composition transform with source diff classification.
- **Kill criteria:** transform collapses unrelated semantics, produces broad unclassified drift, or cannot isolate layout-stack effect from asset/typography effects.

### Candidate 3: Responsive Constraints

- **Problem-space category:** Responsive behavior and geometry/constraints.
- **Hypothesis:** mismatch and acceptance risk may be driven by missing responsive constraints, horizontal overflow, viewport-specific order, and breakpoint behavior.
- **Expected affected regions:** mobile screenshot, section flow under narrow viewport, hero asset order, header wrapping, and overflow behavior.
- **Required Design IR facts:** page width/height, section bounds, node bounds, intended responsive target dimensions, document width, and horizontal overflow measurements.
- **Experiment scope:** isolated generated output only; desktop and mobile observations must be kept separate.
- **Probe method allowed:** bounded responsive CSS ablation or alternate responsive constraint transform with visual evidence for at least one responsive target.
- **Kill criteria:** no mobile/render evidence, visual evidence only covers desktop when the hypothesis is mobile-specific, or document-width drift cannot be attributed.

## Required Per-Probe Evidence

Each completed output-affecting probe must record:

- generated project artifact root
- browser render command and status
- target screenshot path
- generated screenshot path
- visual diff or mismatch report path
- threshold, viewport, render scale, device scale factor, command, timestamp, and result
- source diff classification: expected capability drift, metadata/path drift, dependency lock drift, semantic unrelated drift, or `unclassified`
- blocking status and allowed/forbidden claims

## Execution Order

1. Run an isolated control render to prove the local evidence pipeline can create comparable screenshot and visual diff evidence.
2. Execute Typography, Layout Stack, and Responsive Constraints probes only when their intervention mechanism is deterministic and source diff can be classified.
3. Exclude any probe from ranking if visual evidence, source diff classification, or isolation is incomplete.
4. Produce `probe-batch-report.md` with final decision: `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`.

## First Execution Finding

The initial control workflow command could generate Design IR and generated source under an ignored candidate root, but the built-in workflow could not complete dependency install because it unconditionally executes `npm install playwright --save-dev` and the current environment cannot reach `registry.npmjs.org`. A manual local-cache build and browser screenshot proved rendering can be performed with pre-existing local dependencies, but that is not equivalent to a full workflow pass and must not be used to claim probe completion.

