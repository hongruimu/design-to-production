# Proposal: retire-exp03-announcement-cookie-banner-raster-fallback

## Problem

Experiment 03 now has source-backed Text/Action Semantics for announcement/cookie/banner-like fallback-backed sections, and the prior implementation compiles those facts into real DOM/CSS overlays. However, the sections still retain `visual-region-fallback` raster UI regions, so the visual pass remains degraded evidence rather than proof of semantic code generation. Archived evidence records 28 selected sections with real Text/Action DOM/CSS overlays, 28 emitted text facts, 14 emitted action facts, 14/14 visual targets passing, max mismatch `0.007827812643958012`, and raster fallback reliance still at `103/110`.

The next safe step is a bounded output-affecting generator iteration that attempts controlled raster fallback retirement only for announcement/cookie/banner-like sections where source-backed text/action facts, source bounds, simple visual style, and ambiguity checks are sufficient to render the section as real DOM/CSS without a raster UI region. Unsupported, ambiguous, incomplete, or visually unsafe sections must preserve legacy fallback.

## Change Classification

- Risk level: high
- Change type: implementation | verification
- Minimum loop applicability: Characterize the archived Text/Action compile evidence and current fallback-heavy baseline; Select only the already-supported announcement/cookie/banner-like retirement predicate; Contract the retirement seam and fallback preservation rules; Compile focused `packages/project-generator/**` changes only; Prove with generated project artifacts, browser render, screenshots, visual diff, Semantic Coverage Gate, Raster Fallback Budget, generated source manifest, and source-drift classification.

## Affected Foundations

- Layered problem space plus `unclassified`: uses residual fallback/unclassified findings to decide when fallback retirement is unsafe.
- Authoritative Design IR contract: consumes existing source-backed text/action facts, bounds, role, confidence, ambiguity, and provenance; does not invent semantics from experiment identity.
- Deterministic generator compilation seam: adds a narrow project-generator retirement seam behind Text/Action Semantics while preserving legacy fallback.
- Visual evidence and regression acceptance: output-affecting completion requires fresh Experiment 03 visual evidence and semantic/raster fallback evidence.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `assess-exp03-text-action-semantic-compile-impact-and-next-slice`, archived at `openspec/changes/archive/2026-09-20-assess-exp03-text-action-semantic-compile-impact-and-next-slice/`
- Decision status: selected
- Candidate capability: controlled announcement/cookie/banner raster fallback retirement for already-supported Text/Action Semantics sections
- Problem-space category: semantic code generation, raster fallback budget, text/action DOM compilation, visual-region fallback retirement
- Open `unclassified` findings: `internal component semantics unavailable` remains high-impact for promotion/final acceptance and blocks retirement for unsupported internal components
- Evidence consumed: `.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md`, `.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md`, refreshed Experiment 03 Design IR artifacts, generated source manifest, and visual evidence report
- Allowed implementation claim: bounded fallback retirement implementation exists for supported announcement/cookie/banner-like Text/Action sections when all gates pass
- Forbidden implementation claim: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global project-generator improvement, or universal semantic generation quality
- Promotion evidence required: separate promotion-readiness change with cross-evidence review and accepted gates; this change cannot promote

## Generator Capability Work Mode

- Mode: implementation-iteration
- Why this mode: the change is output-affecting generator work under `packages/project-generator/**` that implements one bounded capability slice selected by archived evidence.
- Why other modes are excluded: it is not promotion-readiness because it changes generated behavior; not baseline-sync because it must not update accepted baselines; not discovery-probe because the slice has already been selected and must satisfy implementation gates.
- Allowed actions: implement modular project-generator fallback-retirement code, add targeted tests, regenerate Experiment 03 output through workflow commands, record fresh visual/semantic/raster/source-drift evidence, and update planning/spec evidence.
- Forbidden actions: modify `packages/design-understanding/**`, provider artifacts, accepted baselines, accepted screenshots/source, visual thresholds, generated app business code by hand, or use experiment/file/node/page identity as behavior keys.
- Required evidence gates: Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated source manifest evidence, source-drift classification, targeted project-generator tests, OpenSpec validation, Agent Fabric doctor/generate checks, and `git diff --check`.
- Allowed claims: bounded implementation completion for covered supported sections, fallback-retirement evidence for those sections, and visual safety for the configured Experiment 03 matrix when gates pass.
- Forbidden claims: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.
- Output-affecting: yes
- Visual Diff Hard Gate: required
- Stop/split conditions: stop or split if work requires source-understanding changes, provider refresh/token access, broad layout compiler rewrite, baseline replacement, threshold relaxation, screenshot substitution, discovery-probe ranking, or unsupported internal component reconstruction.

## Goals

- Retire `visual-region-fallback` only for supported announcement/cookie/banner-like sections already covered by source-backed Text/Action Semantics facts.
- Preserve legacy fallback for unsupported, ambiguous, incomplete, visually unsafe, or out-of-scope sections.
- Improve semantic/raster fallback evidence by reducing fallback reliance for the covered slice when safe.
- Keep implementation modular under `packages/project-generator/**` and avoid broad `index.ts` growth.
- Record fresh Visual Diff, Semantic Coverage, Raster Fallback Budget, generated-source manifest, and source-drift evidence.

## Non-Goals

- Do not implement a broad layout compiler rewrite.
- Do not change `packages/design-understanding/**` or Design IR extraction.
- Do not refresh Figma/provider source artifacts or require credentials.
- Do not update accepted baselines, screenshots, source, or visual thresholds.
- Do not promote the capability or claim stable mismatch reduction/global generator improvement.
- Do not fully accept Experiment 03 semantic code generation.

## Proposed Change

Add a deterministic `project-generator` fallback-retirement path for fully supported announcement/cookie/banner-like Text/Action Semantics sections. The generator should render the section using real DOM/CSS for source-backed text/action facts and simple supported section visuals, omit the `visual-region-fallback` raster UI region only when safety predicates pass, and record explicit report evidence for retired, preserved, degraded, and unsupported cases.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `project-generator-text-action-semantics`: add controlled raster fallback retirement rules, reporting, evidence gates, and fallback preservation requirements for supported Text/Action sections.

## Minimum Slice Rationale

- Why this is the smallest safe change: it targets only the section family already selected, extracted, compiled, and visually proven in prior changes.
- Why broader work is deferred: internal component semantics, layout composition, asset/vector rendering, and multi-section page templates remain unresolved and could bypass semantic gates if bundled here.
- What would make this change stop, split, or be re-scoped: missing source-backed style/bounds facts, visual diff failure, fallback budget ambiguity, source drift outside expected capability drift, or need for upstream Design IR changes.

## Affected Projects

- Project: `project-generator`
- Reason: generated output behavior changes for a bounded Text/Action Semantics fallback-retirement slice.
- Boundary impact: write scope limited to `packages/project-generator/**`; protected scopes remain unchanged.

## Success Criteria

- Supported announcement/cookie/banner-like Text/Action sections can be generated without `visual-region-fallback` raster UI regions when safety predicates pass.
- Unsupported or ambiguous sections preserve legacy fallback and record explicit reasons.
- Targeted tests cover retirement, fallback preservation, report evidence, and no benchmark-specific keying.
- Experiment 03 visual evidence passes the configured Visual Diff Hard Gate.
- Semantic Coverage Gate and Raster Fallback Budget evidence record actual metric movement and remaining degraded fallback.
- Generated-source drift is classified as expected capability drift with no unrelated semantic/dependency drift.

## Issue Analysis Governance

- Required: yes for non-trivial blockers during execution
- Reason: this change affects Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, source-drift classification, and claim boundaries.
- Problem Type: N/A at initialization; classify any blocker before fixes.
- Affected Gate: Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, source-drift classification, Archive Gate.
- Allowed Claims: bounded implementation completion for covered supported sections after gates pass.
- Forbidden Claims: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, universal semantic generation quality.

## Visual Diff Hard Gate

- Required: yes
- Reason: this is an output-affecting `packages/project-generator/**` generator capability change.
- Required evidence when `yes`: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, result, and artifact paths.
- Blocking rule: skipped, pending, blocked, unavailable, deferred, or follow-up visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.

## Drift Expectations

- Architecture docs expected to change: likely roadmap status/next-candidate update after implementation evidence exists.
- OpenSpec specs expected to change: `project-generator-text-action-semantics` delta synced at archive.
- Agent required reads expected to change: no.
- Evidence or baseline expected to change: generated Experiment 03 evidence and generated source manifest may change; accepted baselines must not change.

## Open Questions

- None at initialization; if implementation discovers missing source-backed style/bounds facts, stop and classify before expanding scope.
