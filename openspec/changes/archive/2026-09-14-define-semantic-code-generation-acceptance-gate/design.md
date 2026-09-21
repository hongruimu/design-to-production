# Design: define-semantic-code-generation-acceptance-gate

## Overview

This change defines a contract-level acceptance model for real design-to-production code generation. The design keeps Visual Diff Hard Gate as a necessary safety gate, but adds Semantic Coverage Gate and Raster Fallback Budget so future work cannot pass by assembling screenshot-like regions while claiming semantic code-generation success.

The change is intentionally non-output-affecting. It updates OpenSpec delta specs, architecture guidance, and GSD evidence requirements. Implementation of measurement scripts, semantic extraction, component recognition, or generator compilation is deferred to later changes.

## Five-Step Loop

Use `N/A + reason` for steps that do not apply. Do not leave a step blank.

### 1. Characterize

- Current behavior, evidence, or baseline: Experiment 03 archived evidence passed visual diff for configured targets, but 103/110 measured sections used `visual-region fallback`, so visual pass does not prove semantic DOM/CSS/component code generation.
- Problem boundary: acceptance and workflow evidence can currently over-emphasize visual similarity while under-measuring semantic coverage and raster fallback reliance.
- Known unknowns or `unclassified` items: exact numeric fallback budgets are not calibrated yet; any fallback-backed region with unknown internal semantics remains `unclassified` for semantic acceptance.

### 2. Select

- Selected smallest safe slice: define the semantic code generation acceptance gate before implementing new source-understanding or generator behavior.
- Alternatives rejected: immediately implementing semantic section classification without a gate; promoting visual-region fallback; treating visual diff as enough; broad generator rewrite.
- Selection evidence: Experiment 03 post-pass fallback reliance report, current visual refinement contract, generator capability selection rules, and architecture roadmap.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add a new OpenSpec capability `semantic-code-generation-acceptance`; modify visual refinement and generator capability selection specs; update architecture roadmap and possibly core generator architecture docs during Advance.
- Compatibility and migration expectations: existing visual evidence remains valid as Visual Diff Gate evidence, but future semantic code-generation claims require additional semantic/raster fields.
- Unsupported, degraded, or legacy behavior: raster fallback remains allowed only as degraded/scaffold/reference evidence and cannot count as semantic success without real DOM/CSS/component representation.

### 4. Compile

- Implementation seam or documentation landing point: OpenSpec specs, architecture docs, and GSD phase evidence; no package implementation seam in this change.
- Fallback or rollback path: if the gate is too broad, narrow to metrics and claim boundaries while keeping package code untouched.
- Module boundaries and ownership: OpenSpec owns accepted behavior; GSD owns execution evidence; Agent Fabric owns structural drift checks; future code implementation must use source-understanding before project-generator when missing semantic facts are upstream.

### 5. Prove

- Verification commands or skipped-check rationale: run OpenSpec validation, Agent Fabric doctor, runtime generation check, handoff checks, and protected-scope diff checks.
- Evidence to capture: issue analysis, gate definitions, metric fields, allowed/forbidden claims, architecture drift result, roadmap next-candidate update, and proof that no output artifacts changed.
- Visual diff hard gate: not-applicable for this change because generated output does not change; future output-affecting changes must satisfy Visual Diff Gate plus Semantic Coverage Gate plus Raster Fallback Budget.
- Regression, holdout, or hard-guard expectations: future promotion/readiness changes must not use fallback-heavy evidence as semantic success or promotion evidence.

## Generator Capability Work Mode

For generator capability work, explain how the selected work mode shapes the design. For unrelated work, record `not-applicable + reason`.

- Mode: not-applicable
- Why this mode: this is a governance/contract change defining future acceptance gates, not a specific capability implementation/evaluation/baseline-sync/probe.
- Why other modes are excluded: no generator behavior is implemented, no readiness decision for a specific capability is made, no baseline is updated, and no discovery probe is run.
- Mode-specific design constraints: preserve claim boundaries and block output-affecting work inside this change.
- Evidence gates this design must satisfy: OpenSpec artifacts complete, specs valid, architecture roadmap updated, Agent Fabric checks pass, protected-scope checks show no package/output/baseline changes.
- Claims this design intentionally does not make: semantic extraction implemented, generator improved, mismatch reduced, promotion ready, baseline accepted, Experiment 03 semantically accepted.
- Stop/split conditions: split if metric calculation needs package code or generated workflow changes; stop if ownership between OpenSpec/GSD/Fabric becomes ambiguous.

## Issue Analysis Governance

Use for non-trivial issues affecting claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency. For trivial issues, record `N/A + reason`.

- Trigger conditions: user identified that fallback-heavy visual pass is a different strategy from generating real code.
- Problem types: Acceptance Gap, Evidence Gap, Architecture Drift, Workflow Gap.
- Affected gates: Visual Diff Hard Gate interpretation, Semantic Coverage Gate, Raster Fallback Budget, Capability Effect Gate, Promotion Gate, Workflow Routing Gate.
- Ownership routing: OpenSpec gets requirement contracts; architecture docs get durable direction; GSD gets execution evidence; Agent Fabric remains structural validation only.
- Allowed claims: acceptance gate defined, fallback-heavy evidence downgraded to degraded visual pass, future semantic claims require additional metrics.
- Forbidden claims: package implementation, generated-output change, baseline replacement, promotion, stable mismatch reduction, global generator improvement, final broad Experiment 03 acceptance.

## Contracts

- API or CLI contract: no new runtime CLI in this change; future workflows may add report generators under separate implementation changes.
- Data contract: future semantic-code-generation evidence must include section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, fallback budget, unresolved `unclassified`, source/generated artifact paths, threshold/budget, timestamp, result, allowed claims, and forbidden claims.
- Runtime instruction contract: existing workflow triggers remain valid; Advance/Archive must treat this as non-output-affecting governance work. Future output-affecting changes must not claim semantic acceptance from visual diff alone.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`, `docs/architecture/verification-loop.md`.
- Architecture docs requiring updates: `docs/architecture/project-generator-system-roadmap.md`; likely `docs/architecture/project-generator.md` to name the core gate.
- OpenSpec specs requiring updates: `semantic-code-generation-acceptance`, `visual-refinement-loop-contract`, and `generator-capability-selection`.
- Agent registry or required reads requiring updates: not expected unless architecture required reads drift is detected.
- Evidence, baseline, or artifact policy requiring updates: no accepted evidence or baseline changes; GSD evidence must record non-output status and protected-scope checks.
- Effect drift status: non-output-affecting; no visual diff rerun required.
- Accepted drift, if any, with reason and follow-up: numeric budgets may initially be `budget-not-established`; a later implementation/policy change should calibrate budgets from evidence.

## Alternatives Considered

- Option: keep Visual Diff Hard Gate as the only hard gate.
- Trade-off: allows screenshot-like success to be mistaken for code-generation quality.

- Option: ban all raster fallback immediately.
- Trade-off: too strict for degraded scaffolding, asset references, debugging, and progressive migration.

- Option: implement semantic classifier immediately.
- Trade-off: risks building against an unclear acceptance model and repeating the same claim-boundary problem.

- Option: set exact budgets now.
- Trade-off: insufficient evidence for durable universal numeric thresholds; better to require budget fields now and calibrate exact values later while still blocking fallback-heavy semantic claims.

## Risks

- Risk: the new gate slows implementation momentum.
- Mitigation: keep this change contract-only and select a concrete next implementation candidate after it.

- Risk: budget-not-established is used as a loophole.
- Mitigation: fallback-heavy or unbudgeted output cannot claim semantic acceptance or promotion.

- Risk: metrics become subjective.
- Mitigation: require numerator/denominator, artifact paths, method, threshold/budget, and `unclassified` records for every metric.

## Rollout

- Migration: existing evidence remains valid as visual evidence but not semantic acceptance unless it includes the new metric fields.
- Compatibility: no runtime compatibility impact.
- Fallback: visual-region fallback remains available as degraded evidence, scaffold, or reference but not as semantic success.
