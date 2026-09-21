# Proposal: compile-exp03-announcement-text-action-semantics

## Problem

Experiment 03 now exposes source-backed text hierarchy and action/button-like facts for fallback-backed announcement/cookie/banner-like sections, but `project-generator` still does not compile those facts into real DOM/CSS output for the selected section family. As a result, the Experiment 03 visual pass remains fallback-heavy: the latest evidence records section semantic coverage `7/110`, text DOM readiness `42/49`, component recognition `49/49`, and visual-region fallback reliance `103/110`.

The next safe step is not a broad multipage layout rewrite. It is a narrow output-affecting generator slice that consumes the newly available Design IR text/action facts for one fallback-backed section family and emits editable DOM/CSS while preserving legacy visual fallback for unsupported semantics.

## Change Classification

- Risk level: high
- Change type: implementation | verification
- Minimum loop applicability: Characterize the archived Design IR evidence and current fallback-heavy baseline; Select one announcement/cookie/banner-like section family; Contract a deterministic text/action semantic compile seam; Compile focused `packages/project-generator/**` changes only; Prove with generated project artifacts, browser render, screenshots, visual diff, semantic coverage/raster fallback evidence, generated-source drift classification, OpenSpec validation, Agent Fabric checks, and protected claim boundaries.

## Affected Foundations

- Layered problem space plus `unclassified`: moves one selected slice from source-understanding facts toward generator compilation while preserving unsupported semantics as degraded or `unclassified`.
- Authoritative Design IR contract: consumes existing `semantic.textHierarchy`, `semantic.actionLabels`, `semantic.components`, source bounds, provenance, confidence, and ambiguity fields; it must not infer hidden facts from experiment ids, node ids, page names, screenshots, or benchmark identity.
- Deterministic generator compilation seam: adds a bounded `project-generator` seam for announcement/cookie/banner-like text/action sections without a broad layout compiler rewrite.
- Visual evidence and regression acceptance: output-affecting completion requires Visual Diff Hard Gate plus Semantic Coverage Gate, Raster Fallback Budget evidence, generated-source drift classification, and capability-effect assessment.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `extract-exp03-fallback-section-text-dom-semantics`
- Decision status: selected
- Candidate capability: `project-generator-text-action-semantics` for Experiment 03 announcement/cookie/banner-like fallback-backed sections
- Problem-space category: Content and semantics; Framework adapter emission; bounded layout/positioning only where required for text/action placement
- Open `unclassified` findings: visual-region fallback reliance remains `103/110`; unsupported non-text semantics, layout composition, design-system semantics, and asset/vector behavior remain outside this slice.
- Evidence consumed: `.planning/phases/extract-exp03-fallback-section-text-dom-semantics/TEXT_DOM_SEMANTIC_EXTRACTION.md`, refreshed Experiment 03 Design IR artifacts under `examples/experiment-03-synkra/artifacts/design-ir/pages/*.json`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator.md`, and `openspec/specs/semantic-code-generation-acceptance/spec.md`.
- Allowed implementation claim: bounded generator seam compiles selected announcement/cookie/banner-like source-backed text/action facts into real DOM/CSS for covered Experiment 03 fixtures with visual safety evidence.
- Forbidden implementation claim: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or broad semantic generation success.
- Promotion evidence required: later promotion-readiness with cross-design or holdout evidence, calibrated fallback budget or explicit acceptance rule, generated-source drift stability, Visual Diff Hard Gate evidence, Semantic Coverage Gate evidence, Raster Fallback Budget evidence, and explicit promote/defer/kill decision.

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: this change implements a bounded output-affecting generator seam selected by archived source-understanding evidence.
- Why other modes are excluded: this is not promotion-readiness because it changes generator behavior; not baseline-sync because accepted baselines must not change; not discovery-probe because the capability has been selected for implementation rather than exploratory ranking.
- Allowed actions: modify focused `packages/project-generator/**` modules/tests, generate Experiment 03 output through existing workflow entrypoints, record visual/source/semantic/fallback evidence, update GSD/OpenSpec evidence, and update architecture roadmap only for observed status.
- Forbidden actions: edit `packages/design-understanding/**` for this slice, hand-edit generated app business code, update accepted baselines/screenshots/source, mutate provider artifacts, change thresholds, bypass Visual Diff Hard Gate, or collapse implementation completion into promotion/baseline/mismatch claims.
- Required evidence gates: Visual Diff Hard Gate; Semantic Coverage Gate; Raster Fallback Budget evidence; generated-source drift classification; generated project manifest; protected-scope check; OpenSpec validation; Agent Fabric doctor/generate checks.
- Allowed claims: bounded implementation completion for the selected announcement/cookie/banner-like compile seam when evidence passes.
- Forbidden claims: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation quality.
- Output-affecting: yes
- Visual Diff Hard Gate: required
- Stop/split conditions: implementing the slice requires broad layout compiler rewrite, source-understanding changes, provider refresh/token access, baseline replacement, threshold relaxation, visual-only screenshot substitution, experiment-id hardcoding, or unresolved source/generator drift.

## Goals

- Compile selected Experiment 03 announcement/cookie/banner-like fallback-backed source text/action facts into real DOM/CSS.
- Preserve legacy visual-region fallback for unsupported semantics and sections outside the first slice predicate.
- Record semantic/fallback movement separately from visual diff safety.
- Provide enough evidence for implementation completion, while explicitly excluding promotion and stable mismatch-reduction claims.

## Non-Goals

- No broad multipage layout compiler rewrite.
- No `packages/design-understanding/**` changes.
- No accepted baseline replacement.
- No generator capability promotion.
- No stable mismatch reduction or final broad Experiment 03 acceptance claim.
- No hand edits to generated app business code.
- No threshold relaxation or provider artifact mutation.

## Proposed Change

Introduce a focused `project-generator` capability seam that detects a narrow, source-backed text/action semantic section family from Design IR and emits editable DOM/CSS for that family. The seam should select only sections with explicit text/action semantic facts and safe bounds/style evidence, produce deterministic generated code, preserve existing visual fallback behavior for unresolved content, and record report evidence that distinguishes semantic DOM/CSS output from raster fallback.

The first intended fixture family is Experiment 03 announcement/cookie/banner-like sections because the archived extraction evidence shows those sections now have source-backed text/action facts while remaining fallback-backed.

## Capabilities

### New Capabilities
- `project-generator-text-action-semantics`: defines how `project-generator` compiles explicit source-backed text/action Design IR facts into deterministic DOM/CSS while preserving fallback behavior, evidence gates, and claim boundaries.

### Modified Capabilities
- None.

## Minimum Slice Rationale

This is the smallest safe downstream step because it uses the source-backed facts already exposed by `extract-exp03-fallback-section-text-dom-semantics` and targets a single section family rather than solving layout composition, assets, design-system tokens, or multipage templates broadly.

Rejected alternatives:

- Broad Layout Stack rewrite: too large and likely to blur semantic and layout responsibilities.
- More source-understanding work first: useful later, but current text/action facts are sufficient to test one downstream compile seam.
- Visual-only polishing or raster fallback expansion: would improve screenshots without improving real code generation.
- Baseline replacement or promotion: premature because fallback reliance remains high and holdout evidence is absent.

Stop, split, or re-scope if the selected sections cannot be compiled from Design IR facts alone, require source-understanding changes, require provider refresh, or require generated app hand edits.

## Affected Projects

- `project-generator`: implement the focused compile seam and tests under `packages/project-generator/**`.
- `verification-loop` / workflow evidence: consumed through existing Experiment 03 visual-evidence workflow; no direct package changes unless a later split proves necessary.
- `delivery-runner`: no planned package changes; existing workflow should be the acceptance surface.
- OpenSpec/GSD: proposal, design, tasks, delta spec, handoff, plan, verification, and summary artifacts.

## Success Criteria

- OpenSpec artifacts are complete and valid.
- GSD handoff is initialized for the change.
- Implementation plan can later prove the seam with generated source and visual evidence.
- During implementation, generated output for covered Experiment 03 targets passes configured Visual Diff Hard Gate or the change stops as `effect-evidence-required`.
- Semantic evidence reports real DOM/CSS text/action coverage and raster fallback ratio without treating fallback as semantic success.
- Generated-source drift is classified and unexpected semantic drift blocks completion.
- No forbidden claims appear in proposal, design, tasks, verification, or summary.

## Drift Expectations

- Architecture docs: update only after implementation evidence exists and the next candidate changes.
- Specs: add a new `project-generator-text-action-semantics` capability contract.
- Agent runtime reads: no expected change.
- Evidence: implementation phase must produce generated project artifacts, screenshots, visual diff, semantic/fallback report, generated-source drift classification, and GSD verification.
- Baselines: no accepted baseline changes expected.

## Open Questions

None blocking. The first implementation should choose the exact supported section predicate from refreshed Experiment 03 Design IR facts during Characterize/Select and stop if it cannot remain narrow.
