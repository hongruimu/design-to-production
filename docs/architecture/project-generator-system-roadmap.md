# Project Generator System Roadmap

## Purpose

This document is the long-term architecture roadmap for systematic `project-generator` evolution. It is not a GSD execution queue and does not replace OpenSpec requirements.

Its job is to keep generator capability work deterministic, evidence-driven, and evolvable across experiments instead of optimizing for one design file.

## Source-Of-Truth Boundaries

- `docs/architecture/project-generator.md` owns the stable generator architecture constraints, foundations, and problem-space definitions.
- `docs/architecture/project-generator-capability-system-adversarial-review.md` owns the adversarial review rationale for the capability system.
- `openspec/specs/generator-capability-selection/spec.md` owns accepted behavior for capability selection.
- `.planning/ROADMAP.md` owns the GSD phase backlog and execution queue only.
- `agent-workflow/` and generated runtime files own workflow routing and guardrails.

## Current State

The experiments established that the delivery workflow can ingest Figma artifacts, generate runnable web output, capture browser screenshots, and record visual evidence. Experiment 02 also proved that tool stability and evidence handling can improve without necessarily improving `project-generator` fidelity.

`Font Metrics and Fallback`, `Responsive Constraints`, and `Layout Stack / Repeated Section Composition` have each been implemented as bounded seams and archived as implementation-complete but not promoted. Covered visual evidence proves safety for the relevant Experiment 01/02 runs; Font Metrics shows a small Experiment 01 improvement and neutral Experiment 02 result, while Responsive Constraints and Layout Stack remain neutral in the covered Experiment 02 evidence.

The next system-level improvement must evaluate these implemented seams before adding more output-affecting generator behavior. Promotion readiness must separate implementation completion, visual safety, visual delta, capability effect, generated-source drift, baseline-sync readiness, holdout/cross-experiment evidence, and architecture drift. `Asset and Vector Handling`, `Token and Theme Emission`, and other generator capabilities remain future candidates, not defaults.

When those gates block direct implementation but more evidence is needed to rank candidates, the project uses governed discovery probes. A discovery probe may generate isolated candidate output and visual/source evidence, but it cannot replace accepted baselines, promote a capability, or claim stable mismatch reduction.

## Four Foundations

1. **Thirteen-layer problem space plus `unclassified`**: every mismatch must be attributed to a stable category or left visible as `unclassified` until it can be explained.
2. **Authoritative Design IR contract**: the generator compiles explicit facts, intent, provenance, confidence, and ambiguity from Design IR; it does not infer hidden intent from experiment identity.
3. **Deterministic generator compile seam**: capabilities are selected and executed through narrow seams with explicit fallback behavior.
4. **Visual evidence and regression acceptance**: output-affecting capability changes require fresh browser evidence, visual diff checks, and holdout/regression reporting before handoff completion, ready-to-archive, promotion, or mismatch-improvement claims.

## Semantic Code Generation Acceptance Gate

Visual similarity is no longer sufficient evidence for high-quality code generation. Future output-affecting generator or source-understanding work that claims semantic code-generation quality must pass a composite acceptance model:

- **Visual Diff Gate** proves the generated browser output is visually safe for the configured target.
- **Semantic Coverage Gate** proves sections, text, components, actions, assets, and layout intent are represented as real DOM/CSS/component code sourced from Design IR.
- **Raster Fallback Budget** proves screenshot-like fallback remains bounded and degraded instead of becoming the primary implementation strategy.

Experiment 03 demonstrated why this gate is required: the configured visual matrix passed, but 103 of 110 measured sections used visual-region fallback. That evidence is valid as a fallback-assisted visual pass, but it is not semantic generation success and cannot support promotion, stable mismatch reduction, accepted baseline replacement, or final broad acceptance.

Future evidence must distinguish legitimate assets from rasterized UI regions. Images that represent section, component, layout, or full-page UI must count against the raster fallback budget and must not count as semantic component generation.

## Capability Lifecycle

Every generator capability change should follow the same loop:

1. **Characterize**: identify the mismatch class, impacted problem-space layer, current evidence, and whether any findings remain `unclassified`.
2. **Select**: justify why this capability is the next smallest cross-experiment slice instead of a page-specific fix.
3. **Contract**: update or confirm Design IR, generator input/output, fallback, and verification contracts before implementation.
4. **Compile**: implement deterministic generator behavior behind the capability seam and preserve legacy fallback when required.
5. **Prove**: run browser verification, visual diff, regression checks, and architecture drift checks before handoff completion, ready-to-archive, or promotion.

### Governed Work Modes

Every future generator capability change must declare one work mode before execution: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, or `discovery-probe`. The full workflow contract lives in `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`.

The work mode determines what the change may do and what it may claim:

- `implementation-iteration` may change bounded generator behavior and prove visual safety for covered fixtures, but it cannot claim promotion, accepted baseline replacement, stable mismatch reduction, or global generator improvement.
- `promotion-readiness` may evaluate archived evidence and decide promote/defer/kill/holdout/baseline-sync readiness, but it cannot edit `packages/**` or mutate baselines.
- `baseline-sync` may update scoped accepted baselines only under cited readiness or explicit user-approved authority, but it cannot claim generator behavior improved.
- `discovery-probe` may produce isolated ranking evidence, but it cannot change default generator behavior, promote a capability, replace baselines, or bypass Visual Diff Hard Gate.

If a proposed generator capability change mixes modes, split it before execution or record the secondary mode only as a follow-up recommendation.

### Visual Diff Hard Gate

For any capability implementation that can affect generated page output, visual diff evidence is non-substitutable. The phase cannot be completed by unit tests, OpenSpec validation, Agent Fabric doctor, generated-runtime checks, or follow-up notes alone.

The minimum evidence set is generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and result. If any required item is missing, the next safe state is `effect-evidence-required`.

Generated-source candidate evaluation separates strict replay, implementation, and baseline-sync decisions. `baselineComparisonStatus` records strict generated-source hash equality for replay, `strictGeneratedSourceStatus` records strict hash status, `candidateGeneratedSourceStatus` records whether generated-source drift is acceptable for candidate implementation, `candidateGateStatus` records whether the whole implementation candidate may complete after required gates pass, and `baselineSyncStatus` records whether accepted baseline replacement is current, deferred, or blocked. Classified non-blocking drift can support bounded implementation completion only; it cannot prove promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.

## Near-Term Work Queue

1. **Font Metrics and Fallback**: implemented as a bounded seam; keep promotion and accepted generated-source baseline replacement deferred until promotion-readiness evaluation decides the next action.
2. **Responsive Constraints**: implemented as a bounded seam; covered Experiment 02 visual/responsive evidence is safe but neutral, so promotion requires readiness review and likely holdout evidence.
3. **Layout Stack / Repeated Section Composition**: implemented as a bounded seam; covered Experiment 02 visual evidence is safe but neutral, so promotion requires readiness review and stronger effect evidence.
4. **Capability Promotion / Kill Readiness**: evaluate Font Metrics, Responsive Constraints, and Layout Stack against implementation, visual safety, delta, capability effect, generated-source drift, baseline sync, holdout/cross-experiment, and architecture drift gates before adding more output-affecting generator capability work.
5. **Baseline Sync / Dependency Determinism Follow-Up**: Font Metrics baseline-sync readiness is currently blocked by Experiment 01 package manifest/runtime dependency drift. The root `@next/font` to `@fontsource/inter` migration is intentional for the Font Metrics seam, but the associated lockfile also contains unrelated transitive runtime dependency changes. The dependency-normalization preflight selected `implementation-adjustment-required`, so the next safe work is generated runtime dependency determinism before any Font Metrics baseline replacement or stable promotion.
6. **Holdout / Cross-Experiment Evidence**: if promotion readiness is blocked by generalization uncertainty, run a dedicated holdout evidence change rather than promoting from Experiment 01/02 alone.
7. **Asset and Vector Handling**: improve image/vector compilation only after evidence separates asset fidelity issues from layout, typography, responsive behavior, source ingest, verification scaling, or unresolved baseline drift.
8. **Token and Theme Emission**: promote repeated style facts into tokens only when cross-page reuse is visible in Design IR.

This queue is intentionally provisional. New evidence may reorder it, but every reorder must explain the problem-space layer, evidence, and rejected alternatives.

## Promotion Criteria

A capability can be promoted from candidate to stable generator behavior only when:

- The mismatch category is classified or intentionally recorded as `unclassified` with a follow-up path.
- The Design IR contract explicitly carries the facts the generator needs.
- The implementation is deterministic and does not depend on experiment names, file keys, node IDs, or fixture-specific selectors.
- Verification includes at least one regression case and one holdout or cross-experiment rationale.
- Output-affecting implementation has passed the Visual Diff Hard Gate; skipped or deferred visual diff evidence blocks completion and promotion.
- Semantic code-generation claims pass Semantic Coverage Gate and Raster Fallback Budget; fallback-heavy visual passes remain degraded evidence only.
- Architecture drift is checked across docs, OpenSpec specs, agent workflow reads, evidence policy, and generated runtime instructions.

## Kill Or Defer Criteria

A candidate should be killed or deferred when:

- It requires hidden intent that Design IR cannot represent yet.
- It reduces mismatch only for one fixture without a cross-experiment explanation.
- It increases generator complexity without a measurable acceptance surface.
- It belongs upstream in `design-understanding` or downstream in `verification-loop` rather than `project-generator`.
- It bypasses the compile seam or weakens fallback behavior.

## Workflow Responsibilities

- **Architecture docs** define durable strategy, constraints, foundations, and capability lifecycle.
- **OpenSpec** defines accepted requirement contracts for one change and updates main specs after archive.
- **GSD `.planning/ROADMAP.md`** tracks which phase is next, active, completed, or archived.
- **GSD phase files** hold execution context, plan, evidence, summary, and optional UAT notes.
- **Agent Fabric** generates workflow instructions, validates handoff state, and reports drift; it must not become the source of truth for generator strategy or GSD task decomposition.

## Current Semantic Generation Status

After `extract-exp03-fallback-section-text-dom-semantics`, Experiment 03 Design IR exposed source-backed fallback section text/action facts: section semantic coverage stayed `7/110`, text DOM readiness moved from `0/14` to `42/49`, component recognition moved from `7/49` to `49/49`, and fallback reliance remained `103/110`.

After `compile-exp03-announcement-text-action-semantics`, the project-generator consumed the first downstream family of those facts. Archived evidence records 28 announcement/cookie/banner-like sections with real `text-action-semantic` DOM/CSS overlays, 28 emitted text facts, and 14 emitted action facts. The configured Experiment 03 visual matrix passed 14/14 targets with max mismatch `0.007827812643958012` under threshold `0.01`.

This is meaningful semantic-generation progress, but it is not final semantic code-generation acceptance: section semantic coverage is not promoted beyond `7/110`, visual-region fallback reliance remains `103/110`, and unresolved `internal component semantics unavailable` findings remain attached to fallback-backed regions. Therefore visual pass plus DOM overlay must not be interpreted as promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

After `retire-exp03-announcement-cookie-banner-raster-fallback`, the project-generator retired `visual-region-fallback` raster UI regions for 7 desktop-width announcement/cookie/banner-like Text/Action sections while preserving fallback for mobile/small-width and unsupported sections. Fresh Experiment 03 visual evidence passed 14/14 configured targets with max mismatch `0.007827812643958012` under threshold `0.01`. Current generated output still contains 96 `visual-region-fallback` nodes, so this is bounded raster fallback retirement evidence, not final semantic acceptance, stable mismatch reduction, baseline replacement, promotion, or global generator improvement.

After `extract-exp03-internal-component-semantics-for-fallback-sections`, Design IR source-consumption evidence records bounded upstream semantic movement for Experiment 03 fallback-backed sections without changing generated output. The refreshed source-consumption run covered 14 page/viewport Design IR artifacts and 110 sections: 7 source-backed sections, 103 degraded/fallback-backed sections, 28 internal-component semantic components, 14 internal-component text facts, 14 action labels, 0 internal asset classifications, and 75 remaining `internal component semantics unavailable` findings. Aggregate component recognition is bounded at `77/77`, and text DOM readiness is `56/63`.

This is upstream source-understanding progress only. It does not reduce the 103/110 fallback-backed section count, does not update generated page output, does not prove visual mismatch improvement, and does not support promotion, baseline replacement, final broad Experiment 03 acceptance, or global generator-improvement claims.

After `assess-exp03-internal-component-semantics-impact-and-next-slice`, the internal-component extraction evidence is classified as useful but too narrow for a safe downstream generator implementation. The extracted facts are concentrated in repeated announcement/cookie-like bars, some labels are generic placeholder-like `Your Text`, internal asset classifications remain `0`, many Header/Footer source nodes expose shallow empty containers, and Hero/Feature/CTA source nodes often expose no children. Therefore the next action is a split back to source evidence recovery rather than another output-affecting `project-generator` implementation.

After `recover-exp03-figma-instance-component-source-evidence`, Experiment 03 Design IR source-consumption evidence records explicit source evidence recovery status for 110 section instances across 14 viewport targets. The evidence classifies 35 sections as recovered, 21 as provider-blocked shallow instances, 54 as still-unavailable empty provider-returned containers, and 0 as unclassified. Repeated content is source-backed, Header is partially recovered but still has shallow instances, Footer remains provider-blocked, and Hero/Feature/CTA/FAQ remain dominated by still-unavailable empty containers. This is source evidence diagnosis and provenance preservation only; it does not change generated output, reduce visual mismatch, retire raster fallback, promote a capability, replace accepted baselines, prove final Experiment 03 acceptance, or improve the global generator.

After `recover-exp03-provider-component-definition-depth-evidence`, a token-backed provider probe proved that provider-depth recovery is viable for the probed Experiment 03 nodes: 10/10 component definitions and 10/10 direct section nodes returned source children, totaling 854 recovered descendants and 180 text descendants. This means the earlier shallow/empty source evidence was at least partly an artifact selection/depth issue rather than proof of unrecoverable source design. The change adds reusable source-adapter and design-understanding summarization seams only; it does not update generated output, reduce visual mismatch, retire raster fallback, promote a capability, replace accepted baselines, prove final Experiment 03 acceptance, or improve the global generator.

After `integrate-exp03-provider-depth-into-source-consumption`, the provider-depth summary is consumed through source-adapter and design-understanding evidence helpers and the milestone decision is `go-generator-slice`. The selected downstream candidate is a bounded `hero` source-backed generator slice because archived provider-depth evidence exposes 3 Hero sections with 258 recovered descendants, 61 text descendants, 3 action facts, 51 component facts, and 1 asset fact. This is source-consumption decision evidence only; it does not update generated output, reduce raster fallback, improve visual mismatch, prove stable mismatch reduction, promote a capability, replace accepted baselines, prove final broad Experiment 03 acceptance, or improve the global generator.

## Next OpenSpec Candidate

The next safe candidate is a bounded `hero` generator slice driven by the provider-depth-backed Experiment 03 source-consumption evidence.

This should be a separate output-affecting `implementation-iteration` under `packages/project-generator/**`, scoped only to compiling source-backed Hero facts that are already present in provider-depth consumption evidence. It must not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

Minimum change scope:

- Consume only the selected Hero provider-depth source facts; Header/Footer remain not covered by this evidence set.
- Define expected semantic coverage movement before implementation and keep fallback budget impact bounded to Hero regions only.
- Run the Visual Diff Hard Gate with fresh target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and passing result.
- Classify generated-source drift before claiming any output-affecting completion.
- Keep allowed claims limited to the scoped Hero slice and forbid promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

Stop or split if the work requires baseline replacement, visual threshold changes, broad layout compiler rewrite, non-Hero component compilation, or claims beyond the scoped Hero generator slice.
