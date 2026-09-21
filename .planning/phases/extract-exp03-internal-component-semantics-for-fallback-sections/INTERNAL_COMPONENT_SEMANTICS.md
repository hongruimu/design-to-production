# Internal Component Semantics Evidence

## Scope

- Change: `extract-exp03-internal-component-semantics-for-fallback-sections`
- Work mode: `implementation-iteration`
- Owner stage: `packages/design-understanding/**`
- Output-affecting: no
- Visual Diff Hard Gate: not applicable for this change because no generated page output, screenshots, accepted baselines, provider artifacts, or thresholds are changed.

## Characterization

Input evidence came from archived fallback-retirement assessment and existing Experiment 03 source artifacts.

- Experiment 03 configured Design IR page/viewport targets: 14
- Design IR sections after source consumption: 110
- Source-backed sections: 7
- Fallback-backed/degraded sections: 103
- Prior generated output still had 96 `visual-region-fallback` nodes after the previous downstream fallback-retirement change.
- Dominant upstream blocker remained `internal component semantics unavailable` across fallback-backed sections.

## Selected Predicate

This slice extracts only source-backed facts that can be read from fallback-backed section `sourceNode.children` without benchmark-specific ids:

- Internal component groups when a frame/group/component/instance contains recognizable text, action, or asset descendants.
- Text hierarchy facts from descendant `TEXT.characters` and component text properties.
- Action labels from button-like component text properties and button-like names/copy.
- Asset hints from image fills and vector/icon-like nodes.
- Layout intent, provenance, confidence, ambiguity, and unresolved `unclassified` findings.

Rejected alternatives remain deferred: downstream generator compilation, mobile fallback retirement, broad layout/style reconstruction, provider refresh, baseline sync, visual-only fallback polishing, and discovery-probe ranking.

## Implementation Evidence

Implemented files:

- `packages/design-understanding/src/internal-component-semantics.ts`
- `packages/design-understanding/src/semantic-section-classification.ts`
- `packages/design-understanding/src/semantic-section-evidence.ts`
- `packages/design-understanding/src/index.ts`
- `packages/design-understanding/test/internal-component-semantics.test.ts`
- `packages/design-understanding/test/semantic-section-evidence.test.ts`

Key behavior:

- Adds a focused `extractInternalComponentSemantics()` module instead of expanding `index.ts` with broad logic.
- Extends Design IR `sourceNode` with bounded child summaries: ids, names, node type, text, text style, component text properties, image fill refs, bounds, and recursive child summaries.
- Merges internal component facts into fallback-backed `semantic` facts without promoting section status beyond `degraded-visual-fallback`.
- Removes `internal component semantics unavailable` only when source-backed internal facts exist; unsupported/empty sections stay `unclassified`.
- Keeps semantic coverage ratios bounded when extracted facts exceed old source candidate denominators.

## Experiment 03 Source-Consumption Evidence

Command:

```bash
npm run workflow:experiment-03:consume-source
```

Result:

- Status: `design-ir-source-consumed`
- Run id: `experiment-03-2026-09-21T07-51-04-307Z`
- Report: `examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json`
- Page artifacts: `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`

Aggregate movement after this slice:

- Page/viewport Design IR artifacts: 14
- Sections: 110
- Source-backed sections: 7
- Degraded/fallback-backed sections: 103
- Internal-component semantic components extracted: 28
- Internal-component text facts extracted: 14
- Action labels exposed through semantic facts: 14
- Internal asset classifications extracted: 0
- Remaining `internal component semantics unavailable` findings: 75
- Component recognition summary: 77/77, ratio 1.0
- Text DOM readiness summary: 56/63, ratio 0.8889

Interpretation:

- This is real upstream semantic evidence movement, not generated output movement.
- The slice proves a deterministic extraction seam for covered fallback-backed sections.
- Remaining `internal component semantics unavailable` findings are still high, so downstream generator work should not assume broad component semantics are solved.
- Asset/vector extraction did not produce movement in current Experiment 03 artifacts and remains an open follow-up area if needed.

## Protected Scope Evidence

This phase intentionally did not run provider refresh, page generation, visual evidence generation, baseline sync, or threshold edits.

Protected-scope caveat: the working tree currently contains pre-existing dirty files outside this change's allowed implementation scope, including `packages/project-generator/**`. Those files are not part of this phase's implementation and must not be used as evidence for this change. The current change's allowed code changes are limited to `packages/design-understanding/**` plus planning/OpenSpec/architecture evidence.

## Allowed Claims

- Bounded internal-component semantic extraction exists in `packages/design-understanding/**`.
- Experiment 03 source-consumption evidence now records source-backed internal component/text/action movement for covered fallback-backed sections.
- Unsupported fallback-backed structures remain `unclassified`.
- This change prepares evidence for a later downstream generator or source-understanding decision.

## Forbidden Claims

- Do not claim generated page output changed.
- Do not claim raster fallback reduction.
- Do not claim visual mismatch improvement or stable mismatch reduction.
- Do not claim generator promotion.
- Do not claim accepted baseline replacement.
- Do not claim final broad Experiment 03 acceptance.
- Do not claim global project-generator improvement.
