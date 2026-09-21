# Proposal: assess-exp03-text-action-semantic-compile-impact-and-next-slice

## Problem

`compile-exp03-announcement-text-action-semantics` is archived and has proven a bounded Text/Action Semantics implementation with passing Experiment 03 visual evidence. However, the architecture roadmap still names that already-completed compile slice as the next candidate, and the project has not yet assessed what the compile result means for semantic generation progress, residual raster fallback reliance, or the next smallest capability slice.

Without a governed post-compile assessment, the project risks either over-claiming the seam as broad semantic code generation success or continuing with another generator implementation before knowing whether the remaining problem is text/action breadth, component structure, asset/vector handling, layout composition, or upstream source understanding.

## Change Classification

- Risk level: medium
- Change type: verification | documentation | contract
- Minimum loop applicability: Characterize archived evidence, Select the next safe slice, Contract the decision/evidence fields, Compile assessment and roadmap updates only, Prove with OpenSpec/Fabric checks and no package/generated-output changes.

## Affected Foundations

- Layered problem space plus `unclassified`: classifies residual gaps after Text/Action Semantics into the project-generator problem space or leaves them as blocking/non-blocking `unclassified`.
- Authoritative Design IR contract: consumes existing Design IR semantic facts and evidence; does not change Design IR shape.
- Deterministic generator compilation seam: evaluates the already-implemented seam output but does not modify generator behavior.
- Visual evidence and regression acceptance: consumes archived visual evidence; does not create new screenshots, thresholds, accepted baselines, or mismatch-improvement claims.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `compile-exp03-announcement-text-action-semantics`
- Decision status: provisional
- Candidate capability: next semantic-generation/project-generator capability slice to be selected by this change
- Problem-space category: to be assigned from evidence; unresolved categories must remain `unclassified`
- Open `unclassified` findings: residual fallback-backed non-text semantics and any unsupported Text/Action Semantics sections that could change next-slice ranking
- Evidence consumed: `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`, `.planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md`, `.planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md`, Experiment 03 visual evidence report, generated-source manifest, and current architecture roadmap
- Allowed implementation claim: not applicable; this is assessment/selection only
- Forbidden implementation claim: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or broad semantic generation success
- Promotion evidence required: separate promotion-readiness change with visual delta, capability-effect, holdout/cross-design evidence, baseline-sync readiness, generated-source drift, and architecture drift checks

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: the change evaluates archived implementation evidence and decides next safe action without editing `packages/**`, generated output, or accepted baselines.
- Why other modes are excluded: `implementation-iteration` is excluded because no generator/source-understanding code changes are allowed; `baseline-sync` is excluded because no accepted baselines may change; `discovery-probe` is excluded because this consumes archived evidence rather than running isolated candidate probes.
- Allowed actions: read archived OpenSpec/GSD/evidence artifacts, calculate semantic/fallback impact, classify residual gaps, decide next slice, update planning/roadmap docs, update delta specs.
- Forbidden actions: edit `packages/**`, regenerate pages, refresh provider artifacts, change visual thresholds, update accepted baselines/screenshots/source, run ad hoc probes, or claim promotion/stable mismatch reduction.
- Required evidence gates: archived implementation evidence, Visual Diff Hard Gate summary, Semantic Coverage Gate summary, Raster Fallback Budget summary, generated-source drift classification, residual `unclassified` review, next-slice decision rationale, architecture drift check.
- Allowed claims: a bounded post-compile readiness/selection assessment exists and identifies the next safe slice or no-selection decision.
- Forbidden claims: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable; existing archived visual evidence must be consumed, but no new output is generated.
- Stop/split conditions: stop if evidence cannot distinguish semantic DOM coverage from raster fallback reliance; split if the next action requires package changes, provider refresh, baseline replacement, or new visual evidence generation.

## Visual Diff Hard Gate

- Required: no
- Reason: this promotion-readiness assessment does not modify `packages/**`, generated output, screenshots, visual thresholds, or baselines. It consumes archived visual evidence only.

## Goals

- Assess the actual effect of archived Text/Action Semantics compile evidence on DOM/CSS semantic coverage and fallback reliance.
- Decide whether the next safe action is another semantic-generation slice, upstream source-understanding work, a discovery probe, no-selection, or more evidence.
- Update `docs/architecture/project-generator-system-roadmap.md` so `Next OpenSpec Candidate` reflects the current real next step rather than the already-archived compile slice.
- Preserve claim boundaries around promotion, stable mismatch reduction, baseline replacement, and final Experiment 03 acceptance.

## Non-Goals

- Do not modify `packages/**` business code.
- Do not regenerate Experiment 03 pages or visual evidence.
- Do not change provider artifacts, accepted baselines, accepted screenshots, accepted generated source, or thresholds.
- Do not promote Text/Action Semantics or any other generator capability.
- Do not claim stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Proposed Change

Create a planning-only assessment that consumes archived Text/Action Semantics evidence, measures its semantic/fallback impact, classifies residual gaps, selects the next smallest safe semantic-generation/project-generator slice or records `no-selection`, and updates roadmap guidance to point at that next action.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generator-capability-selection`: require post-Text/Action Semantics compile impact assessment before selecting the next semantic-generation/project-generator capability slice.

## Minimum Slice Rationale

This is the smallest safe slice because it does not introduce more generator behavior before the project understands the impact of the last output-affecting implementation. Broader generator work, provider refresh, baseline sync, and promotion are deferred because each requires a different work mode and evidence gate.

Stop or split if the assessment reveals that the next action is output-affecting implementation, provider/source evidence refresh, baseline replacement, or a discovery probe.

## Affected Projects

- Project boundary: planning/docs only.
- Business-code impact: none; `packages/**` must remain unchanged.
- Evidence impact: reads archived GSD/OpenSpec and Experiment 03 evidence; may write GSD phase evidence for this assessment.
- Architecture impact: updates `docs/architecture/project-generator-system-roadmap.md` next-candidate guidance.

## Success Criteria

- Assessment records DOM/CSS semantic coverage impact, visual-region fallback reliance, Semantic Coverage Gate, Raster Fallback Budget, Visual Diff evidence summary, and source-drift status from archived evidence.
- Residual gaps are classified into problem-space categories or explicit `unclassified` with blocking/non-blocking rationale.
- The next smallest safe semantic-generation/project-generator slice is selected, or a `no-selection` / `more-evidence-required` decision is recorded.
- `docs/architecture/project-generator-system-roadmap.md` no longer points to the already-archived compile slice as the next candidate.
- OpenSpec validation, Agent Fabric doctor/generate checks, and handoff checks pass.

## Drift Expectations

- Architecture drift: expected update to `docs/architecture/project-generator-system-roadmap.md`.
- Spec drift: expected update to `generator-capability-selection` through this delta spec.
- Agent-read drift: none expected unless Agent Fabric detects generated runtime drift.
- Evidence drift: new GSD assessment evidence under `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/`.
- Baseline drift: none; accepted baselines and screenshots remain unchanged.

## Open Questions

None.
