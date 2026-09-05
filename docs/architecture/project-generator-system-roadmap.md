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

The first selected capability slice, `Font Metrics and Fallback`, has been implemented as a bounded seam and archived as `implementation-complete-not-promoted`. Covered Experiment 01/02 evidence proves visual safety, with Experiment 01 slightly improved and Experiment 02 neutral, but generated-source baseline synchronization and stable capability promotion remain deferred.

The next system-level improvement must therefore reconcile residual mismatch attribution, generated-source drift normalization, and baseline-sync readiness before another output-affecting generator capability is implemented. `Layout Stack`, `Responsive Constraints`, `Asset and Vector Handling`, `Token and Theme Emission`, and Typography stabilization remain candidates, not defaults.

When those gates block direct implementation but more evidence is needed to rank candidates, the project uses governed discovery probes. A discovery probe may generate isolated candidate output and visual/source evidence, but it cannot replace accepted baselines, promote a capability, or claim stable mismatch reduction.

## Four Foundations

1. **Thirteen-layer problem space plus `unclassified`**: every mismatch must be attributed to a stable category or left visible as `unclassified` until it can be explained.
2. **Authoritative Design IR contract**: the generator compiles explicit facts, intent, provenance, confidence, and ambiguity from Design IR; it does not infer hidden intent from experiment identity.
3. **Deterministic generator compile seam**: capabilities are selected and executed through narrow seams with explicit fallback behavior.
4. **Visual evidence and regression acceptance**: output-affecting capability changes require fresh browser evidence, visual diff checks, and holdout/regression reporting before handoff completion, ready-to-archive, promotion, or mismatch-improvement claims.

## Capability Lifecycle

Every generator capability change should follow the same loop:

1. **Characterize**: identify the mismatch class, impacted problem-space layer, current evidence, and whether any findings remain `unclassified`.
2. **Select**: justify why this capability is the next smallest cross-experiment slice instead of a page-specific fix.
3. **Contract**: update or confirm Design IR, generator input/output, fallback, and verification contracts before implementation.
4. **Compile**: implement deterministic generator behavior behind the capability seam and preserve legacy fallback when required.
5. **Prove**: run browser verification, visual diff, regression checks, and architecture drift checks before handoff completion, ready-to-archive, or promotion.

### Visual Diff Hard Gate

For any capability implementation that can affect generated page output, visual diff evidence is non-substitutable. The phase cannot be completed by unit tests, OpenSpec validation, Agent Fabric doctor, generated-runtime checks, or follow-up notes alone.

The minimum evidence set is generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and result. If any required item is missing, the next safe state is `effect-evidence-required`.

Generated-source candidate evaluation separates strict replay, implementation, and baseline-sync decisions. `baselineComparisonStatus` records strict generated-source hash equality for replay, `strictGeneratedSourceStatus` records strict hash status, `candidateGeneratedSourceStatus` records whether generated-source drift is acceptable for candidate implementation, `candidateGateStatus` records whether the whole implementation candidate may complete after required gates pass, and `baselineSyncStatus` records whether accepted baseline replacement is current, deferred, or blocked. Classified non-blocking drift can support bounded implementation completion only; it cannot prove promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement.

## Near-Term Work Queue

1. **Font Metrics and Fallback**: implemented as a bounded seam; keep promotion and accepted generated-source baseline replacement deferred until separate evidence supports them.
2. **Residual Mismatch Attribution and Baseline-Sync Readiness**: completed as an assessment pattern; current readiness is `split-investigation`, because residual visual evidence is only partially attributable and generated-source drift is mixed.
3. **Generated-Source Drift Normalization Investigation**: completed as a classification pattern; current result remains `split-investigation`, because Experiment 01 contains semantic unrelated source drift and both experiments contain dependency lock drift.
4. **Generated-Source Comparator and Dependency Determinism**: define or implement normalization for non-rendering metadata/path fields, dependency lock determinism policy, and owner routing for Experiment 01 semantic generated-source drift before accepted generated-source baseline replacement.
5. **Governed Capability Discovery Probes**: when direct output capability selection remains blocked, run isolated probe batches with mandatory visual diff and source drift evidence to rank Typography, Layout Stack, Responsive Constraints, or other candidates without accepting baselines or promoting behavior.
6. **Layout Stack**: evaluate only after residual evidence or discovery probes show recurring layout primitive or component-structure mismatch that is not better explained by typography, assets, tokens, source ingest, verification scaling, or unresolved generated-source drift.
7. **Responsive Constraints**: formalize breakpoint and container behavior when evidence shows mismatch cannot be attributed to typography or component structure.
8. **Asset and Vector Handling**: improve image/vector compilation after evidence separates asset fidelity issues from layout or typography issues.
9. **Token and Theme Emission**: promote repeated style facts into tokens only when cross-page reuse is visible in Design IR.

This queue is intentionally provisional. New evidence may reorder it, but every reorder must explain the problem-space layer, evidence, and rejected alternatives.

## Promotion Criteria

A capability can be promoted from candidate to stable generator behavior only when:

- The mismatch category is classified or intentionally recorded as `unclassified` with a follow-up path.
- The Design IR contract explicitly carries the facts the generator needs.
- The implementation is deterministic and does not depend on experiment names, file keys, node IDs, or fixture-specific selectors.
- Verification includes at least one regression case and one holdout or cross-experiment rationale.
- Output-affecting implementation has passed the Visual Diff Hard Gate; skipped or deferred visual diff evidence blocks completion and promotion.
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

## Next OpenSpec Candidate

After the governed discovery-probe workflow is in place, the next change should not immediately implement or promote a new output-affecting generator capability. It should run the first bounded discovery-probe batch so candidate ranking can be based on isolated visual/source evidence without bypassing generated-source drift, baseline replacement, promotion, or Visual Diff Hard Gate requirements.

If the first probe batch cannot produce complete visual/source evidence without hand-edited generated output or implicit dependency setup, add a deterministic manifest-backed governed probe runner first, then return to the probe batch. The runner is an evidence seam only: it may prove `noop-control` mechanics and dependency readiness, but it must not select, implement, promote, or claim stable mismatch reduction for Typography, Layout Stack, Responsive Constraints, or any other output capability.

Minimum change scope:

- Define two or three candidate hypotheses, likely Typography stabilization, Layout Stack, and Responsive Constraints unless newer evidence changes the candidate set.
- Run each probe inside isolated candidate or phase-scoped artifact paths.
- Require visual diff evidence and source drift classification for every output-affecting probe.
- Keep probe artifacts separate from accepted evidence, baseline manifests, accepted screenshots, accepted generated source, and promoted specs.
- Require probe exit decisions: `select-for-implementation`, `reject-candidates`, `split-upstream-downstream`, or `more-design-evidence-required`.
- Preserve Visual Diff Hard Gate, generated-source drift, baseline replacement, promotion, and implementation requirements for any subsequent output-affecting generator work.
