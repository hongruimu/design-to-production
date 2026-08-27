# Experiment 02: Generalization Challenge

Requirement ID: `REQ-EXP02-GENERALIZATION`

Proposed OpenSpec change id: `add-experiment-02-generalization-challenge`

Readiness: active OpenSpec implementation through `add-experiment-02-generalization-challenge`.

## Goal

Use the Landwind community Figma design to challenge whether the current pipeline can identify reusable page components and preserve responsive behavior across desktop and mobile viewports.

Experiment 01 proved the basic Figma-to-Web conversion loop on Simple Light. Experiment 02 deliberately remains a single-page landing site so failures can focus on component boundaries and responsive behavior before Experiment 03 introduces Synkra as the design-system and multi-page engineering challenge.

## Strategic Context

Experiment 01 is now protected by a regression baseline. That baseline answers:

> Did future work break the accepted Experiment 01 result?

Experiment 02 should answer a different question:

> Can the current pipeline generate Landwind as reusable components and keep the result usable at desktop and mobile widths without copying its existing implementation?

The desired result is not immediate visual perfection. The desired result is a high-signal failure or success report that identifies which pipeline stage owns the next improvement.

```text
Experiment 01 baseline
  protects known success
        |
        v
Experiment 02 generalization challenge
  exposes overfitting and missing abstractions
        |
        v
Failure taxonomy v1
  turns repeated failures into reusable improvement categories
        |
        v
Cross-experiment evaluation matrix
  tracks quality across multiple designs
```

## Experiment 02 Source Selection

Experiment 02 uses the selected Landwind community Figma frame.

### Selected Challenge Shape

Landwind provides the intended intermediate challenge:

- More repeated section and card patterns than Simple Light.
- Explicit reusable regions: navigation, feature groups, social proof, pricing, FAQ, CTA, and footer.
- A desktop visual baseline plus a mobile responsive verification target.
- Enough similarity to isolate component/responsive failures before introducing multi-page routing and design-system complexity.
- A public reference implementation that is validation-only and must never be copied, parsed, or used as generation input.

### Source Requirements

The source should be available as Figma API-backed evidence when a token is provided:

- Figma file URL or file key.
- Target node id or frame id.
- Expected viewport dimensions.
- Human-readable source name.
- Permission to export selected node images for verification and generated assets.

The source identity and `1440x5344` frame dimensions are confirmed from token-backed source capture. Final acceptance remains blocked until generated output meets the visual threshold.

## Problem Statement

The current pipeline may be overfit to Experiment 01 in several ways:

1. Section classification may identify content order but fail to expose reusable component candidates.
2. Repeated feature, pricing, testimonial, and CTA patterns may be generated as duplicated one-off markup.
3. Desktop geometry may be preserved while mobile layout overflows or collapses incorrectly.
4. Typography and spacing may not scale coherently across viewports.
5. Asset export heuristics may not preserve reusable icons and illustrations cleanly.
6. Visual diff may pass/fail without explaining which stage owns the mismatch.
7. The current daily runner may recommend next steps for Experiment 01 but not yet support multi-experiment comparison.

Experiment 02 should be designed to reveal these weaknesses quickly.

## Desired Outcome

After Experiment 02 is implemented and run, the project should have:

1. A traceable Landwind source artifact set with consistent URL, file key, and node id.
2. A generated website or page that goes through the same core delivery stages as Experiment 01.
3. Evidence reports for source completeness, structure coverage, asset coverage, layout geometry, text/typography, runtime, visual diff, and handoff.
4. A clear daily-runner or experiment evaluation result identifying the owner phase and next action.
5. A comparison against Experiment 01 baseline that explains whether failures are generalization gaps rather than regressions.
6. Desktop and mobile responsive evidence including screenshots and horizontal-overflow status.
7. A short failure taxonomy draft grounded in actual Experiment 02 evidence.

A failed Experiment 02 run is acceptable if it produces actionable evidence. A fake pass based on hand-edited generated output or full-page screenshots is not acceptable.

## Scope

### In Scope

- Define Experiment 02 metadata, source reference, artifact root, generated project root, and workflow entrypoint.
- Reuse existing pipeline packages instead of creating a parallel pipeline.
- Preserve raw source evidence before deriving Design IR.
- Use Figma API-backed source artifacts when credentials are available.
- Generate Design IR from the Experiment 02 source node tree.
- Generate a maintainable web project from Design IR.
- Run build, browser render, screenshot capture, visual diff, and delivery report generation.
- Add Experiment 02 daily-runner or equivalent evaluation output.
- Compare Experiment 02 results against phase gates without requiring it to meet Experiment 01's exact visual threshold on the first run.
- Capture configured desktop and mobile viewport screenshots and horizontal-overflow evidence.
- Evaluate whether repeated Landwind regions are represented as reusable components rather than duplicated one-off output.
- Record failure categories grounded in actual evidence.
- Keep Experiment 01 regression baseline passing throughout the work.

### Out Of Scope

- Replacing Experiment 01 or weakening its baseline gates.
- Building a general multi-experiment dashboard.
- Implementing a hosted preview or deployment platform.
- Automatically repairing Experiment 02 visual failures.
- Treating a full-page image export as a successful maintainable website.
- Hardcoding design-specific hacks that make Experiment 02 pass while reducing pipeline generality.
- Using Landwind's existing HTML, Tailwind, or framework code as generation input.
- Introducing multi-page routing or a full design-system implementation; those belong to Experiment 03.

## Generalization Principles

### Principle 1: Protect Experiment 01 Before Challenging Experiment 02

Before Experiment 02 implementation changes are accepted, the Experiment 01 regression baseline should still pass.

### Principle 2: Prefer Evidence Over Visual Guessing

When Experiment 02 fails, the output should identify which phase owns the failure and which artifacts support that conclusion.

### Principle 3: Avoid Premature Abstraction

Do not create a large cross-experiment platform before Experiment 02 reveals actual variation. Start with a minimal experiment definition and evidence format that can later grow into an evaluation matrix.

### Principle 4: Maintainability Is A Gate

A lower mismatch ratio is not enough if the generated output becomes a screenshot wrapper or design-specific hardcoded page.

### Principle 5: Failure Is Useful

Experiment 02 should be allowed to fail as long as the failure is traceable, reproducible, and tied to an owner phase.

## Functional Requirements

### FR-001: Experiment 02 Source Registration

Define the selected Landwind source metadata with internally consistent Figma URL, file key, node id, expected viewport, artifact root, generated project root, and baseline assumptions.

### FR-002: Experiment 02 Workflow Entrypoint

Provide a local workflow entrypoint that runs Experiment 02 through source ingest or reuse, Design IR generation, project generation, environment build/run, screenshot capture, visual diff, deploy dry-run, and delivery report generation.

### FR-003: Experiment 02 Evidence Contract

Produce machine-readable evidence that includes source mode, source artifact paths, structure coverage, text coverage, asset coverage, runtime status, visual diff status, mismatch ratio, blockers, and known differences.

### FR-004: Generalization Gate Evaluation

Evaluate Experiment 02 evidence using phase gates that can identify source completeness, structure coverage, asset coverage, layout geometry, text/typography, runtime/viewport, or polish/stop as the owner phase.

### FR-005: Maintainability Guardrails

Reject Experiment 02 acceptance if the generated site relies on a full-page screenshot substitution, hand-edited generated business code, missing asset placeholders, or untraceable source artifacts.

### FR-006: Experiment 01 Regression Protection

Require the Experiment 01 regression baseline command to pass before accepting Experiment 02 pipeline changes.

### FR-007: Failure Taxonomy Seed

Record a first evidence-backed failure taxonomy draft from Experiment 02 results, using only failures observed in real artifacts.

### FR-008: Minimal Cross-experiment Comparison

Provide a lightweight comparison summary for Experiment 01 and Experiment 02 with phase, source mode, coverage counts, visual status, mismatch ratio, owner package, and recommended next step.

### FR-009: Component Reuse Challenge

Record expected reusable Landwind regions and reject acceptance strategies that copy the existing Landwind implementation or flatten the page into a full-page image.

### FR-010: Responsive Evidence

Capture configured desktop and mobile screenshots and record viewport dimensions, render status, and horizontal-overflow status in file-based evidence.

## Acceptance Criteria

- AC-001: Experiment 02 has a documented source registration that identifies the design source, target frame, viewport, artifact root, and generated project root.
- AC-002: The Experiment 02 workflow can run without modifying Experiment 01 artifacts.
- AC-003: When a valid Figma token is available, Experiment 02 source evidence is `figma-api`; without token, fallback evidence is clearly marked and cannot satisfy final acceptance.
- AC-004: Experiment 02 produces Design IR, generated project output, build evidence, screenshot evidence, visual diff evidence, deploy dry-run evidence, and delivery report evidence.
- AC-005: The generated Experiment 02 output is maintainable and does not replace the page with a single full-page screenshot.
- AC-006: Experiment 02 evaluation returns a machine-readable owner phase, owner package, decision, evidence paths, and recommended next step.
- AC-007: Experiment 01 regression baseline passes after Experiment 02 changes are applied.
- AC-008: Experiment 02 failures are recorded as evidence-backed taxonomy candidates rather than broad guesses.
- AC-009: The initial cross-experiment comparison can show Experiment 01 baseline status and Experiment 02 current status side by side.
- AC-010: No hosted dashboard, OAuth workflow, or unrelated package refactor is required for this experiment.
- AC-011: The Figma URL, file key, and node id are internally consistent before token-backed ingestion runs.
- AC-012: Responsive evidence includes desktop and mobile screenshot paths plus horizontal-overflow status.
- AC-013: Landwind's public implementation is validation-only and is not used as generation input.

## Suggested Implementation Slices

### Slice 1: Source Selection And Experiment Definition

Project boundary: primarily docs and `delivery-runner` configuration.

- Select or register the Experiment 02 source design.
- Define source id, artifact root, generated project root, target node id, viewport, and acceptance intent.
- Verify the Experiment 01 regression baseline still passes before adding Experiment 02 execution paths.

### Slice 2: Workflow Entrypoint

Project boundary: `delivery-runner`.

- Add an Experiment 02 local workflow entrypoint modeled after Experiment 01 but without Experiment 01-specific assumptions.
- Verify it preserves source artifacts and writes expected evidence paths.
- Keep fallback source evidence marked as non-acceptance evidence.

### Slice 3: Design IR And Generation First Pass

Project boundary: one package at a time, depending on observed owner phase.

- Run Experiment 02 with token-backed source evidence.
- Identify the first failing phase from actual artifacts.
- Improve only the responsible package boundary.
- Verify Experiment 01 regression baseline remains passing.

### Slice 4: Evaluation And Failure Taxonomy

Project boundary: `delivery-runner` and docs.

- Add Experiment 02 evaluation output.
- Record evidence-backed failure taxonomy candidates.
- Add a minimal cross-experiment comparison summary.
- Verify the comparison does not become a dashboard or hosted service.

### Slice 5: Acceptance Or Next-change Handoff

Project boundary: `delivery-runner` and OpenSpec evidence.

- Decide whether Experiment 02 is accepted, needs another same-change slice, or should open a focused new change.
- Record owner phase, owner package, mismatch ratio, blockers, and next recommended action.
- Keep Experiment 01 baseline passing.

## Open Questions

1. What exact dimensions does the selected Landwind desktop frame report through the Figma API?
2. Does the selected file include a dedicated mobile reference frame, and if so, what node id should be registered?
3. Should Experiment 02 initially use the same `0.01` desktop visual threshold, or use a looser exploratory threshold until the first evidence pass is understood?
4. Should generated Experiment 02 output be committed as baseline evidence immediately, or only after it reaches a stable acceptance state?

## Recommended Initial Choice

Use the selected Landwind frame as the desktop source baseline. Treat `390x844` as the initial mobile runtime viewport until token-backed Figma evidence identifies a dedicated mobile reference frame or a better target size.
