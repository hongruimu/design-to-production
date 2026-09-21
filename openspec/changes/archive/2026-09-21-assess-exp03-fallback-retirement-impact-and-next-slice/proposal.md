# Proposal: assess-exp03-fallback-retirement-impact-and-next-slice

## Problem

`retire-exp03-announcement-cookie-banner-raster-fallback` is archived and has proven a bounded fallback-retirement implementation for 7 desktop-width announcement/cookie/banner-like Text/Action sections with passing Experiment 03 visual evidence. However, the project has not yet assessed what the retirement actually means for semantic code-generation progress, remaining raster fallback dependence, mobile visual-risk blockers, or the next smallest safe semantic-generation slice.

Without a governed post-retirement assessment, the project risks either over-claiming the retired fallback slice as broad semantic generation success or starting another output-affecting generator/source-understanding change before the remaining 96 fallback-backed regions and unresolved `internal component semantics unavailable` findings are classified into an actionable next slice.

## Change Classification

- Risk level: medium
- Change type: verification | documentation | contract
- Minimum loop applicability: Characterize archived fallback-retirement evidence, Select the next safe semantic-generation slice or no-selection outcome, Contract the decision/evidence fields, Compile assessment and roadmap updates only, Prove with OpenSpec/Fabric/GSD checks and no package or generated-output changes.

## Affected Foundations

- Layered problem space plus `unclassified`: classify residual gaps after fallback retirement into semantic-generation problem categories or leave them as blocking/non-blocking `unclassified`.
- Authoritative Design IR contract: consume existing Design IR semantic facts, generated-source manifest, and evidence; do not change Design IR shape.
- Deterministic generator compilation seam: evaluate the already-implemented Text/Action Semantics and fallback-retirement seams without modifying generator behavior.
- Visual evidence and regression acceptance: consume archived visual evidence and current fallback counts; do not create new screenshots, thresholds, accepted baselines, or mismatch-improvement claims.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: archived `retire-exp03-announcement-cookie-banner-raster-fallback`
- Decision status: provisional
- Candidate capability: next semantic-generation/project-generator or source-understanding slice to be selected by this change
- Problem-space category: to be assigned from fallback-retirement impact evidence; unresolved categories must remain `unclassified`
- Open `unclassified` findings: mobile/small-width visual-risk blocker, remaining `internal component semantics unavailable` findings, remaining 96 `visual-region-fallback` nodes, and any unsupported text/action or component semantics that could change next-slice ranking
- Evidence consumed: `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/RETIRE_FALLBACK_IMPLEMENTATION.md`, `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/VERIFICATION.md`, `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/SUMMARY.md`, Experiment 03 visual evidence report, generated-source manifest, current architecture roadmap, and prior semantic classification/source-consumption evidence as needed for interpretation
- Allowed implementation claim: not applicable; this is assessment/selection only
- Forbidden implementation claim: package implementation, generated output change, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or broad semantic generation success
- Promotion evidence required: separate promotion-readiness change with visual delta, capability-effect, holdout/cross-design evidence, baseline-sync readiness, generated-source drift, semantic coverage, raster fallback budget, and architecture drift checks

## Generator Capability Work Mode

- Mode: promotion-readiness
- Why this mode: the change evaluates archived implementation evidence and decides the next safe action without editing `packages/**`, generated output, provider artifacts, screenshots, thresholds, or accepted baselines.
- Why other modes are excluded: `implementation-iteration` is excluded because no generator/source-understanding code changes are allowed; `baseline-sync` is excluded because no accepted baselines may change; `discovery-probe` is excluded because this consumes archived evidence rather than running isolated candidate probes.
- Allowed actions: read archived OpenSpec/GSD/evidence artifacts, calculate fallback-retirement impact, classify residual gaps, decide next slice or no-selection/more-evidence-required, update planning/roadmap docs, and update delta specs.
- Forbidden actions: edit `packages/**`, regenerate pages, refresh provider artifacts, change visual thresholds, update accepted baselines/screenshots/source, run ad hoc probes, or claim promotion/stable mismatch reduction/final acceptance/global improvement.
- Required evidence gates: archived implementation evidence, Visual Diff Hard Gate summary, Semantic Coverage Gate summary, Raster Fallback Budget summary, generated-source drift classification, mobile visual-risk classification, remaining fallback/unclassified review, next-slice decision rationale, and architecture drift check.
- Allowed claims: a bounded post-retirement readiness/selection assessment exists and identifies the next safe slice, no-selection, or more-evidence-required outcome.
- Forbidden claims: package implementation, generated-output change, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.
- Output-affecting: no
- Visual Diff Hard Gate: not-applicable; this change consumes already-recorded visual evidence and must not change generated output.
- Stop/split conditions: stop or split if the assessment requires source-understanding changes, project-generator changes, output generation, provider refresh/token access, broad layout compiler rewrite, baseline replacement, threshold relaxation, or discovery-probe ranking evidence.

## Goals

- Assess the actual impact of retiring 7 desktop-width announcement/cookie/banner fallback regions.
- Quantify remaining semantic coverage, text/action DOM/CSS coverage, raster fallback dependence, and unresolved blockers.
- Classify mobile visual-risk and remaining internal component semantics findings into next-slice candidates, deferred blockers, upstream Design IR gaps, downstream generator gaps, or `unclassified`.
- Select exactly one next safe semantic-generation slice, or produce `no-selection` / `more-evidence-required` with explicit blockers.
- Update the architecture roadmap so `Next OpenSpec Candidate` reflects the current real next step.

## Non-Goals

- Do not edit `packages/**` or generated app files.
- Do not run provider refresh, page generation, visual evidence regeneration, or ad hoc probes.
- Do not update accepted baselines, screenshots, generated source, manifests, thresholds, or provider artifacts.
- Do not claim stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
- Do not broaden the Text/Action Semantics or fallback-retirement predicates during this change.

## Proposed Change

Create a planning-only post-retirement assessment that consumes the archived fallback-retirement evidence, classifies the remaining mismatch/semantic/fallback problem space, and records a follow-up-ready next-slice decision in GSD evidence and the architecture roadmap. The OpenSpec delta strengthens generator capability selection requirements so future selection after fallback retirement must account for fallback-retired/preserved counts, mobile visual risk, remaining raster fallback budget, semantic coverage, generated-source drift, and claim boundaries.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `generator-capability-selection`: require post-fallback-retirement impact assessment before selecting another semantic-generation or project-generator slice.

## Minimum Slice Rationale

- Why this is the smallest safe change: it only evaluates archived evidence and updates decision artifacts before any new output-affecting work.
- Why broader work is deferred: implementation, baseline sync, discovery probes, and promotion require different work modes and separate evidence gates.
- What would make this change stop, split, or be re-scoped: needing package edits, new screenshots, provider/token access, threshold changes, baseline mutation, or candidate probe outputs.

## Affected Projects

- Project: project-generator
- Reason: evaluates generator capability fallback-retirement evidence and selects the next semantic-generation slice.
- Boundary impact: planning/evidence only; no `packages/project-generator/**` edits in this change.

## Success Criteria

- The post-retirement assessment records fallback-retired count, fallback-preserved count, remaining fallback ratio, semantic coverage interpretation, mobile visual-risk classification, generated-source drift status, and unresolved `unclassified` findings.
- The assessment selects exactly one next safe slice or explicitly returns `no-selection` / `more-evidence-required`.
- `docs/architecture/project-generator-system-roadmap.md` names the current real next OpenSpec candidate after this assessment.
- OpenSpec validation, Agent Fabric doctor/generate checks, handoff checks, and `git diff --check` pass.
- No `packages/**`, generated output, provider artifacts, accepted baselines, screenshots, source baselines, or thresholds are changed.

## Issue Analysis Governance

- Required: yes
- Reason: this change analyzes evidence sufficiency, claim boundaries, residual blockers, and next workflow routing after an output-affecting generator change.
- Problem Type: evidence sufficiency / generator capability selection / claim-boundary governance
- Affected Gate: Semantic Coverage Gate, Raster Fallback Budget, Visual Diff Hard Gate interpretation, generated-source drift classification, and next-slice selection gate
- Allowed Claims: bounded post-retirement readiness/selection assessment exists and identifies next action
- Forbidden Claims: package implementation, generated-output change, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement

## Visual Diff Hard Gate

- Required: no
- Reason: this change is non-output-affecting and only consumes archived passing visual evidence; generated page output cannot change.
- Required evidence when `yes`: N/A.
- Blocking rule: if the assessment discovers missing or inconsistent archived visual evidence needed for selection, it must return `more-evidence-required` rather than proceed to implementation or claim readiness.

## Drift Expectations

- Architecture docs expected to change: `docs/architecture/project-generator-system-roadmap.md` should update `Next OpenSpec Candidate` after the assessment decision.
- OpenSpec specs expected to change: `generator-capability-selection` delta only.
- Agent required reads expected to change: no runtime instruction changes expected.
- Evidence or baseline expected to change: GSD assessment artifacts only; no accepted baselines or generated evidence artifacts.

## Open Questions

- None; if archived evidence is insufficient, the assessment must return `more-evidence-required` rather than ask for package changes in this change.
