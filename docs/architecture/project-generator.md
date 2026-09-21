# Project Generator Architecture

Project ID: `project-generator`

Purpose: Generate runnable web projects such as Next.js or static HTML from Design IR and delivery constraints

Stack: `typescript-package-nextjs-output`

## Role In The Workspace

Document the stable architecture facts an implementation agent must read before changing `packages/project-generator`.

## Boundaries

- Write scope: `packages/project-generator/**`
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`

## Responsibility Model

`project-generator` is a deterministic compiler from explicit Design IR semantics to runnable project source. It must not become a second design-understanding system.

The preferred ownership flow is:

```text
Source facts
  -> design-understanding infers design intent
  -> Design IR records facts, intent, provenance, confidence, and ambiguity
  -> project-generator compiles explicit IR semantics
  -> framework adapters emit target project source
  -> verification-loop measures browser output and visual mismatch
```

The generator may choose target-framework implementation details, but it must not silently reinterpret raw source identity, Figma node ids, page names, or experiment ids as design intent.

## Fundamental Limits

`project-generator` is allowed to improve visual fidelity only within explicit source, IR, runtime, and evidence boundaries. It must not claim universal design-to-production correctness.

The architecture recognizes five fundamental limits:

1. **Incomplete source information**: design sources may omit business semantics, interactions, responsive intent, accessibility intent, runtime data, or content-priority decisions.
2. **Non-unique design intent**: one visual design can map to multiple valid component trees, layout models, token systems, and framework implementations.
3. **Design-tool and browser mismatch**: design tools and browsers differ in fonts, metrics, layout, filters, image scaling, antialiasing, and pixel rounding.
4. **Uncontrolled external dependencies**: provider APIs, assets, fonts, browser versions, package versions, OS rendering, and network availability can vary.
5. **Finite evidence cannot prove universal generalization**: experiments, fixtures, regressions, and holdouts only support bounded claims over sampled design classes.

The generator must respond to these limits by preserving provenance, exposing uncertainty, producing unsupported or degraded reports, and limiting acceptance claims to the evidence suite actually run.

## Systematic Generation Foundations

Future generator capability work depends on four foundations. They are cognitive, diagnostic, and capability-selection foundations; they are not proof that every design can be generated with low mismatch.

Long-term sequencing for these capabilities is tracked in `docs/architecture/project-generator-system-roadmap.md`. The roadmap explains capability lifecycle, promotion criteria, kill/defer criteria, and the boundary between architecture docs, OpenSpec requirements, GSD execution state, and Agent Fabric workflow checks.

1. **Layered problem space plus `unclassified`**: the thirteen generator problem-space categories provide the attribution coordinate system. `unclassified` keeps unknown failures visible instead of forcing them into familiar capabilities.
2. **Authoritative Design IR contract**: Design IR must distinguish observed facts, inferred intent, provenance, confidence, and unresolved ambiguity before the generator compiles anything.
3. **Deterministic generator compilation seam**: the generator must compile explicit IR semantics through narrow capability seams with explicit legacy fallback, not infer design meaning from source identity or experiment-specific context.
4. **Visual evidence and regression acceptance**: output-affecting capability changes must be validated through browser evidence, visual diff, regression budgets, hard guards, and holdout evidence before handoff completion, ready-to-archive, promotion, or mismatch-improvement claims.

These foundations form the minimum entry criteria for selecting or implementing a generator capability. A proposal that skips any of them risks adding another page-specific heuristic rather than improving the generation system.

## Visual Diff Hard Gate

Visual diff is a hard gate for any `project-generator` change that can affect generated page output, including HTML, CSS, assets, layout, typography, components, or rendering behavior.

Required evidence:

- Generated project artifact paths.
- Browser render evidence.
- Target design or baseline screenshot path.
- Generated page screenshot path.
- Visual diff or mismatch report path.
- Threshold, viewport, command, timestamp, and result.

Unit tests, OpenSpec validation, Agent Fabric doctor, generated-runtime drift checks, and written follow-up notes never substitute for visual diff evidence. If the evidence is skipped, pending, blocked, unavailable, or deferred, the safe state is `effect-evidence-required`, not `handoff completed`, `ready-to-archive`, or `mismatch improved`.

Passing the product mismatch threshold is only a visual safety gate. Generator capability evaluation must also record:

- **Visual delta**: compare candidate mismatch against the accepted baseline and classify the result as `improved`, `neutral`, or `regressed`.
- **Capability effect**: explain whether the selected capability plausibly affected the measured output, or whether the evidence only proves that the new seam is safe for covered fixtures.
- **Claim boundary**: separate implementation completion, baseline replacement, capability promotion, and mismatch-improvement claims.

A candidate that remains under threshold but is neutral or not attributable to the selected capability may be implementation-complete, but it must not be promoted as mismatch-improving. A candidate that regresses relative to accepted baseline must be treated as a regression unless an explicit product decision accepts the trade-off.

For non-output generator changes, the OpenSpec proposal and GSD verification must explicitly mark the gate as `not-applicable` and state why generated page output cannot change.

## Semantic Code Generation Acceptance

Visual similarity is necessary but insufficient for design-to-production acceptance. A generated page can match the design visually while still being mostly raster-backed, uneditable, and semantically weak. True code-generation acceptance therefore combines three gates:

1. **Visual Diff Gate**: the browser-rendered output stays within the configured visual threshold for the page and viewport.
2. **Semantic Coverage Gate**: the output represents design structure as real DOM, CSS, component boundaries, text, actions, and layout semantics sourced from Design IR.
3. **Raster Fallback Budget**: source-backed raster fallback is bounded, explicitly degraded, and excluded from semantic success unless the same region is also represented by real DOM/CSS/component structure.

Required semantic evidence for any semantic code-generation quality, capability-effect, promotion, or final-acceptance claim:

- **Section semantic coverage**: generated sections backed by explicit Design IR semantics divided by total evaluated sections.
- **Text DOM coverage**: visible text represented as selectable/editable DOM text divided by visible text expected from source/Design IR evidence.
- **Component recognition coverage**: regions mapped to known component roles or reusable component structures divided by expected component-like regions.
- **Asset-vs-raster classification**: images classified as design assets, icons/vector exports, content images, visual-region fallback, full-page raster fallback, or `unclassified`.
- **Visual-region fallback ratio and budget**: raster fallback usage with numerator, denominator, configured budget, degraded reason, source artifact, and unresolved semantic facts.

Raster fallback remains allowed as a degraded scaffold, reference evidence, or temporary visual safety mechanism. It must not be the main success path. Fallback-backed regions do not count toward semantic coverage, text DOM coverage, or component recognition coverage unless independently represented by real generated code.

When exact numeric fallback budgets are not calibrated, evidence must record `budget-not-established`; fallback-heavy output may still claim bounded visual evidence, but it must not claim semantic code-generation acceptance, promotion, accepted baseline replacement, stable mismatch reduction, final broad experiment acceptance, or global generator improvement.

## Governed Discovery Probes

A governed discovery probe is an evidence-producing experiment for ranking generator capability candidates. It is not an implementation, promotion, accepted baseline update, or stable mismatch-improvement claim.

Discovery probes exist to avoid a selection deadlock when existing evidence is insufficient to choose the next capability but strict acceptance gates correctly block baseline replacement or promotion. They are allowed to affect generated output only inside isolated candidate or phase-scoped artifact paths.

When a manifest-backed governed probe runner is available, discovery probes must execute through that runner rather than ad hoc generated-source edits or direct default `project-generator` mutation. Runner success proves only the governed execution seam and recorded evidence quality; it does not prove candidate capability completion or stable visual mismatch reduction.

Every output-affecting discovery probe must record:

- Candidate capability and generator problem-space category.
- Falsifiable hypothesis and expected affected regions.
- Experiment scope, isolated artifact boundary, kill criteria, and batch candidate limit.
- Generated project artifacts, browser render evidence, target screenshot, generated screenshot, visual diff or mismatch report, threshold, viewport, command, timestamp, and result.
- Source diff classification separating expected capability drift, metadata/path drift, dependency lock drift, semantic unrelated drift, and `unclassified` drift.
- Exit decision: `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`.
- Allowed and forbidden claims.

Probe evidence may support candidate ranking under isolated conditions. It must not be used to claim capability completion, promotion, default generator behavior, accepted baseline replacement, or stable mismatch reduction. Missing visual diff evidence or unresolved unexpected source drift blocks probe completion and candidate selection.

## Generator Problem Space

The generator capability problem space is a discovery vocabulary and attribution coordinate system. It is not an implementation backlog, complete registry, or requirement to implement every category upfront.

The stable top-level problem-space categories are:

1. Page topology.
2. Component composition.
3. Layout primitives.
4. Geometry and constraints.
5. Positioning, layers, and clipping.
6. Responsive behavior.
7. Typography and text layout.
8. Images and vector assets.
9. Visual styles and effects.
10. Tokens and themes.
11. Content and semantics.
12. State and interaction.
13. Framework adapter emission.

The category set should be treated as closed enough for attribution, while concrete candidate capabilities remain open to extension as new designs expose new patterns.

## Attribution Contract

Every generator-related mismatch or generation failure should be described with:

- `stage`: the earliest responsible stage, such as `source-adapters`, `design-understanding`, `design-ir`, `project-generator`, `framework-adapter`, `agent-environment`, or `verification-loop`.
- `category`: one of the generator problem-space categories when the owner is generator-related.
- `candidateCapability`: the smallest plausible capability slice, when known.
- `confidence`: the confidence level for the attribution.
- `evidence`: concrete paths, reports, screenshots, visual-diff regions, generated source, or IR excerpts supporting the attribution.
- `reason`: why the issue belongs to that stage and category.

`unclassified` is a valid attribution result when evidence cannot identify the responsible category, stage, or capability. High-impact `unclassified` findings block first capability selection until they are classified, the taxonomy is updated, or the item is explicitly ruled out of generator scope.

## Capability Evolution Rules

- Select each generator capability only after evidence-backed attribution and candidate scoring; do not treat prior queue order as approval.
- Declare one governed work mode for each generator capability change before execution: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, or `discovery-probe`; use `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md` for allowed actions, forbidden claims, and evidence gates.
- When direct capability selection is blocked but evidence can be produced safely, use governed discovery probes before implementation rather than weakening acceptance gates.
- Do not select `Layout Stack`, Typography, Asset Crop, Responsive Reflow, or any other candidate solely because it appears foundational.
- Introduce each capability through a narrow migration seam with explicit legacy fallback.
- Keep future TypeScript changes under `packages/**` split into focused modules rather than growing package `index.ts` files.
- Do not add behavior keyed to experiment id, file key, node id, page name, or benchmark identity.
- Do not reduce mismatch through screenshot substitution or hand-edited generated business code.
- Produce machine-readable degraded or unsupported behavior when explicit IR semantics cannot be compiled.

## Implemented Capability Seams

### Font Metrics And Fallback

`Font Metrics and Fallback` is the first generator capability seam. It compiles explicit Design IR typography facts into browser CSS style entries, deterministic fallback stacks, source font `@font-face` rules, and degraded findings for unavailable fonts or ambiguous typography facts.

The seam is implemented in focused `packages/project-generator/src/typography-*` modules. The public generator entrypoints remain stable, while `generateNextJsProject` exposes a `typographyReport` that distinguishes implementation evidence from broader capability-promotion claims.

Post-Font Metrics status is `implementation-complete-not-promoted`: covered Experiment 01/02 visual evidence is safe, Experiment 01 improved slightly, Experiment 02 was neutral, and generated-source baseline synchronization plus stable promotion remain deferred. The next output-affecting capability must wait for residual mismatch attribution and baseline-sync readiness instead of defaulting to `Layout Stack` or any other candidate.

## Change Notes

- Required read path: `docs/architecture/project-generator.md`
- Related review: `docs/architecture/project-generator-capability-system-adversarial-review.md`
- Keep this document current when architecture, dependencies, APIs, or runtime constraints change.
- The generator must expose a stable stage entrypoint that `delivery-runner` can invoke to regenerate generated projects from Design IR without hand-written page edits.
