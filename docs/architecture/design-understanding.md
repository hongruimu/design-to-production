# Design Understanding Architecture

Project ID: `design-understanding`

Purpose: Normalize design source artifacts into Design IR, layout intent, component hints, responsive intent, token candidates, semantic roles, and ambiguity records.

Stack: `typescript-package-design-ir`

## Role In The Workspace

`design-understanding` is the inference stage between captured source facts and deterministic generation.

It consumes source artifacts produced by `source-adapters` and emits Design IR for downstream packages. It is responsible for deciding what the design most likely means, but it must preserve uncertainty instead of hiding it behind generator heuristics.

```text
source-adapters
  -> observed source facts
  -> design-understanding
  -> Design IR facts, inferred intent, provenance, confidence, and ambiguity
  -> project-generator
```

## Boundaries

- Write scope: `packages/design-understanding/**`
- Protected scope: `packages/source-adapters/**`, `packages/project-generator/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Inference Ownership

`design-understanding` owns inference for:

- Page topology: route candidates, page sections, source order, visual order, and canvas structure.
- Component composition: repeated patterns, component-like groups, instances, variants, slots, and local overrides.
- Layout intent: stack, row, grid, container, overlay, absolute region, freeform canvas, alignment, distribution, and spacing relationships.
- Geometry intent: constraints, sizing mode, anchors, aspect ratio, content-dependent dimensions, and relevant coordinate spaces.
- Responsive intent: breakpoint candidates, reflow, resize, reorder, visibility, spacing changes, typography changes, and mobile-specific behavior when evidence exists.
- Typography intent: font family, weight, line height, letter spacing, wrapping, alignment, explicit line breaks, and fallback risk.
- Asset intent: semantic images, decorative assets, crops, masks, source-backed composite regions, missing assets, and deduplication candidates.
- Visual style intent: fills, gradients, borders, radii, shadows, blur, opacity, filters, and layered backgrounds.
- Token candidates: color, spacing, typography, radius, shadow, size, component, semantic token, alias, and theme candidates.
- Content semantics: heading hierarchy, paragraphs, lists, links, buttons, navigation, landmarks, form controls, tables, and decorative versus semantic content.
- Interaction and state intent: hover, focus, active, disabled, selected, expanded, modal, drawer, tabs, accordion, dropdown, tooltip, carousel, and validation states when represented by the source.

`design-understanding` does not own:

- Provider API fetching or asset export.
- Next.js, static HTML, CSS, or framework-specific output choices.
- Build, browser runtime, screenshot capture, or visual diff execution.
- Deployment provider behavior.
- Post-hoc threshold tuning after a generator change.

## Required IR Handoff

Every important inference should be emitted with:

- `observedFacts`: the source-backed measurements, text, node ids, asset references, and style values used.
- `inferredIntent`: the selected semantic, layout, responsive, token, or component meaning.
- `provenance`: source node, source artifact, extraction rule, and transformation step.
- `confidence`: a machine-readable confidence value or bucket.
- `ambiguities`: unresolved alternatives and why they could not be resolved.
- `coverage`: which source nodes, text nodes, assets, and sections were classified, deferred, or left ambiguous.

When the inference is uncertain, the output must preserve ambiguity instead of forcing a generic layout, broad section kind, or placeholder semantic role.

## Attribution Rules

Visual mismatch should be assigned to `design-understanding` when the source artifacts contain enough information, but Design IR does not express the needed intent for a downstream generator capability.

Examples:

- A repeated card group exists in source structure, but IR only emits unrelated sections or absolute nodes.
- A source auto-layout or equivalent pattern exists, but IR only emits raw coordinates.
- A mobile frame or responsive variant exists, but IR does not express responsive behavior.
- A text node has clear semantic role evidence, but IR emits an ambiguous or incorrect role.
- Token-like repeated values exist, but IR emits only isolated literal values with no token candidate.

If the source artifact itself lacks the needed evidence, the issue belongs to `source-adapters` or remains `unclassified` until more evidence is captured.

## Compatibility Rules

- Do not emit Design IR fields whose meaning is only understood by one generator heuristic.
- Do not encode behavior by experiment id, file key, page name, or source node id except as provenance.
- Do not collapse uncertainty into broad labels such as `hero`, `pricing`, or `feature` when the downstream behavior needs more precise semantics.
- Preserve backwards compatibility through explicit schema versioning and migration rules.
- Make ambiguous inference machine-readable; visible warnings in generated pages are not sufficient evidence.

## Change Notes

- Required read path: `docs/architecture/design-understanding.md`
- Related Design IR contract: `docs/architecture/design-ir.md`
- Related generator architecture: `docs/architecture/project-generator.md`
- Keep this document current when inference ownership, IR handoff semantics, ambiguity handling, or capability attribution rules change.
