# Design: add-experiment-03-synkra-design-system-multipage

## Overview

Experiment 03 introduces Synkra as the Design System + multi-page challenge. This change is prework: it defines the experiment contract and placeholder onboarding path so the user can provide Figma details later without the agent guessing provider facts.

## Experiment Intent

Experiment 03 should validate capabilities that Experiment 01/02 cannot fully cover:

- Multi-page source modeling and route generation.
- Shared design tokens across pages.
- Reusable component extraction or preservation.
- Navigation and page relationship consistency.
- Asset reuse and design-system-level provenance.
- Visual verification across multiple pages and viewports.

## Placeholder Source Contract

The experiment definition must include explicit TODO placeholders for:

- `figmaUrl`
- `fileKey`
- `nodeId` or `nodeIds`
- page/frame names
- expected routes
- source mode: provider-refresh or cached-source
- target viewports
- visual thresholds
- known unavailable or private assets

The workflow must fail closed or report `source-details-required` while placeholders remain.

## Workflow Shape

Future implementation should follow the Experiment 01/02 pattern:

1. Prepare source artifacts from Figma provider refresh or accepted cached source.
2. Generate Design IR with multi-page and design-system fields.
3. Generate a runnable Next.js project.
4. Build and render every required page/viewport.
5. Capture screenshots and visual diff evidence.
6. Record design-system/component/tokens/multi-page evidence.
7. Write a delivery report and candidate comparison.

## Evidence Gates

Experiment 03 must separate these gates:

- Source completeness: provider fields, source metadata, node tree, image renders, and source identity.
- Design IR completeness: pages, routes, tokens, components, assets, typography, layout intent, and unresolved `unclassified` findings.
- Generated project completeness: Next.js build, route files, shared components, dependency determinism, no hand-edited generated code.
- Visual Diff Hard Gate: page/viewport screenshot and diff evidence for every accepted visual target.
- Multi-page behavior: routes render without 404, navigation targets are consistent, and shared sections/components do not diverge unexpectedly.
- Design System evidence: tokens/components are traceable to Design IR and reused deterministically.

## Implementation Boundary

This prework should not implement generator behavior. If execution discovers that multi-page generation or design-system support requires new `packages/project-generator/**` code, that work must be split into a generator capability change with output-affecting Visual Diff Hard Gate evidence.

## User-Provided Information

The user explicitly asked for placeholders. Any field that would require Figma access or product-specific knowledge must remain `TODO_USER_PROVIDED` until supplied. If a token command is needed later, the agent should provide the exact command for the user to run and inspect the result.

## Claim Boundaries

This change may claim only Experiment 03 prework/onboarding readiness. It must not claim Synkra was fetched, generated, visually matched, accepted as baseline, or used to prove generator improvement.
