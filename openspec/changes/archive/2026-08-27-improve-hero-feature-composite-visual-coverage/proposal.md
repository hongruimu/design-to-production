## Why

Experiment 01 now runs end-to-end with provider-backed Figma evidence and has improved from `0.5154` to `0.0130` mismatch, but it still misses the strict `0.01` visual gate. The remaining mismatch is concentrated in `hero_top`, `feature`, `footer`, and `hero_orbit`, with the largest gap coming from composite visual regions whose Figma export boundaries, semantic overlays, and linked section ownership are still too coarse.

## What Changes

- Improve composite visual-region coverage for the Experiment 01 hero and feature sections without replacing the whole page with a screenshot.
- Make provider-exported composite nodes link to the most appropriate section even when they are nested under generic or cross-cutting visual containers.
- Prevent duplicate semantic rendering for text/icons that are intentionally covered by a composite provider export while keeping important text/buttons semantic when required.
- Add delivery evidence that compares the post-change mismatch against the latest real-token `0.0130` result and records remaining gaps if the strict `0.01` gate is not reached.
- Keep the change focused on visual-region coverage and generation fidelity; do not introduce a hosted platform, Figma OAuth flow, or unrelated workflow/package changes.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `figma-to-design-ir-generation-quality`: Add requirements for composite visual-region ownership, overlap-aware coverage, and non-duplicative rendering for complex hero/feature regions.
- `experiment-01-cruip-simple-light`: Add Experiment 01 acceptance evidence for the next visual-fidelity milestone after the `0.0130` real-token baseline.

## Impact

- Affected Agent Fabric project boundaries: primarily `design-understanding` and `project-generator`; `delivery-runner` only if report evidence needs new fields.
- Source ingestion may only change if a missing composite node must be added to the existing `exportNodeIds` list in the workflow entrypoint.
- Generated output remains maintainable semantic sections plus targeted source-backed visual assets; full-page screenshot substitution remains out of scope.
- Validation remains evidence-driven: package tests, OpenSpec validation, Agent Fabric verification, and a real-token Experiment 01 workflow run.
