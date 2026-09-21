# Proposal: define-semantic-code-generation-acceptance-gate

## Problem

The project has proven that visual diff can be made to pass even when much of the generated page is backed by rasterized `visual-region fallback`. Experiment 03 is the clearest evidence: the configured visual matrix passed, but the archived post-pass assessment records 103 fallback-backed sections out of 110 measured sections. This is useful degraded evidence, but it is not the same as generating maintainable DOM/CSS/component code from Design IR.

If the core acceptance model remains “visual diff passed,” the project can drift into screenshot assembly and incorrectly treat fallback-heavy output as high-quality design-to-production generation. The system needs a first-class semantic code generation acceptance gate that combines visual similarity with true semantic DOM/CSS/component coverage and an explicit raster fallback budget.

## Change Classification

- Risk level: medium
- Change type: contract | verification | workflow
- Minimum loop applicability: Characterize the Experiment 03 fallback-heavy visual pass; Select acceptance-gate definition as the smallest safe slice before further generation work; Contract semantic coverage, text DOM coverage, component coverage, asset-vs-raster distinction, and fallback-budget evidence; Compile is documentation/spec/workflow only because no business code changes are authorized; Prove with OpenSpec validation, Agent Fabric checks, and handoff evidence.

## Affected Foundations

- Layered problem space plus `unclassified`: requires semantic/raster attribution instead of collapsing visual correctness into success.
- Authoritative Design IR contract: makes explicit Design IR facts the source of semantic success; hidden raster fallback cannot count as semantic coverage.
- Deterministic generator compilation seam: future generator capabilities must compile real semantic facts through seams and preserve fallback as degraded behavior, not the primary success path.
- Visual evidence and regression acceptance: Visual Diff Hard Gate remains necessary but becomes insufficient for code-generation acceptance without semantic coverage and fallback-budget evidence.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: define a cross-change acceptance gate so future capability decisions distinguish visual pass, semantic code generation, raster fallback, promotion, and baseline replacement.
- Decision status: selected
- Candidate capability: semantic code generation acceptance gate, not an output generator capability.
- Problem-space category: content and semantics; component recognition; asset/vector rendering; layout composition; source artifact completeness; `unclassified` where fallback masks semantics.
- Open `unclassified` findings: fallback-backed sections whose internal DOM/CSS/component semantics are not proven remain `unclassified` for semantic success and promotion.
- Evidence consumed: Experiment 03 post-pass fallback reliance assessment, final visual evidence, existing visual refinement contract, generator capability selection rules, and architecture roadmap.
- Allowed implementation claim: no business implementation claim; this change may claim only that acceptance gates and future evidence requirements are defined.
- Forbidden implementation claim: stable mismatch reduction, generator promotion, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or semantic success for fallback-heavy output.
- Promotion evidence required: later capability-specific promotion-readiness must pass Visual Diff Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift classification, and holdout/cross-experiment evidence.

## Generator Capability Work Mode

- Mode: not-applicable
- Why this mode: this is a workflow/contract governance change that defines acceptance gates for future generator capability work; it does not evaluate one specific capability, update baselines, run probes, or implement output behavior.
- Why other modes are excluded: `implementation-iteration` would edit generator/source-understanding behavior; `promotion-readiness` would evaluate a specific implemented capability; `baseline-sync` would update accepted artifacts; `discovery-probe` would run isolated candidates.
- Allowed actions: update OpenSpec delta specs, architecture roadmap, GSD evidence/task requirements, and workflow selection rules.
- Forbidden actions: edit `packages/**`; regenerate pages; create provider artifacts; update accepted baselines; change visual thresholds; promote capabilities; claim mismatch improvement or semantic success.
- Required evidence gates: OpenSpec validation, Agent Fabric doctor/generate check, source-of-truth drift check, and protected-scope check proving no output artifacts or business code changed.
- Allowed claims: semantic code generation acceptance gate is specified; future work must measure semantic coverage and raster fallback budget; fallback-heavy visual pass remains degraded evidence.
- Forbidden claims: any generator capability is implemented/promoted; Experiment 03 is semantically accepted; stable mismatch reduction or global generator improvement is proven.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable for this change; future output-affecting changes must still satisfy it in addition to semantic gates.
- Stop/split conditions: stop if the gate would require business-code implementation, baseline updates, provider refresh, generated-output changes, or unresolved ownership between OpenSpec/GSD/Agent Fabric.

## Goals

- Define Semantic Coverage Gate, Raster Fallback Budget, and Asset-vs-Raster Distinction as first-class acceptance concepts.
- Preserve Visual Diff Hard Gate as necessary but insufficient for true code-generation acceptance.
- Require future evidence to distinguish real DOM/CSS/component generation from raster fallback/degraded scaffolding.
- Prevent Experiment 03 fallback-heavy evidence from being used as semantic success, promotion, or final acceptance proof.
- Update future change selection rules so the next implementation focuses on reducing raster fallback dependency through explicit Design IR semantics.

## Non-Goals

- Do not edit `packages/**` or generated application code.
- Do not regenerate Experiment 03 or rerun provider/Figma workflows.
- Do not update accepted baselines, screenshots, diffs, thresholds, or manifests.
- Do not implement semantic extraction, component recognition, or generator compilation in this change.
- Do not claim stable mismatch reduction, promotion, accepted baseline replacement, global generator improvement, or final Experiment 03 acceptance.

## Proposed Change

Introduce a `semantic-code-generation-acceptance` capability spec and update existing visual refinement and generator capability selection specs. The gate model requires future output-affecting code-generation work to report:

- Visual similarity through existing visual diff evidence.
- Section semantic coverage: how many sections are generated as real DOM/CSS/component structures.
- Text DOM coverage: how much visible text is represented as selectable/editable DOM text.
- Component recognition coverage: which UI regions map to known component roles or reusable component structures.
- Asset-vs-raster distinction: which images are legitimate design assets versus rasterized section/page fallbacks.
- Visual-region fallback ratio and budget: fallback use is degraded evidence and cannot count toward semantic success.

## Capabilities

### New Capabilities

- `semantic-code-generation-acceptance`: defines the semantic code generation acceptance model, metrics, fallback budget, claim boundaries, and evidence requirements.

### Modified Capabilities

- `visual-refinement-loop-contract`: visual evidence must distinguish visual pass from semantic code-generation acceptance and record fallback budget fields when available.
- `generator-capability-selection`: future capability selection must consider semantic coverage and raster fallback reduction instead of ranking candidates by visual diff alone.

## Minimum Slice Rationale

- Why this is the smallest safe change: it changes acceptance contracts and workflow direction before touching generation code, preventing more work from optimizing the wrong success metric.
- Why broader work is deferred: implementing semantic extraction, component classification, or generator compilation requires separate output-affecting changes with their own evidence gates.
- What would make this change stop, split, or be re-scoped: if acceptance metrics require package implementation now, if workflow ownership is ambiguous, or if current evidence cannot support a generic contract without overfitting Experiment 03.

## Affected Projects

- Project: workflow planning / OpenSpec / architecture docs
- Reason: the change defines acceptance and evidence contracts for future generator work.
- Boundary impact: may update OpenSpec change artifacts, main architecture roadmap guidance, and GSD phase evidence requirements; must not edit business package scopes.

## Success Criteria

- OpenSpec delta specs define semantic coverage, text DOM coverage, component coverage, asset-vs-raster distinction, fallback budget, allowed claims, and forbidden claims.
- Architecture roadmap points the next implementation toward semantic section/component classification under the new gate.
- GSD tasks require future proof that visual pass, semantic coverage, fallback budget, and promotion/baseline claims remain separated.
- Validation and drift checks pass.
- No `packages/**`, generated output, provider artifacts, accepted baselines, screenshots, diffs, or thresholds are changed.

## Issue Analysis Governance

- Required: yes
- Reason: this change addresses a non-trivial acceptance/evidence gap where visual pass could be mistaken for semantic code-generation success.
- Problem Type: Acceptance Gap; Evidence Gap; Architecture Drift; Workflow Gap
- Affected Gate: Visual Diff Hard Gate interpretation; Semantic Coverage Gate; Capability Effect Gate; Promotion Gate; Workflow Routing Gate
- Allowed Claims: semantic code generation acceptance gate is defined; fallback-heavy evidence is degraded; future work must measure semantic coverage and fallback budget.
- Forbidden Claims: generator implementation, promotion, baseline replacement, stable mismatch reduction, global generator improvement, final broad Experiment 03 acceptance.

## Visual Diff Hard Gate

- Required: no
- Reason: this change is non-output-affecting and does not alter generated pages; it defines additional gates that future output-affecting changes must satisfy alongside visual diff.
- Required evidence when `yes`: N/A for this change.
- Blocking rule: future output-affecting changes cannot use semantic metrics to skip visual diff, and cannot use visual diff to skip semantic coverage or fallback-budget evidence.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/project-generator-system-roadmap.md` and possibly `docs/architecture/project-generator.md` if the core acceptance model needs durable architecture language.
- OpenSpec specs expected to change: new `semantic-code-generation-acceptance`, modified `visual-refinement-loop-contract`, modified `generator-capability-selection`.
- Agent required reads expected to change: likely no, unless architecture docs become newly required for an agent role.
- Evidence or baseline expected to change: new GSD phase evidence only; no accepted baselines or generated output.

## Open Questions

- None blocking. Initial metric thresholds may be defined as policy fields with explicit `TBD by later implementation` where exact numeric budgets need empirical calibration, but fallback-heavy output must not count as semantic success.
