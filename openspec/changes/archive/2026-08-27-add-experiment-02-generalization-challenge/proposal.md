## Why

Experiment 01 now has a protected regression baseline, but it only proves the pipeline works for one relatively simple marketing landing page. Experiment 02 uses the Landwind community design as an intermediate challenge focused on reusable component recognition and desktop/mobile responsive behavior before Experiment 03 introduces a design-system-heavy multi-page source.

## What Changes

- Register Landwind as the Experiment 02 Figma source and require URL, file key, and node id consistency.
- Challenge the pipeline to preserve reusable navigation, feature, social-proof, pricing, FAQ, CTA, and footer structures instead of generating one-off section markup.
- Capture a primary desktop visual baseline plus mobile responsive evidence, including screenshot paths and horizontal-overflow status.
- Treat Landwind's existing reference implementation as validation-only material that must not be used as generation input.
- Require Experiment 02 to reuse the existing delivery pipeline while keeping Experiment 01 artifacts and baseline untouched.
- Add evidence expectations for source completeness, structure coverage, asset coverage, text/typography, runtime, visual diff, owner phase, and recommended next step.
- Add a lightweight cross-experiment comparison and failure taxonomy seed based on real Experiment 02 evidence.
- Require `npm run baseline:experiment-01` to pass before accepting Experiment 02 pipeline changes.

## Capabilities

### New Capabilities

- `experiment-02-generalization-challenge`: Defines Experiment 02 source registration, workflow evidence, maintainability guardrails, evaluation output, and first-run acceptance expectations.

### Modified Capabilities

- `visual-refinement-loop-contract`: Adds lightweight multi-experiment comparison and evidence-backed failure taxonomy behavior for generalization experiments.

## Impact

- Implementation boundary: `packages/delivery-runner` for experiment registration, workflow entrypoint, responsive evidence, evaluation output, and comparison summary.
- Depending on first-run evidence, later implementation slices may target one package at a time: `source-adapters`, `design-understanding`, `project-generator`, `verification-loop`, or `delivery-runner`.
- Experiment 01 baseline must remain passing throughout this work.
- This change does not include a hosted dashboard, OAuth/token management changes, automatic repair loop, or business-code hand edits.
