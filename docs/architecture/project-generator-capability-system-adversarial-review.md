# Project Generator Capability System Adversarial Review

Date: 2026-08-28

Status: second-order reviewed architectural direction; approved as requirement input, not an implementation specification

Related documents:

- `docs/architecture/project-generator.md`
- `docs/architecture/design-ir.md`
- `docs/experiments/experiment-evidence-regression-foundation-summary.md`
- `docs/experiments/experiment-01-visual-fidelity-iteration-retrospective.md`
- `docs/experiments/experiment-02-generalization-retrospective.md`

## Review Context

Experiment 01 and Experiment 02 have completed their primary role as workflow and tool-development experiments. They established useful source-ingestion, Design IR, generation, browser verification, visual comparison, evidence, and acceptance workflows.

The central product objective of `design-to-production`, however, remains the quality of the generated result: given a design source, produce a visually faithful, runnable, responsive, and maintainable website. The evidence-regression foundation improved measurement reliability and workflow stability, but it did not directly improve `project-generator` output quality.

An initial proposal suggested improving `project-generator` through three actions:

1. Analyze visual diffs and prioritize the highest-mismatch regions.
2. Select only capabilities that improve multiple experiments.
3. Establish generator-specific acceptance based on experiment mismatch and no-regression results.

This document subjects that proposal to adversarial review and replaces it with a more systematic, deterministic, and evolvable construction model.

## Overall Judgment

The three proposed actions are not wrong, but they are tactical techniques rather than a sufficient architecture for evolving `project-generator`.

The revised direction is valid only with an evolutionary constraint:

> Keep visual fidelity as the north-star outcome. Define only a minimal capability meta-contract, validate one evidence-selected vertical slice across IR, generation, fixtures, benchmarks, and quality gates, and expand the capability system only when the slice produces measurable quality improvement with bounded, justified, and recoverable migration complexity.

An explicit, versioned, and composable capability model remains the long-term direction. It must emerge from proven slices rather than be implemented upfront as a complete platform.

The next generator capability proposal must be grounded in four foundations before implementation begins:

1. A layered generator problem space with `unclassified` as a first-class attribution result.
2. An authoritative Design IR contract that separates facts, inferred intent, provenance, confidence, and ambiguity.
3. A deterministic generator compilation seam with explicit capability routing and legacy fallback.
4. A visual evidence and regression acceptance system with hard guards, no-regression budgets, and holdout evidence.

Skipping any foundation invalidates the capability proposal because the work cannot prove that it is systematic, deterministic, evolvable, or generalizable beyond the known experiments.

## Fundamental Limits Of Design-To-Production

The capability system can improve generation quality, make mismatch attributable, and reduce repeated failure modes. It cannot make design-to-production a perfect or universally guaranteed transformation.

Five fundamental limits define the architecture boundary:

1. **Incomplete source information**: a design source may not contain business semantics, interaction rules, responsive intent, accessibility intent, runtime data, or content-priority decisions. The system can preserve facts and request missing intent, but it cannot recover information that was never encoded or infer it with certainty.
2. **Non-unique design intent**: the same static visual result can be implemented by many valid component trees, layout models, and token systems. The system can choose a deterministic interpretation with provenance and confidence, but it cannot prove that one implementation is the only correct one.
3. **Design-tool and browser model mismatch**: Figma-like design tools and web browsers differ in font rasterization, text metrics, layout algorithms, filter behavior, image scaling, antialiasing, and pixel rounding. The system can calibrate and bound these differences, but it cannot eliminate them completely.
4. **Uncontrolled external dependencies**: provider APIs, exported assets, fonts, browser versions, package versions, OS rendering, and network availability introduce variability. The system can pin versions, cache evidence, verify hashes, and expose provider refresh gates, but it cannot make all external systems deterministic.
5. **Finite evidence cannot prove universal generalization**: experiments, fixtures, regressions, and holdout designs provide evidence over sampled cases. They can support promotion or rejection of a capability, but they cannot guarantee low mismatch for every future design class.

These limits do not weaken the project goal. They define what the system must make explicit: observed facts, inferred intent, uncertainty, unsupported cases, degraded behavior, evidence scope, and regression budgets.

Any future claim that the generator can handle all design types with consistently low mismatch must be rejected unless it is restated as a bounded claim over a declared source class, capability set, runtime, and evidence suite.

## Adversarial Review Of The Initial Proposal

### Proposal 1: Start From Visual Diff Analysis

The initial recommendation was to divide a page into regions such as Hero, Pricing, Features, FAQ, CTA, and Footer, then optimize the regions contributing the most visual mismatch.

#### Supporting Argument

- Diff analysis quickly identifies where visible errors concentrate.
- It produces measurable before-and-after evidence.
- It is effective for localized typography, spacing, image crop, and positioning problems.

#### Adversarial Argument

A visual diff describes where the output differs, but it does not reliably identify which system capability is missing.

A high-mismatch Hero region may be caused by:

- The source adapter failing to export the correct asset.
- Design understanding losing layout constraints.
- Design IR lacking an explicit semantic representation.
- The generator selecting the wrong layout primitive.
- A font or browser runtime difference.
- Incorrect screenshot scale or visual-comparison parameters.

Directly changing the generator in response to a diff can produce:

- Page-specific compensation values.
- Branches tied to known node ids or experiment identifiers.
- Absolute-position fixes valid only at one viewport.
- Lower pixel mismatch at the cost of responsiveness or maintainability.
- Rules that improve Experiment 01 but have no value for Experiment 03.

#### Review Conclusion

Diff analysis should remain a diagnostic signal, not the source of the generation architecture.

The correct flow is:

```text
visual diff exposes a symptom
  -> identify the earliest stage where required information was lost
  -> define the missing semantic or generation capability
  -> update the capability contract
  -> use visual diff to verify the result
```

### Proposal 2: Select Only Cross-experiment Problems

The initial recommendation was to implement only capabilities that improve both Experiment 01 and Experiment 02.

#### Supporting Argument

- It reduces the risk of overfitting one page.
- It discourages experiment-specific conditional logic.
- It demonstrates that a capability applies to more than one sample.

#### Adversarial Argument

Experiment 01 and Experiment 02 are both marketing landing pages. They do not represent the complete design-to-code problem space.

Using only their intersection as the capability source introduces sample bias:

```text
Experiment 01 ─┐
               ├─ shared landing-page capabilities
Experiment 02 ─┘
```

Important capabilities could be excluded simply because neither existing experiment contains them:

- Data tables and dense dashboard grids.
- Form states and validation.
- Design System component variants.
- Shared multi-page navigation and layout.
- Interactive states.
- Mobile-first layout behavior.
- Content-length and localization variation.

Two experiments may also exhibit the same visual symptom for different reasons. Shared symptoms do not prove a shared underlying capability gap.

#### Review Conclusion

Cross-experiment validation is necessary as a no-overfitting check, but it cannot be the only method for defining capabilities.

Capabilities should come from an explicit design-language and generation model. Existing experiments should verify compatibility and no regression.

### Proposal 3: Establish Generator-specific Visual Acceptance

The initial recommendation was to accept generator changes when Experiment 01 and Experiment 02 mismatch improved or did not regress.

#### Supporting Argument

- It protects historical output quality.
- It connects generator changes to measurable results.
- It detects improvements to one experiment that regress another.

#### Adversarial Argument

Visual mismatch is an end-to-end system result, not an output owned exclusively by `project-generator`.

```text
source facts
    -> design understanding
    -> Design IR
    -> project generator
    -> browser runtime
    -> visual mismatch
```

If Design IR does not express responsive constraints, the generator must guess. Holding only the generator accountable for mismatch encourages it to absorb logic that belongs in `design-understanding`.

This leads to:

- A generator that performs both design interpretation and code generation.
- A Design IR layer with weak or unenforced semantics.
- Accumulation of unexplained heuristics in generator adapters.
- Framework adapters interpreting the same design differently.
- Difficulty identifying whether a failure belongs to source extraction, IR construction, generation, or runtime.

#### Review Conclusion

Generator-specific structural and semantic contract tests are necessary, but they cannot replace end-to-end system acceptance.

The generator should be directly responsible for:

- Correct implementation of Design IR semantics.
- Deterministic output for the same IR, configuration, and version.
- Maintainable project structure.
- Correct use of layout, component, token, asset, and responsive primitives.

Visual mismatch remains a system-level acceptance metric.

## Current Architectural Gap

The current architecture documents establish package boundaries but do not yet define a complete generation semantics contract.

They do not fully specify:

- Which layout concepts Design IR can represent.
- Which inferences must be completed by `design-understanding`.
- What `project-generator` may infer and what it must not infer.
- How a generation capability is registered, composed, versioned, and deprecated.
- Which consistency guarantees every framework adapter must satisfy.
- How unsupported or ambiguous design intent is represented and degraded explicitly.

Without this contract, generator evolution will tend toward accumulated visual heuristics instead of a coherent compilation model.

## Revised Systematic Construction Model

### 1. Establish A Generation Capability Model

Generator development should reason in reusable capabilities rather than page regions. The capability taxonomy is a discovery vocabulary and attribution coordinate system, not an implementation backlog or complete platform requirement.

The problem space should be closed at the category level and open at the capability-instance level. New designs may introduce new candidate capabilities, but every observed mismatch must either map to one of the stable problem-space categories or be recorded as `unclassified` until the model is corrected.

```text
Generator-relevant problem space
├── Page topology
│   ├── single page structure
│   ├── multi-route pages
│   ├── section order
│   ├── shared layout or app shell
│   └── page-level background and canvas size
├── Component composition
│   ├── repeated structure
│   ├── component instance
│   ├── variant
│   ├── slot
│   ├── nested composition
│   └── local override
├── Layout primitives
│   ├── vertical stack
│   ├── horizontal row
│   ├── wrapping row
│   ├── grid
│   ├── container
│   ├── overlay
│   ├── absolute region
│   ├── freeform canvas
│   ├── alignment
│   ├── distribution
│   └── source order versus visual order
├── Geometry and constraints
│   ├── fixed size
│   ├── intrinsic size
│   ├── fill available
│   ├── hug content
│   ├── min and max constraints
│   ├── aspect ratio
│   ├── pinning and insets
│   ├── percentage or viewport-relative sizing
│   ├── content-dependent height
│   ├── baseline alignment
│   └── pixel rounding
├── Positioning, layers, and clipping
│   ├── relative position
│   ├── absolute position
│   ├── sticky or fixed position
│   ├── z-order
│   ├── stacking context
│   ├── overflow
│   ├── clipping
│   ├── masking
│   ├── nested coordinate space
│   └── transform
├── Responsive behavior
│   ├── breakpoint intent
│   ├── fluid scaling
│   ├── stack-to-row or row-to-stack change
│   ├── grid column change
│   ├── wrapping
│   ├── resizing
│   ├── reordering
│   ├── visibility change
│   ├── content priority
│   ├── spacing change
│   ├── typography scaling
│   ├── asset crop change
│   └── mobile navigation
├── Typography and text layout
│   ├── font asset resolution
│   ├── font weight and style mapping
│   ├── font metrics
│   ├── fallback behavior
│   ├── font loading
│   ├── size, line height, and letter spacing
│   ├── alignment
│   ├── wrapping and no-wrap
│   ├── explicit line break
│   ├── truncation or clamp
│   ├── inline rich text
│   ├── gradient text
│   └── baseline positioning
├── Images and vector assets
│   ├── raster image
│   ├── svg
│   ├── icon
│   ├── illustration
│   ├── image fill
│   ├── object fit and object position
│   ├── crop
│   ├── aspect ratio
│   ├── mask or clip path
│   ├── repeated background
│   ├── responsive asset variant
│   ├── source-backed composite region
│   ├── asset coverage deduplication
│   └── missing asset degradation
├── Visual styles and effects
│   ├── solid fill
│   ├── linear or radial gradient
│   ├── border and per-side border
│   ├── radius and per-corner radius
│   ├── shadow and inner shadow
│   ├── blur and background blur
│   ├── opacity
│   ├── blend mode
│   ├── filter
│   ├── stroke
│   ├── divider
│   ├── decorative shape
│   └── layered background
├── Tokens and themes
│   ├── color token
│   ├── spacing token
│   ├── typography token
│   ├── radius token
│   ├── shadow token
│   ├── size token
│   ├── component token
│   ├── semantic token
│   ├── token alias
│   ├── theme mode
│   └── token override
├── Content and semantics
│   ├── heading hierarchy
│   ├── paragraph
│   ├── list
│   ├── link
│   ├── button
│   ├── image semantics
│   ├── navigation
│   ├── landmark
│   ├── form control
│   ├── table
│   └── decorative versus semantic content
├── State and interaction
│   ├── hover, focus, active, and disabled
│   ├── selected state
│   ├── expanded or collapsed state
│   ├── tabs
│   ├── accordion
│   ├── dropdown
│   ├── modal
│   ├── drawer
│   ├── tooltip
│   ├── carousel
│   └── validation, loading, empty, and error states
└── Framework adapter emission
    ├── Next.js App Router output
    ├── static HTML output
    ├── route emission
    ├── shared layout emission
    ├── component file emission
    ├── CSS strategy
    ├── asset import strategy
    ├── font integration
    ├── metadata
    └── deterministic file tree
```

This model intentionally separates generator-relevant capabilities from adjacent responsibilities:

- `source-adapters` owns provider access, source capture, baseline images, and provider asset export.
- `design-understanding` owns recognition of layout intent, component identity, repeated patterns, token candidates, and ambiguity before IR emission.
- Design IR owns the authoritative expression of observed facts, inferred intent, provenance, confidence, and unresolved ambiguity.
- `project-generator` owns deterministic compilation of explicit IR semantics into target project source.
- `verification-loop` owns screenshot capture, visual diff, region attribution, and browser evidence.

Every candidate capability should define:

- The Design IR input contract.
- The generated output semantics.
- Supported and unsupported cases.
- Explicit degradation behavior.
- Determinism requirements.
- Minimum test fixtures.
- Framework-adapter consistency requirements.

This makes capabilities independently understandable, testable, replaceable, and versionable.

`unclassified` is a first-class attribution result, not a miscellaneous bucket. A mismatch or generation failure must be recorded as `unclassified` when the responsible category, stage, or capability cannot be determined from current evidence. High-impact `unclassified` items block first-slice selection until one of the following happens:

- Additional evidence assigns the issue to an existing category with an explicit confidence level.
- The problem-space taxonomy is versioned to add a justified category or candidate capability.
- The item is ruled out of scope because it belongs to source capture, environment runtime, verification calibration, or another non-generator owner.

This prevents first-slice selection from forcing unknown failures into familiar capabilities such as Layout Stack, Typography, or Asset Crop.

### 2. Treat Project Generator As A Compiler

The preferred responsibility flow is:

```text
Figma and source facts
       ↓
Design Understanding
  infers layout and design intent
       ↓
Design IR
  expresses layout, components, tokens,
  responsive intent, and ambiguity
       ↓
Project Generator
  deterministically compiles the IR
       ↓
Framework Adapter
  emits Next.js, static HTML, or another target
```

Core principles:

- `design-understanding` determines what the design means.
- `project-generator` determines how explicit IR semantics map to a target framework.
- The generator must not reinterpret raw Figma coordinates as a second design-understanding system.
- Uncertain intent must remain visible as ambiguity rather than being silently converted into arbitrary positioning.
- The same IR, generator version, adapter version, and configuration should produce the same source tree.

This division creates deterministic ownership and prevents framework adapters from developing incompatible design interpretations.

### 3. Establish A Benchmark Pyramid

Two complete landing pages are insufficient as the only generator tests. A multi-level benchmark system is required.

```text
                 ┌────────────────────┐
                 │ Unseen Holdout     │
                 ├────────────────────┤
                 │ Real Experiments   │
                 ├────────────────────┤
                 │ Composition Cases  │
                 ├────────────────────┤
                 │ Capability Fixtures│
                 └────────────────────┘
```

#### Capability Fixtures

Each generation capability receives a minimal fixture, such as:

- A two-column grid.
- Automatically wrapping text.
- A centered constrained container.
- Image cropping.
- Overlay positioning.
- Mobile stacking.

These fixtures verify IR-to-code behavior, deterministic source generation, and small-region rendering without running an entire experiment.

#### Composition Cases

Composition fixtures verify combinations of capabilities:

- Hero, overlay, and CTA.
- Pricing grid and featured card.
- FAQ and repeated items.
- Navigation and responsive collapse.

#### Real Experiments

Experiment 01, Experiment 02, and future experiments validate complete pipeline behavior and complex capability composition.

#### Unseen Holdout Designs

Some designs must remain outside day-to-day tuning. They should run at milestones to detect whether changes generalized or merely fit known benchmarks.

Without capability fixtures, full-page failures are difficult to locate. Without holdout designs, passing known experiments does not prove generalization.

### 4. Establish A Multi-dimensional Quality Model

Global visual mismatch is important but insufficient as the sole optimization target.

```text
Visual Fidelity
├── geometry
├── typography
├── color
├── assets
└── region mismatch

Structural Fidelity
├── section structure
├── content order
├── repeated components
└── semantic elements

Responsive Fidelity
├── overflow
├── reflow
├── breakpoint behavior
└── mobile visual baseline

Engineering Quality
├── component reuse
├── token reuse
├── no screenshot substitution
├── no experiment-specific branches
└── maintainable project structure

Reproducibility
├── source identity
├── deterministic output
├── runtime fingerprint
└── stable mismatch interval
```

A single global mismatch score can otherwise reward invalid solutions such as full-page screenshot substitution, excessive absolute positioning, or experiment-specific code.

### 5. Establish Capability Promotion And Evolution

Once multiple capabilities have demonstrated reusable value, each capability should follow a defined lifecycle:

```text
discover capability gap
  -> define semantic contract
  -> add minimal fixture
  -> extend Design IR
  -> implement generator support
  -> run composition tests
  -> run existing experiments
  -> run holdout designs
  -> promote capability
```

Suggested future capability states:

- `experimental`
- `candidate`
- `stable`
- `deprecated`

The initial vertical slice should not require a lifecycle service or a complete registry. Its minimal meta-contract needs only:

- Capability id and contract version.
- Owner.
- Input predicate.
- Output invariants.
- Unsupported and degraded behavior.
- Fixture references.
- Experiment and holdout coverage.

After repeated capability promotion creates a demonstrated governance need, an expanded capability record may include:

- Capability id.
- Schema version.
- Owning package.
- Supported adapters.
- Known limitations.
- Fixture coverage.
- Experiment coverage.
- Compatibility and migration rules.

This allows later React, static HTML, or other adapters to declare their actual support rather than claiming implicit equivalence.

## Revised Role Of The Initial Three Techniques

| Initial recommendation | Revised role |
| --- | --- |
| Analyze visual diffs | Diagnostic mechanism, not the source of architecture |
| Select cross-experiment problems | No-overfitting and compatibility check, not the capability-definition method |
| Generator-specific acceptance | Local semantic and structural contract testing, not a replacement for system acceptance |

## Second-order Adversarial Review Of The Construction Method

The first review corrected a tactical, diff-driven roadmap by introducing capabilities, semantic contracts, deterministic generation, benchmark levels, and capability evolution. A second-order review is necessary because that correction can itself overreach: a coherent architecture can become a large speculative platform before it improves a single generated result.

The method under review is:

```text
minimal capability meta-contract
  -> one real vertical slice
  -> validate IR, generator, fixtures, benchmarks, and quality
  -> expand only if the slice proves better output quality with bounded complexity
```

### Challenge 1: Capability Architecture Can Become Premature Bureaucracy

#### Adversarial Argument

A complete taxonomy, registry, lifecycle, compatibility matrix, and adapter support declaration can consume substantial effort while preserving the current visual mismatch. The project could become better at describing capabilities than generating designs.

#### Correction

- Treat the capability taxonomy as a discovery vocabulary, not a schema that must be implemented.
- Introduce an abstraction only after a concrete slice needs it or repeated implementations expose the same concept.
- Start with the minimal meta-contract defined above; do not build registry infrastructure for the first slice.
- Extract shared lifecycle and versioning mechanisms only after at least two independently useful capabilities demonstrate repeated governance needs.

#### Verdict

The capability direction survives only as an incremental construction method. An upfront capability platform is rejected.

### Challenge 2: The Compiler Metaphor Can Hide Uncertain Inference

#### Adversarial Argument

Source-to-code is not a conventional compiler pipeline. Figma nodes and screenshots often underdetermine responsive intent, semantic grouping, component boundaries, and content behavior. Calling the generator deterministic does not make inferred Design IR correct.

#### Correction

Design IR must distinguish at least three epistemic classes:

1. **Observed facts**: values directly supported by source artifacts, such as bounds, paint, text content, and explicit constraints.
2. **Inferred intent**: layout, component, token, or responsive meaning selected by `design-understanding`, with provenance and confidence.
3. **Unresolved ambiguity**: competing interpretations or missing evidence that must remain explicit rather than being silently converted into generator heuristics.

The generator may deterministically compile an explicit interpretation, reject unsupported ambiguity, or apply a declared degraded behavior. It must not silently perform a second, framework-specific design-understanding pass.

#### Verdict

The compiler metaphor is useful for responsibility boundaries, but only after uncertainty and provenance become part of the input contract.

### Challenge 3: Multi-dimensional Quality Can Dilute The Primary Objective

#### Adversarial Argument

If visual, structural, responsive, engineering, and reproducibility scores are combined into a broad quality index, generator work can report progress while visible fidelity remains unchanged. Maintainability can become an excuse for poor rendering, while a low mismatch can reward screenshot substitution or page-specific patches.

#### Correction

Quality must use an asymmetric model:

- **Optimization objective**: visual fidelity, measured globally and by meaningful regions and viewports.
- **Hard guards**: buildability, browser renderability, no screenshot substitution, no experiment-specific branches, declared responsive behavior, and maintainable generated structure.
- **Diagnostic dimensions**: structural, responsive, asset, typography, and reproducibility measures used to locate causes, not to average away visual failure.

A change is not successful when engineering quality improves but visual fidelity does not. It is also not promotable when visual fidelity improves by violating a hard guard.

#### Verdict

Visual fidelity remains the north star. Other dimensions constrain and explain optimization; they do not replace it.

### Challenge 4: “Deterministic” Has Multiple Meanings

#### Adversarial Argument

Requiring exact pixel identity across machines is unrealistic because browser versions, font availability, GPU paths, and rasterization can vary. Conversely, allowing broad visual tolerance can hide nondeterministic source generation.

#### Correction

The project must distinguish:

| Layer | Determinism requirement |
| --- | --- |
| Source determinism | Identical normalized IR, generator version, adapter version, and configuration produce the same normalized source-tree hash. Volatile metadata is excluded by contract. |
| Structural equivalence | Generated component hierarchy, semantic elements, assets, and layout primitives satisfy the same invariants even when non-semantic formatting differs. |
| Visual stability | A pinned runtime produces mismatch within a predeclared tolerance interval; exact cross-runtime pixel identity is not required. |

Runtime fingerprints remain part of evidence. A tolerance must be declared before evaluation and must not be widened after observing a failure.

#### Verdict

Determinism remains required, but it is layered rather than reduced to exact screenshot hashes.

### Challenge 5: The Benchmark Pyramid Can Still Overfit

#### Adversarial Argument

Capability fixtures can encode the implementation, known experiments can encourage special cases, and holdout designs stop being holdouts once their failures guide development. More benchmark levels do not automatically create generalization.

#### Correction

- Define fixtures from capability semantics and invariants, not from snapshots of one experiment.
- Keep Experiment 01/02 as visible regression benchmarks, never as the only evidence of recurrence.
- Record when a holdout is exposed to development. Once used for diagnosis, demote it to a known regression benchmark.
- Maintain a rotating holdout pool and introduce fresh designs at milestone reviews.
- Reject node-id, file-key, experiment-id, page-name, and benchmark-specific generation branches.
- Require a capability to improve or correctly handle at least one design outside the examples used to derive its implementation.

#### Verdict

The benchmark pyramid is retained only with contamination tracking, rotating holdouts, and explicit anti-special-casing guards.

### Challenge 6: The First Vertical Slice Can Bias The Architecture

#### Adversarial Argument

Selecting `Layout Stack` because it appears foundational is still intuition-driven. A poorly selected first slice can validate only what is easy to model rather than what materially reduces mismatch.

#### Correction

Candidate slices must be scored before selection:

| Criterion | Weight | Question |
| --- | ---: | --- |
| Visual-fidelity impact | 30% | How much meaningful mismatch can this capability remove? |
| Recurrence | 20% | Does the gap recur across independent designs or source patterns? |
| Cross-design relevance | 20% | Is it useful beyond landing pages and the known experiments? |
| Observability and testability | 15% | Can inputs, outputs, and failure modes be isolated and measured? |
| Semantic readiness | 10% | Can facts, inferred intent, and ambiguity be represented without hidden generator inference? |
| Migration safety | 5% | Can it be introduced behind a narrow seam with limited blast radius? |

Scores must cite evidence and be recorded before implementation. The highest score is not automatically selected: the first slice should be the smallest candidate above the agreed threshold that can exercise the entire construction method. Any candidate requiring experiment-specific logic is disqualified.

#### Verdict

`Layout Stack` remains only an example. The first slice is not approved until it wins a documented selection review.

### Challenge 7: A Capability Model Can Trigger A Big-bang Rewrite

#### Adversarial Argument

The current generator already contains working behavior and accumulated heuristics. Replacing it with a new compiler architecture in one step would erase characterization, enlarge the failure surface, and make quality regressions difficult to attribute.

#### Correction

Use a strangler migration:

```text
characterize current behavior
  -> create a narrow capability seam
  -> route only matching IR through the new slice
  -> retain the legacy path as an explicit fallback
  -> compare structural and visual evidence
  -> promote, revise, or remove the slice
  -> retire legacy logic only after proven coverage
```

Future TypeScript work under `packages/**` must place capability contracts, selection, compilation, and verification helpers in focused modules rather than continuing to grow package `index.ts` files.

#### Verdict

Incremental migration is mandatory. A generator rewrite is rejected unless separate evidence later proves it safer than strangler migration.

### Challenge 8: Governance Cost Can Exceed Capability Value

#### Adversarial Argument

Ownership, versioning, promotion states, compatibility rules, and coverage records all have maintenance cost. Applying the full lifecycle to one experimental capability would create ceremony without meaningful coordination value.

#### Correction

For the first slice, governance is limited to the minimal meta-contract and its evidence. Lifecycle states, registry automation, compatibility matrices, and deprecation machinery are introduced only when a real coordination or migration problem appears repeatedly.

#### Verdict

Governance must be earned by demonstrated reuse. The architecture may define future concepts, but the implementation must not materialize them speculatively.

## Corrected Minimum Viable Construction Method

The approved construction method is:

1. **Characterize the current path**: preserve representative generator outputs, structural behavior, runtime fingerprint, and visual baselines before changing behavior.
2. **Attribute the capability gap**: use diff evidence to identify the earliest stage where required information is lost or miscompiled.
3. **Select one slice systematically**: score candidates using the published criteria and reject experiment-specific solutions.
4. **Define only the slice contract**: record the minimal meta-contract, Design IR semantics, provenance, ambiguity, invariants, and degraded behavior required by that slice.
5. **Introduce a narrow migration seam**: route only matching inputs through the new capability and preserve an explicit legacy fallback.
6. **Validate through the benchmark pyramid**: run capability fixtures, composition cases, known regressions, and an uncontaminated holdout under pinned runtime evidence.
7. **Promote or kill the slice**: retain it only if it improves visual fidelity, passes hard guards, generalizes beyond its derivation examples, and does not add disproportionate complexity.
8. **Extract the next abstraction only after repetition**: expand registry, lifecycle, adapter declarations, or shared orchestration only when multiple proven slices require them.

This sequence validates the architecture while still allowing the architecture to fail cheaply.

## Executable Decision Gates And Kill Criteria

Every capability change proposal must declare its thresholds before implementation. Results must not redefine the pass conditions retrospectively.

### Gate A: Problem Attribution

Pass only when evidence identifies the responsible stage and shows why the gap belongs in Design IR, `project-generator`, or a specific adapter. Stop when the same symptom can plausibly be explained by unresolved source, runtime, or comparison defects.

### Gate B: Contract Readiness

Pass only when the input predicate, output invariants, unsupported behavior, degraded behavior, provenance, and ambiguity handling are explicit. Stop when the generator would need hidden source-specific inference.

### Gate C: Baseline Integrity

Pass only when current behavior is characterized, runtime fingerprints are pinned, acceptance thresholds are frozen, and holdout contamination state is recorded. Stop when improvement cannot be compared against a reproducible baseline.

### Gate D: Local Capability Value

Pass only when the capability fixture and composition cases demonstrate the intended semantics and the target visual mismatch improves by the predeclared amount. Stop after the proposal's bounded iteration budget if no measurable fidelity improvement appears.

### Gate E: System Safety And Generalization

Pass only when builds and browser renders succeed, hard guards remain satisfied, known experiments do not exceed declared regression budgets, and an uncontaminated design confirms behavior outside the derivation examples. Stop when gains exist only on known benchmarks or require special-case branches.

### Gate F: Complexity And Promotion

Pass only when the new seam makes ownership clearer, duplicated or conflicting heuristic growth is avoided, and the maintenance cost is proportionate to demonstrated reuse. Temporary dual-path complexity must have a declared budget and retirement condition. Remove or keep the slice experimental when complexity increases without measurable quality or generalization gains. Do not build registry or lifecycle automation until repeated promoted slices justify it.

The following conditions immediately invalidate a slice:

- It keys behavior to an experiment, file key, node id, page name, or benchmark identity.
- It improves mismatch through screenshot substitution or another hard-guard violation.
- It moves unresolved design interpretation into a framework adapter or generator heuristic.
- It passes only after acceptance thresholds are relaxed post hoc.
- It exposes a holdout, tunes against it, and still reports it as unseen evidence.
- It requires a broad generator rewrite before producing independently measurable value.

## Recommended Strategic Direction

The main construction path should therefore be:

```text
visual-fidelity evidence
  -> attributed capability gap
  -> scored vertical-slice selection
  -> minimal capability and Design IR contract
  -> incremental deterministic compilation seam
  -> benchmark pyramid and hard guards
  -> promote, revise, or kill
  -> extract shared architecture only after repetition
```

The project should not begin by changing the highest-mismatch Hero or Pricing region, nor should it begin by implementing a complete capability platform. The next requirement should define one evidence-selected vertical slice containing:

1. Candidate scoring and selection evidence.
2. The slice's minimal capability meta-contract.
3. Required Design IR facts, inferred intent, ambiguity, and provenance.
4. A narrow generator migration seam and explicit legacy fallback.
5. Capability, composition, regression, and uncontaminated holdout evidence.
6. Predeclared visual targets, hard guards, complexity budget, and kill criteria.

A suitable validation slice considered during first-slice planning was:

```text
Layout Stack Capability
  -> explicit IR contract
  -> deterministic generator implementation
  -> capability fixture
  -> composition fixture
  -> Experiment 01/02 no-regression check
  -> holdout verification
```

The first implemented capability became `Font Metrics and Fallback`, and it was archived as `implementation-complete-not-promoted`. `Layout Stack` remains a future candidate, not an approved default; after Font Metrics, it must still compete against other candidates using the selection scorecard and residual mismatch attribution evidence.

## Final Review Decision

The initial three-part proposal is partially valid but insufficiently systematic. Its techniques should be retained as supporting mechanisms, not adopted as the primary generator roadmap.

The recommended architecture is to make proven generation capabilities explicit, make Design IR semantics and uncertainty authoritative, make generator source output deterministic, and validate visual stability through a governed benchmark pyramid.

The second-order review finds no remaining architectural blocker after the corrections in this document. Approval is conditional: this is approved as input to the next requirement and change proposal, not as permission to build a complete capability platform or rewrite `project-generator`.

Experiment 01 and Experiment 02 should remain regression benchmarks rather than business projects or sources of page-specific generator rules. Experiment 03 should test whether the capability system generalizes to Design System and multi-page requirements, not become another manually optimized page.

The evidence foundation provides a sufficiently reliable measurement base for visual safety, but not automatically for capability promotion. After Font Metrics, future primary investment should first resolve residual mismatch attribution and baseline-sync readiness, then move into one capability slice that can prove a measurable, generalizable improvement in generated output quality. If that slice cannot pass the decision gates, the capability-system hypothesis must be revised rather than expanded.

## Work Mode Governance Addendum

The adversarial review also supports a workflow-level separation between four generator capability work modes: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, and `discovery-probe`.

This separation is necessary because the same artifact can be valid evidence for one decision and invalid evidence for another. A passing visual threshold can support bounded implementation safety, but it does not prove promotion or stable mismatch reduction. Probe output can support candidate ranking, but it cannot replace accepted baselines. Baseline-sync can update accepted references under explicit authority, but it does not prove the generator improved.

The governing contract is `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`. Future adversarial reviews should test whether a change is trying to mix modes, transfer evidence across modes, or make a claim that belongs to a different mode.
