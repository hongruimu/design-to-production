# Design IR Architecture

Project ID: `design-ir`

Purpose: Define the authoritative intermediate representation that connects source understanding to deterministic project generation.

Stack: `schema-and-contract-documentation`

## Role In The Workspace

Design IR is the contract between `design-understanding` and downstream consumers such as `project-generator`, `verification-loop`, and `delivery-runner`.

It must preserve the distinction between:

- **Observed facts**: source-backed measurements, text, assets, colors, bounds, node identities, and provider metadata.
- **Inferred intent**: layout, component, token, semantic, responsive, and interaction meaning selected by `design-understanding`.
- **Provenance**: the source node, artifact, rule, confidence, and generation step that produced each important fact or inference.
- **Unresolved ambiguity**: cases where the system cannot determine intent without additional evidence or human review.

## Responsibility Boundary

`design-understanding` owns inference. `project-generator` owns deterministic compilation. Design IR is the boundary that prevents those responsibilities from mixing.

```text
Source facts
  -> design-understanding classifies and infers
  -> Design IR records facts, intent, provenance, confidence, and ambiguity
  -> project-generator compiles explicit semantics
```

If a generator capability requires hidden source-specific inference, the missing concept belongs in Design IR or upstream understanding before it can become a safe generator capability.

## Schema Versioning

Design IR schema versions are compatibility contracts, not incidental JSON labels.

- A schema version must identify the semantic meaning of fields, not only their shape.
- Adding optional fields is allowed only when omitted values have documented behavior.
- Tightening a field meaning, changing default behavior, or changing ownership requires a new version or explicit migration.
- Downstream packages must reject or degrade unsupported schema versions explicitly.
- Migration tools must preserve source provenance and ambiguity records; they must not convert unknown intent into confident intent.

The current implementation can continue to support `design-understanding.design-ir.v0`, but future capability work should declare the minimum IR version or feature flags it consumes.

## Core Record Model

Every semantically meaningful IR entity should be describable using the following cross-cutting fields, even if the current `v0` JSON does not yet expose all of them:

- `id`: stable within one IR document.
- `kind`: the semantic category of the entity, when known.
- `observedFacts`: source-backed facts used to create or justify the entity.
- `inferredIntent`: selected intent that downstream compilers may consume.
- `provenance`: source node ids, artifact paths, extraction rule, generator step, and source capture reference.
- `confidence`: confidence score or bucket for inferred intent.
- `ambiguities`: unresolved alternatives, missing facts, and review reasons.
- `capabilities`: explicit generator capability requirements or hints, when known.
- `supportStatus`: whether the entity is expected to be supported, degraded, unsupported, or legacy-compiled.

Source identity fields such as file key, node id, page name, or experiment id are provenance. They must not become behavior selectors in `project-generator`.

## Minimum Semantic Axes

Design IR must be able to express enough information for attribution and capability selection across the generator problem space:

- Page topology and route structure.
- Component composition, instances, variants, slots, and local overrides.
- Layout primitives, including stack, row, grid, container, overlay, absolute region, and freeform canvas.
- Geometry, constraints, sizing, anchors, insets, aspect ratio, and pixel rounding expectations.
- Positioning, z-order, coordinate space, overflow, clipping, masks, and transforms.
- Responsive intent, breakpoints, reflow, resize, reorder, visibility, spacing changes, and mobile-specific behavior.
- Typography, font assets, font metrics, fallback behavior, wrapping, line breaks, baseline, and rich text.
- Images, vectors, icons, crops, object-fit behavior, masks, responsive variants, and source-backed composite regions.
- Visual style facts, including fills, gradients, borders, radii, shadows, blur, opacity, filters, and layered backgrounds.
- Tokens, themes, aliases, semantic tokens, and component-level token overrides.
- Content semantics, landmarks, navigation, controls, decorative content, and accessibility-relevant roles.
- State and interaction semantics when the source design provides them.

The current implementation may not yet model every axis. Missing or uncertain axes should be represented explicitly rather than inferred silently by downstream generators.

## Ownership By Field Type

- `source-adapters` owns raw provider facts, file hashes, source metadata, baseline images, and provider-exported assets.
- `design-understanding` owns inferred layout, component, responsive, token, semantic, interaction, and ambiguity records.
- `project-generator` owns generated output decisions that follow from explicit IR semantics.
- `verification-loop` owns rendered evidence, visual-diff evidence, mismatch attribution, and regression outcomes.

If a field is needed by a generator capability but has no clear owner, it must be treated as a contract gap before implementation starts.

## Capability Input Predicate

Each generator capability must declare the IR predicate it accepts. A valid predicate should name:

- Required entity kinds and fields.
- Required source-backed facts.
- Required inferred intent.
- Accepted confidence levels.
- Ambiguity states that are allowed, degraded, or rejected.
- Required provenance for debugging and regression evidence.
- Unsupported cases and fallback behavior.

The generator may only route IR through a capability when the predicate passes. Otherwise it must choose an explicit legacy, degraded, or unsupported path.

## Attribution Support

Design IR should provide enough structured data for mismatch attribution records to identify:

- The source-backed facts that were available.
- The inferred intent that was selected.
- The confidence and provenance for that inference.
- The unresolved ambiguity that remained.
- Whether downstream compilation used a supported, degraded, unsupported, or legacy path.

When an issue cannot be attributed to a known stage or capability, it should remain `unclassified` in the attribution evidence instead of being forced into the nearest familiar category.

## Unsupported And Degraded Semantics

Unsupported or degraded behavior is part of the IR contract.

- `unsupported` means the IR expresses a concept that the current generator cannot compile while preserving its required semantics.
- `degraded` means the generator can produce an approximation while recording the semantic loss.
- `legacy` means the current behavior is preserved for compatibility but is not yet proven as a capability implementation.
- `unclassified` means current evidence cannot assign the issue to a responsible category or capability.

These states must be machine-readable so capability selection, regression reports, and archive reviews can distinguish real support from fallback behavior.

## Compatibility Rules

- Schema evolution must be explicit and versioned.
- Optional fields may add semantics, but required downstream behavior must not depend on undocumented conventions.
- Ambiguity must remain machine-readable; visible page warnings are not a substitute for structured ambiguity records.
- Source node ids, file keys, page names, and experiment ids may appear as provenance, but must not become generator behavior selectors.
- Downstream adapters should be able to reject unsupported IR semantics with explicit degradation reports rather than silently falling back to arbitrary layout.
- A capability-specific extension must state whether it is experimental, accepted, deprecated, or removed.
- Accepted Design IR semantics must be covered by at least one fixture, one composition case when relevant, and one downstream generator acceptance check before becoming a stable requirement.

## Multimodal Evaluation Compatibility

The multimodal evaluation contract is sidecar-only. It adds no field to `DesignIrV0`, does not alter `createDesignIrV0`, does not mutate existing semantic facts, and does not feed human-authored or visual-model overrides into `project-generator`.

`HumanAuthoredVisualTruth`, `StructureDerivedSectionObservation`, and `MultimodalDesignUnderstandingEvaluationReport` belong to evaluation evidence, not the authoritative default Design IR schema. The covered Hero positive and Feature negative-control fixtures prove only deterministic offline comparison behavior for those fixtures. They are not accepted Design IR semantics, generated-output evidence, visual baselines, or visual mismatch evidence.

Any future default Design IR integration requires a separate OpenSpec change that defines schema evolution, authority and merge rules, ambiguity handling, fallback behavior, compatibility expectations, downstream generator predicates, and acceptance evidence. That later change must prove downstream consumption and, if generated output can change, satisfy the Visual Diff Hard Gate with fresh browser and visual-diff evidence.

Until such a separate change is approved and proven, default Design IR remains the sole authoritative input to generators. Future visual-model effectiveness, provider selection, prompt behavior, responsive inference, and merge policy remain `unclassified`; this evaluation contract cannot be cited as production improvement, generated-output improvement, mismatch reduction, accepted baseline replacement, or generator promotion.

## Change Notes

- Required read path: `docs/architecture/design-ir.md`
- Related generator architecture: `docs/architecture/project-generator.md`
- Related adversarial review: `docs/architecture/project-generator-capability-system-adversarial-review.md`
- Keep this document current when IR schema, ownership, attribution, ambiguity, provenance, or generator capability contracts change.
