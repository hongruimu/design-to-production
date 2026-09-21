# Design: assess-experiment-03-post-pass-fallback-reliance-and-next-capability

## Overview

This change delivers an evidence-only post-pass assessment for Experiment 03. It consumes archived Synkra source, Design IR, content coverage, visual-region fallback, and final visual-diff evidence; computes fallback reliance and semantic coverage; then records one next safe outcome. The approach fits the proposal because the risk is not missing code, but over-claiming a fallback-assisted visual pass as semantic generation quality or generator promotion.

The durable output should live in the GSD phase artifact set, with OpenSpec carrying the requirement contract and claim boundaries. Package code, generated pages, provider artifacts, accepted baselines, thresholds, and screenshots are out of scope.

## Five-Step Loop

Use `N/A + reason` for steps that do not apply. Do not leave a step blank.

### 1. Characterize

- Current behavior, evidence, or baseline: Experiment 03 final visual evidence has `visual-evidence-passed` for 14/14 configured targets, while content coverage records 103 visual-region fallback sections across 110 measured sections.
- Problem boundary: determine what this evidence proves and does not prove, especially whether the visual pass is mostly source-backed fallback rather than semantic generation.
- Known unknowns or `unclassified` items: sections whose visual correctness cannot be explained by semantic Design IR, nested content, explicit fallback, or known transparent-baseline semantics remain `unclassified` until classified.

### 2. Select

- Selected smallest safe slice: produce a post-pass fallback reliance and next-capability assessment from archived evidence only.
- Alternatives rejected: immediately implementing component recognition, reducing fallback reliance, updating baselines, or promoting capabilities is rejected because the project first needs a measured dependency profile and claim boundary decision.
- Selection evidence: archived Experiment 03 visual evidence, content coverage summary, nested-content extraction evidence, post-nested residual attribution, and visual-region fallback implementation evidence.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: OpenSpec delta spec adds a post-pass assessment requirement; GSD should create `POST_PASS_FALLBACK_RELIANCE.md` or equivalent phase evidence during Advance.
- Compatibility and migration expectations: no runtime compatibility impact; existing Experiment 03 artifacts remain valid consumed evidence.
- Unsupported, degraded, or legacy behavior: if evidence is missing or ambiguous, the decision must stop at `more-evidence-required` or retain `unclassified` findings rather than selecting a preferred implementation.

### 4. Compile

- Implementation seam or documentation landing point: N/A for package implementation; the landing point is GSD evidence plus possible roadmap/doc updates.
- Fallback or rollback path: if assessment cannot prove a next slice, record `more-evidence-required` or `defer-experiment-03`; rollback is reverting planning artifacts only.
- Module boundaries and ownership: OpenSpec owns requirement contract; GSD owns execution evidence; Agent Fabric owns handoff/drift validation; no package owner is selected for implementation.

### 5. Prove

- Verification commands or skipped-check rationale: run `openspec validate assess-experiment-03-post-pass-fallback-reliance-and-next-capability --strict`, `openspec status --change assess-experiment-03-post-pass-fallback-reliance-and-next-capability`, `agent-fabric handoff ready/complete` during Advance when evidence exists, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check`.
- Evidence to capture: archived input evidence paths, fallback reliance ratio, semantic coverage counts, residual bucket classification, selected next outcome, allowed/forbidden claims, roadmap reconciliation, and architecture drift result.
- Visual diff hard gate: not-applicable for this change because generated output does not change; archived Experiment 03 visual evidence remains consumed evidence and must be cited.
- Regression, holdout, or hard-guard expectations: hard guard is claim separation; the assessment cannot be used as promotion, stable mismatch reduction, accepted baseline replacement, or global generator improvement evidence.

## Generator Capability Work Mode

For generator capability work, explain how the selected work mode shapes the design. For unrelated work, record `not-applicable + reason`.

- Mode: promotion-readiness
- Why this mode: it evaluates archived evidence and decides the next outcome without changing output or baselines.
- Why other modes are excluded: implementation-iteration would edit behavior; baseline-sync would mutate accepted artifacts; discovery-probe would run isolated candidate experiments. None are authorized here.
- Mode-specific design constraints: no `packages/**` edits, no generated-output changes, no baseline updates, no threshold changes, and no provider refresh.
- Evidence gates this design must satisfy: archived final evidence exists, fallback reliance is quantified, semantic coverage is summarized, residual concerns are classified, and a next outcome plus forbidden claims are recorded.
- Claims this design intentionally does not make: stable mismatch reduction, capability promotion, accepted baseline replacement, global generator improvement, or final broad Experiment 03 acceptance.
- Stop/split conditions: split if the chosen next work requires code; stop if evidence is missing, inconsistent, or high-impact `unclassified` findings cannot be routed.

## Issue Analysis Governance

Use for non-trivial issues affecting claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency. For trivial issues, record `N/A + reason`.

- Trigger conditions: visual evidence passed but the degree of fallback reliance could mislead capability claims and roadmap closure.
- Problem types: evidence sufficiency, claim-boundary risk, roadmap status drift, capability selection uncertainty.
- Affected gates: Visual Diff Hard Gate interpretation, generator capability work mode governance, Experiment 03 acceptance boundaries, next capability selection.
- Ownership routing: OpenSpec records behavior contract; GSD records assessment evidence; Agent Fabric validates handoff and runtime drift; architecture docs may be updated only if next roadmap direction changes.
- Allowed claims: fallback reliance measured, semantic coverage summarized, bounded post-pass assessment completed, next safe outcome selected.
- Forbidden claims: stable mismatch reduction, generator promotion, accepted baseline replacement, global generator improvement, final broad Experiment 03 acceptance.

## Contracts

- API or CLI contract: no new package CLI; Advance should execute the GSD phase and produce assessment evidence. Existing OpenSpec/Agent Fabric commands are used for validation and handoff.
- Data contract: assessment must include final visual status, run id, 14/14 pass matrix summary, fallback section counts and ratio, semantic/nested content counts, per-target fallback counts, evidence paths, selected outcome, rejected alternatives, allowed claims, and forbidden claims.
- Runtime instruction contract: no runtime instruction changes expected unless Agent Fabric drift checks reveal missing required reads; do not modify `AGENTS.md` directly.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/agent-workflow-generator-capability-work-mode-governance.md`.
- Architecture docs requiring updates: possibly `docs/architecture/project-generator-system-roadmap.md` if assessment changes the next candidate or Experiment 03 closure language.
- OpenSpec specs requiring updates: `experiment-03-synkra-design-system-multipage` delta spec.
- Agent registry or required reads requiring updates: none expected.
- Evidence, baseline, or artifact policy requiring updates: no accepted baseline update; new phase-scoped assessment evidence only.
- Effect drift status: non-output-affecting; no fresh visual diff is required, but archived final visual evidence must be cited and not overstated.
- Accepted drift, if any, with reason and follow-up: Experiment 03 top-level roadmap may currently lag archived sub-change evidence; reconcile it as visual-evidence scope completion while preserving forbidden claims.

## Alternatives Considered

- Option: implement the next generator/source-understanding capability immediately.
- Trade-off: faster coding but risks optimizing the wrong layer because current pass is fallback-assisted.

- Option: mark Experiment 03 fully complete because visual diff passed.
- Trade-off: simple closure but over-claims semantic generation quality and would conflict with forbidden claims in the final report.

- Option: ignore fallback reliance and continue the previous roadmap candidate.
- Trade-off: preserves momentum but loses the primary lesson from Experiment 03 evidence.

## Risks

- Risk: assessment becomes another broad planning loop without selecting a next action.
- Mitigation: require exactly one outcome and rejected alternatives.

- Risk: fallback reliance is framed as failure despite solving visual evidence for the configured matrix.
- Mitigation: explicitly separate valid visual pass from semantic generation capability and promotion claims.

- Risk: roadmap status is either left stale or overstated.
- Mitigation: mark only the scoped Experiment 03 visual-evidence milestone, not broad final acceptance.

## Rollout

- Migration: no runtime migration.
- Compatibility: existing archived Experiment 03 artifacts remain unchanged and are consumed read-only.
- Fallback: if assessment cannot select a capability, record `more-evidence-required` or `defer-experiment-03` with a concrete follow-up path.
