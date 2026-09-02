# Attribution Records: select-first-generator-capability-slice

## Record Format

Each record includes `id`, `source`, `stage`, `category`, `candidateCapability`, `confidence`, `evidence`, `reason`, `impact`, and `status`.

## Records

### Record A-001

- id: A-001
- source: `packages/project-generator/src/index.ts`, `examples/experiment-01-cruip-simple-light/evidence/accepted/reports/evaluation.json`, `examples/experiment-02-generalization-challenge/evidence/accepted/reports/generalization-comparison.json`
- stage: `project-generator`
- category: text rendering and metrics
- candidateCapability: Font Metrics and Fallback
- confidence: medium
- evidence: Experiment 01 visual mismatch ratio is `0.00924021008517702` under a `0.01` threshold; Experiment 02 visual mismatch ratio is `0.009114063539587491` under a `0.01` threshold; current generator has explicit typography rendering, `@font-face` support, and a centered text fallback offset when stable font evidence is missing.
- reason: Both accepted experiments contain many mapped text nodes, and small typography changes can materially affect pixel mismatch near the threshold. The current generator already carries a fallback heuristic, indicating unresolved font stability risk.
- impact: high visual-fidelity leverage with bounded implementation surface in generated CSS/text rendering.
- status: candidate

### Record A-002

- id: A-002
- source: `examples/experiment-01-cruip-simple-light/evidence/accepted/reports/design-ir.json`, `examples/experiment-02-generalization-challenge/evidence/accepted/reports/design-ir.json`, `packages/project-generator/src/index.ts`
- stage: `project-generator`
- category: text wrapping
- candidateCapability: Text Wrapping
- confidence: medium
- evidence: Experiment 01 has 29 Design IR text nodes in accepted evidence; Experiment 02 has 114 Design IR text nodes. Current generator positions text with source bounds and typography but does not expose a named text-wrapping capability contract.
- reason: Text wrapping is recurrent across both experiments and interacts with font metrics, source bounds, responsive behavior, and visual mismatch.
- impact: high recurrence and high testability, but implementation may require pairing with font metric assumptions.
- status: candidate

### Record A-003

- id: A-003
- source: `examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json`, `packages/project-generator/src/index.ts`
- stage: `project-generator`
- category: responsive layout
- candidateCapability: Responsive Reflow
- confidence: medium
- evidence: Experiment 02 records desktop and mobile screenshots with `horizontalOverflow = false`. Current generator uses a global `@media (max-width: 900px)` rule to convert positioned sections and nodes to relative flow.
- reason: Responsive evidence exists and the generator has a narrow responsive branch, but current evidence does not prove semantic breakpoint intent beyond no-overflow.
- impact: important for future designs, but less suitable as the first selected slice because it risks inferring missing responsive intent.
- status: candidate

### Record A-004

- id: A-004
- source: `examples/experiment-01-cruip-simple-light/evidence/accepted/baseline-manifest.json`, `examples/experiment-02-generalization-challenge/evidence/accepted/baseline-manifest.json`, `packages/project-generator/src/index.ts`
- stage: `project-generator`
- category: source-backed assets
- candidateCapability: Asset Crop and Object Fit
- confidence: high
- evidence: Experiment 01 records 25 candidate assets, 25 referenced, 14 exported, 0 failed. Experiment 02 records 42 candidate assets, 42 referenced, 42 exported, 0 failed. Current generator copies renderable assets and uses `object-fit: contain` for positioned assets.
- reason: Asset handling has strong evidence and is important for fidelity, but accepted gates already show no missing asset placeholders and no full-page screenshot substitution.
- impact: medium-high; likely important later, but current evidence does not show it is the first limiting factor.
- status: candidate

### Record A-005

- id: A-005
- source: `packages/project-generator/src/index.ts`, `packages/project-generator/test/nextjs-generator.test.ts`
- stage: `project-generator`
- category: absolute coordinate rendering
- candidateCapability: Absolute Region
- confidence: high
- evidence: Current generator chooses page-coordinate mode when more than one section has bounds, sorts sections by source coordinates, and emits absolute positioning for sections and positioned child nodes. Tests cover source bounds and positioned semantic elements.
- reason: Absolute-region behavior is already central to accepted evidence. Improving it first risks reinforcing page-specific fidelity rather than creating a more semantic capability.
- impact: high for current pages but potentially lower maintainability and generalization if selected before semantic text/layout contracts.
- status: candidate

### Record A-006

- id: A-006
- source: `docs/architecture/project-generator-capability-system-adversarial-review.md`, `openspec/changes/select-first-generator-capability-slice/specs/generator-capability-selection/spec.md`
- stage: `unknown`
- category: unclassified evidence gap
- candidateCapability: unclassified
- confidence: high
- evidence: Architecture requires unclassified to remain first-class. Current accepted reports do not provide complete region-level attribution for all mismatch pixels.
- reason: A high-impact unclassified finding would block selection if it could change top-three ranking, owner-stage attribution, visual target, regression budget, holdout evidence, or kill criteria.
- impact: medium. It constrains confidence but does not block a first selection because selected work is narrow, testable, and follow-up-gated.
- status: unclassified-non-blocking

### Record A-007

- id: A-007
- source: `examples/experiment-02-generalization-challenge/evidence/accepted/reports/generalization-comparison.json`
- stage: `verification-loop`
- category: accepted workflow evidence
- candidateCapability: none
- confidence: high
- evidence: Experiment 01 and Experiment 02 are both `ready` or `ready-to-archive` with visual mismatch below `0.01` and source mode `figma-api`.
- reason: Existing accepted evidence is useful for regression and selection, but the owner package is recorded as `packages/delivery-runner`, not `project-generator`.
- impact: prevents over-attributing workflow success to generator-only capability improvements.
- status: non-generator-owned

