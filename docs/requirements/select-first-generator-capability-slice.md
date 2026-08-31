# Select First Generator Capability Slice

Requirement ID: `REQ-SELECT-FIRST-GENERATOR-CAPABILITY-SLICE`

OpenSpec change id: `select-first-generator-capability-slice`

Readiness: requirements defined; implementation not started.

## Goal

Create the first executable decision layer for systematic `project-generator` evolution: convert existing visual and workflow evidence into capability attribution, handle unknowns through `unclassified`, score candidate generator capabilities, and select the first smallest safe capability slice for a later implementation change.

This requirement does not improve generated pages directly. Its purpose is to prevent the first generator capability from being selected by intuition, page-specific pressure, or Experiment 01/02 overfitting.

## Strategic Context

Experiment 01 and Experiment 02 established a working delivery pipeline and accepted visual baselines. The architecture work now defines four foundations for systematic generation:

1. Layered problem space plus `unclassified`.
2. Authoritative Design IR contract.
3. Deterministic generator compilation seam.
4. Visual evidence and regression acceptance.

The next safe delivery point is not to implement `Layout Stack` or another generator capability directly. The next safe delivery point is to create a bounded selection mechanism that decides which capability deserves the first implementation slice.

## Evidence-Backed Problem Statement

The current generator can produce accepted Experiment 01 and Experiment 02 outputs, but its improvement path is still at risk of returning to implicit heuristics:

- Whole-page visual mismatch ratios show whether the output passes, but they do not identify the responsible capability.
- Existing Experiment 01 and Experiment 02 evidence is useful regression material, but both are landing pages and cannot prove broad generalization.
- The generator currently mixes semantic rendering, source-coordinate reconstruction, asset composition, responsive fallback, and page-kind heuristics.
- Architecture documents now define the problem space and limits, but no executable selection artifact forces future changes to use them.

Without this requirement, the project can appear systematic while still choosing the first capability from preference, convenience, or the most visible page region.

## First Principles

Design-to-production quality improves only when the system can answer three questions with evidence:

1. **Where is the loss introduced?** Source capture, design understanding, Design IR, generator compilation, runtime, or verification.
2. **What smallest capability can address it?** The candidate must map to the generator problem space or stay `unclassified`.
3. **How will improvement be proven?** The proof must include relevant structural, browser, visual, regression, and holdout evidence.

This requirement exists to make those questions executable before code generation behavior changes.

## Scope

### In Scope

- Define a capability attribution record format for generator-related mismatch and generation gaps.
- Define how `unclassified` findings are recorded, reviewed, and used to block premature capability selection.
- Define an initial candidate pool derived from the thirteen generator problem-space categories.
- Define candidate scoring using the architecture-approved criteria:
  - Visual-fidelity impact: 30%.
  - Recurrence: 20%.
  - Cross-design relevance: 20%.
  - Observability and testability: 15%.
  - Semantic readiness: 10%.
  - Migration safety: 5%.
- Define the evidence required to choose a first capability slice.
- Produce a selected first capability or an explicit no-selection decision if evidence is insufficient.
- Produce the input requirements for the follow-up capability implementation change.

### Out Of Scope

- Do not modify `project-generator` output behavior.
- Do not implement a generator capability.
- Do not implement a full capability registry or lifecycle platform.
- Do not update Design IR runtime schema unless a later implementation change requires it.
- Do not recalibrate visual thresholds.
- Do not accept Experiment 01 or Experiment 02 as proof of universal generalization.
- Do not use experiment id, file key, node id, page name, or benchmark identity as a selection shortcut.
- Do not require Figma credentials for this planning requirement.

## Definitions

### Generator Problem Space

The thirteen top-level categories defined in `docs/architecture/project-generator.md` and detailed in `docs/architecture/project-generator-capability-system-adversarial-review.md`.

### Attribution Record

A structured record that explains one observed mismatch, failure, or capability gap using:

- `stage`.
- `category`.
- `candidateCapability`.
- `confidence`.
- `evidence`.
- `reason`.
- `status`.

### `unclassified`

A first-class status for an issue that cannot yet be assigned to a responsible stage, problem-space category, or candidate capability from available evidence.

### High-Impact `unclassified`

An `unclassified` finding is high-impact when it could plausibly change at least one of the following decisions:

- The top-three candidate capability ranking.
- The responsible owner stage, especially whether the issue belongs to Design IR, Generator, runtime, or Verification.
- The required visual target, regression budget, holdout evidence, or kill criteria for the first capability slice.

High-impact `unclassified` findings block capability selection because selecting before classifying them would hide the real cause of mismatch and can create page-specific generator work.

### Candidate Capability

The smallest plausible generator capability slice that could address a class of attributed issues without depending on experiment-specific behavior.

### First Capability Slice

The first candidate capability approved for a later implementation change after scoring, gate review, and `unclassified` assessment.

## Required Inputs

- Architecture docs:
  - `docs/architecture/project-generator.md`.
  - `docs/architecture/design-ir.md`.
  - `docs/architecture/design-understanding.md`.
  - `docs/architecture/verification-loop.md`.
  - `docs/architecture/project-generator-capability-system-adversarial-review.md`.
- Existing regression evidence:
  - Experiment 01 accepted reports when materialized locally.
  - Experiment 02 accepted reports when materialized locally.
  - Existing regression baseline manifests and evaluation reports.
- Current generator characterization:
  - `packages/project-generator/src/index.ts` structure.
  - Existing `packages/project-generator` tests.
  - Current emitted project structure and known legacy fallback behavior.

When local accepted evidence is unavailable, the requirement may proceed using available reports and must mark unavailable evidence as a limitation rather than claiming full attribution coverage.

## Minimum Evidence Set

This planning requirement must collect enough evidence to support owner-stage attribution before it selects a capability. The minimum evidence set is:

- Current `project-generator` structure summary, including active entrypoints, major generation branches, emitted project shape, and known legacy fallback behavior.
- Current `project-generator` test summary, including existing tests, missing tests, and whether they exercise generated output structure rather than only invocation success.
- Experiment 01 accepted mismatch, screenshot, source-artifact, Design IR, and delivery reports when materialized locally.
- Experiment 02 accepted mismatch, screenshot, source-artifact, Design IR, and delivery reports when materialized locally.
- Existing baseline manifests, regression reports, and comparison outputs that explain whether evidence is fresh, reused, provider-backed, or manually supplied.
- Architecture constraints from `project-generator`, `design-ir`, `design-understanding`, and `verification-loop` docs.
- Generated source and report references sufficient to identify the earliest responsible owner stage for each attribution record.

If an item is unavailable, the change must record it as a limitation with its effect on confidence and selection safety. Missing evidence must not be silently treated as neutral evidence.

## Functional Requirements

### FR-001: Attribution Record Contract

The change must define a durable attribution record contract with at least:

- `id`: stable record id.
- `source`: experiment, fixture, holdout, or manual investigation source.
- `stage`: earliest responsible stage or `unknown`.
- `category`: generator problem-space category or `unclassified`.
- `candidateCapability`: smallest plausible capability or `unknown`.
- `confidence`: confidence score or bucket.
- `evidence`: concrete artifact paths, report paths, screenshot/diff references, source snippets, generated source references, or missing-evidence notes.
- `reason`: why this attribution was selected over alternatives.
- `impact`: qualitative or quantitative visual/structural impact.
- `status`: open, classified, scoped-out, blocked, or resolved.

### FR-002: `unclassified` Blocking Rule

The change must define when `unclassified` blocks first capability selection.

At minimum, high-impact `unclassified` findings must block selection until:

- Additional evidence classifies the issue.
- The taxonomy is updated with a justified category or candidate capability.
- The issue is explicitly scoped out as non-generator-owned.

Low-impact `unclassified` findings may remain open only when the decision explains why they cannot change candidate ranking, owner-stage attribution, visual target, regression budget, holdout expectations, or kill criteria.

### FR-003: Initial Candidate Pool

The change must define the initial scoreable candidate pool from static-page generator needs, including at least:

- Container.
- Stack.
- Row.
- Grid.
- Wrap.
- Absolute Region.
- Sizing Constraints.
- Alignment and Distribution.
- Responsive Reflow.
- Responsive Reorder.
- Font Metrics and Fallback.
- Text Wrapping.
- Asset Crop and Object Fit.
- Mask and Clipping.
- Layering and Z-order.
- Background and Visual Effects.
- Repeated Component Composition.
- Design Token Emission.

The pool may be revised only through explicit evidence and architecture drift notes.

### FR-004: Candidate Scoring

The change must define a scorecard that uses the approved weights:

| Criterion | Weight |
| --- | ---: |
| Visual-fidelity impact | 30% |
| Recurrence | 20% |
| Cross-design relevance | 20% |
| Observability and testability | 15% |
| Semantic readiness | 10% |
| Migration safety | 5% |

Each score must include a short reason and evidence reference. A candidate must not be selected solely because it is foundational or familiar.

### FR-005: Decision Output

The change must produce one of two outcomes:

- `selected`: one first capability slice is selected for a later implementation change.
- `no-selection`: evidence is insufficient, with blockers and required follow-up evidence listed.

The decision must include:

- Selected or rejected candidates.
- Final score table.
- High-impact `unclassified` findings.
- Required Design IR facts, inferred intent, provenance, confidence, and ambiguity for the selected slice.
- Required generator seam and legacy fallback expectations.
- Required verification evidence for the follow-up implementation change.

### FR-006: Architecture Drift Control

The change must complete the drift checklist from the OpenSpec template before it can be considered ready for implementation or archive.

It must explicitly state whether architecture docs, OpenSpec specs, agent required reads, evidence, or baselines changed.

### FR-007: Planning Artifact Policy

The OpenSpec change directory is the executable planning container for this requirement. It must include:

- `proposal.md` describing why the selection layer is needed and what decision it enables.
- `design.md` documenting attribution, scoring, `unclassified` handling, and drift control decisions.
- `specs/<capability>/spec.md` defining externally visible behavior for capability selection artifacts, not generator rendering behavior.
- `tasks.md` listing evidence characterization, attribution, scoring, review, and readiness tasks.

This planning change may update documentation, OpenSpec artifacts, and non-invasive evidence characterization. It must not authorize direct `project-generator` output behavior changes, runtime Design IR schema changes, or visual threshold recalibration.

## Acceptance Criteria

- AC-001: The attribution record contract is documented in OpenSpec artifacts and is usable by future implementation tasks.
- AC-002: `unclassified` is documented as a first-class status with blocking rules.
- AC-003: The candidate pool is documented and mapped to the thirteen generator problem-space categories.
- AC-004: Candidate scoring criteria and weights match the architecture review.
- AC-005: The selected capability, or no-selection decision, is justified by evidence rather than preference.
- AC-006: The output does not authorize direct generator behavior changes in the same change.
- AC-007: The follow-up implementation change can be created from the selected slice without re-litigating the whole taxonomy.
- AC-008: Architecture drift check is completed and records whether docs, specs, agent reads, evidence, or baselines need updates.
- AC-009: The minimum evidence set is listed, collected where available, and every unavailable item is recorded as a confidence limitation.
- AC-010: High-impact `unclassified` findings have explicit blocking criteria, and any remaining low-impact `unclassified` findings include a non-blocking rationale.
- AC-011: The OpenSpec planning artifacts exist and do not include business-code implementation tasks for `project-generator` behavior changes.

## Five-Step Minimum Loop

### 1. Characterize

Characterize current evidence, existing generator behavior, current tests, and known limits from Experiment 01 and Experiment 02.

### 2. Select

Score candidates and select the smallest safe first capability slice, or produce `no-selection` if evidence is insufficient.

### 3. Contract

Define attribution records, `unclassified` semantics, candidate scoring, and the selected slice's required IR and verification expectations.

### 4. Compile

No business code is compiled in this requirement. The compile step is limited to producing OpenSpec planning artifacts and documentation landing points for the later implementation change.

### 5. Prove

Prove readiness through document completeness, consistency with architecture docs, clear acceptance criteria, and explicit non-authorization of generator behavior changes.

## Risks And Mitigations

### Risk: Process Overhead

The selection mechanism could become a heavy platform before it improves generation.

Mitigation: keep this requirement limited to selection artifacts and do not implement registry or lifecycle automation.

### Risk: False Precision

Scoring could appear objective while relying on weak evidence.

Mitigation: require evidence references and confidence levels; allow `no-selection` when evidence is insufficient.

### Risk: Experiment Overfitting

Experiment 01 and Experiment 02 could dominate candidate selection.

Mitigation: require cross-design relevance and holdout expectations before implementation promotion.

### Risk: Generator Scope Creep

Unclear upstream inference gaps could be assigned to Generator.

Mitigation: require stage attribution and Design IR readiness before selecting a generator capability.

## Expected Follow-Up

After this requirement is implemented through OpenSpec, the next change should be one of:

- `add-<selected-capability>-generation-slice` if a capability is selected.
- `improve-generator-attribution-evidence` if high-impact `unclassified` findings block selection.
- `extend-design-ir-for-<capability>` if the selected slice needs upstream IR contract work before generator implementation.
