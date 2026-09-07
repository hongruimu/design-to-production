# Proposal: sync-font-metrics-baseline-with-explicit-drift-decision

## Problem

Font Metrics has reached the point where deterministic replay candidates and a fail-closed generated-source drift decision seam exist, but accepted baselines have not yet been synchronized through the official baseline update path. The archived `sync-font-metrics-baseline-from-replay-candidates` change selected `split-investigation` because generated-source drift was still blocking. The archived `add-font-metrics-baseline-sync-drift-decision-path` change resolved that specific workflow gap by adding an explicit scoped decision path, but it intentionally did not replace accepted baselines.

Without this baseline-sync change, Font Metrics remains implemented but not baseline-synchronized. If accepted artifacts are updated manually, or if a drift decision is treated as promotion evidence, the project would collapse separate gates and could hide unrelated semantic output drift.

## Change Classification

- Risk level: medium
- Change type: baseline-sync + verification + evidence governance
- Minimum loop applicability: Characterize archived replay candidates and explicit drift-decision seam; Select `accept`, `reject`, or `split-investigation` for each scoped candidate; Contract exact accepted artifact scope and forbidden claims; Compile only by running official baseline-sync/update paths and mutating accepted artifacts when all gates pass; Prove with Visual Diff Hard Gate evidence, dependency determinism, generated-source drift decision evidence, OpenSpec/Fabric checks, and architecture drift review.

## Affected Foundations

- Layered problem space plus `unclassified`: residual or generated-source drift must stay classified as Font Metrics expected drift, deterministic non-output drift, unrelated semantic drift, or `unclassified`; high-impact `unclassified` blocks baseline replacement.
- Authoritative Design IR contract: accepted baseline updates must reflect generated output from existing Design IR/replay candidates, not hand-authored design intent changes.
- Deterministic generator compilation seam: candidates must be produced by the explicit `font-metrics-baseline-candidate` replay seam and deterministic dependency policy.
- Visual evidence and regression acceptance: accepted visual/source baseline replacement is permitted only after fresh or cited complete Visual Diff Hard Gate and official update evidence pass.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `add-font-metrics-baseline-sync-drift-decision-path`, after `sync-font-metrics-baseline-from-replay-candidates` and `add-font-metrics-only-baseline-candidate-replay-seam`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback baseline-sync
- Problem-space category: Typography and text layout / Font Metrics and Fallback
- Open `unclassified` findings: must be collected during execution from generated-source comparator, visual diff, and baseline update reports; high-impact `unclassified` or unrelated semantic drift blocks accepted baseline replacement
- Evidence consumed: archived replay candidate evidence, deterministic dependency evidence, explicit baseline-sync drift decision path evidence, current accepted baselines, and official baseline update outputs
- Allowed implementation claim: scoped Font Metrics accepted baseline replacement was accepted or rejected through the official baseline-sync path
- Forbidden implementation claim: Font Metrics promotion, stable mismatch reduction, holdout readiness, global generator improvement, or accepted baseline replacement without passing gates
- Promotion evidence required: separate future `promotion-readiness` change with regression/holdout evidence; not part of this change

## Generator Capability Work Mode

- Mode: baseline-sync
- Why this mode: the work may update accepted baseline artifacts for Font Metrics replay candidates after explicit drift decisions and official gates pass.
- Why other modes are excluded: `implementation-iteration` is excluded because no `packages/**` business code should change; `promotion-readiness` is excluded because the question is baseline replacement, not capability promotion; `discovery-probe` is excluded because candidates and the decision seam already exist.
- Allowed actions: inspect archived candidate evidence, create or cite scoped drift decision artifacts, run official baseline update/evaluation commands, update accepted artifacts only for explicitly accepted scopes, update baseline manifests/history, record GSD evidence, and archive the decision.
- Forbidden actions: modify `packages/**`, change default generator behavior, refresh provider source without explicit user-run command output, manually copy accepted artifacts outside the official update path, promote Font Metrics, claim stable mismatch reduction, or claim global generator improvement.
- Required evidence gates: candidate provenance, deterministic dependency evidence, explicit generated-source drift decision, Visual Diff Hard Gate evidence, official baseline update eligibility, exact accepted artifact manifest diff, protected-scope review, OpenSpec validation, Agent Fabric doctor/generate check, and architecture drift review.
- Allowed claims: baseline-sync accepted/rejected/split for the scoped candidate and accepted artifact scope actually evaluated.
- Forbidden claims: Font Metrics promotion, stable mismatch reduction, holdout readiness, global generator improvement, or broad semantic-drift non-blocking behavior.
- Output-affecting: yes for accepted baseline artifacts if and only if gates pass; no `packages/project-generator/**` output logic changes are allowed.
- Visual Diff Hard Gate: required
- Stop/split conditions: missing provider/user-only evidence, invalid or missing drift decision, visual diff missing/failing, dependency nondeterminism, unrelated semantic drift, high-impact `unclassified`, baseline update command ineligible, or any need to change `packages/**`.

## Goals

- Execute a governed baseline-sync decision for Font Metrics deterministic replay candidates using the explicit drift decision seam.
- Permit accepted baseline replacement only when visual, dependency, generated-source, and official update gates pass.
- Record exact accepted artifact scope, manifest/history changes, commands, and claim boundaries.
- Keep promotion and stable mismatch-reduction decisions separate from baseline-sync.

## Non-Goals

- Do not implement new generator behavior.
- Do not edit `packages/**` business code.
- Do not refresh provider source artifacts unless the user explicitly runs token/network commands and results are inspected.
- Do not promote Font Metrics or any other capability.
- Do not claim stable mismatch reduction or global generator improvement.
- Do not weaken global `semantic-output-drift` behavior.

## Proposed Change

Create a baseline-sync change that uses the archived explicit drift decision path to evaluate Font Metrics replay candidates. The change will create or cite scoped decision artifacts, run the official baseline update/evaluation command path, and update accepted baselines only if every required gate passes. If any gate fails, the result must be `reject` or `split-investigation` with no accepted artifact mutation.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-font-metrics-fallback`: records accepted baseline replacement requirements when Font Metrics replay candidates are evaluated through explicit drift decisions.
- `generated-source-drift-normalization`: records that baseline-sync acceptance must consume applied scoped decision evidence and must not treat drift decisions as promotion or mismatch-improvement proof.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only attempts the next baseline-sync decision unblocked by the explicit drift decision seam; it does not implement generator capabilities or promotion policy.
- Why broader work is deferred: promotion readiness, holdout coverage, Experiment 03 generalization, and stable mismatch-reduction proof require separate evidence and modes.
- What would make this change stop, split, or be re-scoped: any blocked Visual Diff Hard Gate, invalid drift decision, unclassified/high-impact semantic drift, dependency nondeterminism, provider-token requirement, or need to modify `packages/**`.

## Affected Projects

- Project: `delivery-runner` / experiment evidence and accepted baseline artifacts
- Reason: official candidate evaluation/update reports decide whether accepted baselines can be replaced.
- Boundary impact: this change may update scoped accepted evidence/baseline artifacts only after gates pass; it must not edit `packages/**`.

## Success Criteria

- OpenSpec artifacts are complete and valid.
- GSD handoff is initialized and roadmap has a phase entry.
- Execution records baseline-sync work mode and claim boundaries.
- Official baseline update/evaluation gates either accept exact scoped artifacts or reject/split without mutation.
- Visual Diff Hard Gate evidence is present before any accepted visual/source artifacts are replaced.
- `openspec validate sync-font-metrics-baseline-with-explicit-drift-decision --strict`, `openspec validate --all --strict`, `agent-fabric doctor --target .`, and `agent-fabric generate --target . --runtime all --check` pass.

## Issue Analysis Governance

- Required: yes
- Reason: this change affects baseline replacement, generated-source drift gates, visual evidence sufficiency, promotion boundaries, and allowed/forbidden claims.
- Problem Type: Baseline Sync Gate + Generated-Source Drift + Evidence Sufficiency + Claim Boundary
- Affected Gate: Visual Diff Hard Gate, Generated Source Drift Gate, Dependency Determinism Gate, Baseline Sync Gate, Promotion Gate, Archive/Handoff Gate
- Allowed Claims: scoped Font Metrics baseline-sync decision outcome and accepted artifact replacement only if gates pass
- Forbidden Claims: Font Metrics promotion, stable mismatch reduction, holdout readiness, global generator improvement, or broad semantic drift weakening

## Visual Diff Hard Gate

- Required: yes
- Reason: accepted visual/source baseline artifacts may be replaced, and baseline-sync must prove the candidate was rendered and visually evaluated before any replacement.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, artifact paths, and passing result.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, stale, or follow-up visual diff evidence blocks accepted baseline replacement, handoff completion, and ready-to-archive.

## Drift Expectations

- Architecture docs expected to change: no additional architecture change expected unless execution discovers a durable policy gap.
- OpenSpec specs expected to change: yes, `project-generator-font-metrics-fallback` and `generated-source-drift-normalization` delta specs.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: accepted baseline artifacts may change only if official baseline-sync gates pass; otherwise GSD phase evidence only.

## Open Questions

- Which replay candidate run ids are still reproducible in the local artifact store must be confirmed during execution.
- If provider token or network refresh is required, the user must run the exact command and provide results before baseline-sync can continue.
