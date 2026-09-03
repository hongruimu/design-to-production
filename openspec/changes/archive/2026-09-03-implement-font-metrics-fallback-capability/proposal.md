# Proposal: implement-font-metrics-fallback-capability

## Problem

`project-generator` currently has no explicit typography capability contract for compiling font metrics and fallback behavior from Design IR into browser-rendered output. Typography differences are a recurring source of visual mismatch because browser rendering depends on font family availability, fallback selection, weight, line height, letter spacing, measurement behavior, and confidence in the source facts.

The previous generator capability selection work chose `Font Metrics and Fallback` as the first implementation slice. This change turns that decision into an executable OpenSpec requirement while preserving the architecture rule that `project-generator` compiles explicit Design IR semantics and does not infer hidden design intent from experiment identity.

## Change Classification

- Risk level: medium
- Change type: mixed
- Minimum loop applicability: this change must preserve Characterize → Select → Contract → Compile → Prove. Characterize records typography mismatch evidence and unknowns; Select confirms this is the smallest safe capability slice; Contract defines Design IR and generator seam expectations; Compile implements deterministic typography handling behind the generator seam; Prove captures browser evidence, visual diff, regression, holdout, and drift checks.

## Affected Foundations

- Layered problem space plus `unclassified`: maps this capability to category 7, Typography and text layout, and requires unexplained text mismatch to remain visible as `unclassified`.
- Authoritative Design IR contract: requires explicit typography facts, confidence, provenance, and ambiguity before `project-generator` compiles font behavior.
- Deterministic generator compilation seam: introduces a narrow typography capability seam with explicit fallback behavior and no experiment-specific branching.
- Visual evidence and regression acceptance: requires browser evidence and visual mismatch reporting before claiming implementation completion, handoff completion, ready-to-archive, capability completion, or promotion.

## Decision Context

- Applies to generator capability governance: yes
- Source decision change: `openspec/changes/archive/2026-09-02-select-first-generator-capability-slice/`
- Decision status: selected
- Candidate capability: Font Metrics and Fallback
- Problem-space category: 7. Typography and text layout
- Open `unclassified` findings: none blocking for initialization; implementation must record any typography mismatch that cannot be attributed to Design IR facts, generator compilation, font availability, browser rendering, or verification setup.
- Evidence consumed: Experiment 01 and Experiment 02 accepted workflow/evidence conclusions, `docs/architecture/project-generator-system-roadmap.md`, `docs/architecture/project-generator-capability-system-adversarial-review.md`, `docs/architecture/project-generator.md`, and `openspec/specs/generator-capability-selection/spec.md`.
- Allowed implementation claim: the generator has a deterministic typography capability seam for explicit Design IR font metrics and fallback facts, with evidence for the covered fixtures.
- Forbidden implementation claim: universal low visual mismatch, full design-system typography inference, or support for font behavior not represented in Design IR.
- Promotion evidence required: browser screenshot evidence, visual diff or mismatch report, at least one regression case, holdout or cross-experiment rationale, and architecture drift check.

## Goals

- Define a spec-level contract for `Font Metrics and Fallback` as a `project-generator` capability.
- Require Design IR typography facts needed by the generator to be explicit, provenance-backed, and confidence-aware.
- Require deterministic generator behavior for font family, fallback, weight, line height, letter spacing, and text measurement assumptions.
- Define unsupported or degraded behavior when required typography facts are missing or ambiguous.
- Define verification expectations that separate a coded seam from proven visual effect while requiring visual diff evidence before handoff completion.

## Non-Goals

- Do not redesign the entire typography system or implement a full text layout engine.
- Do not implement Layout Stack, Responsive Constraints, token promotion, or asset/vector handling in this change.
- Do not hard-code Experiment 01, Experiment 02, file keys, node ids, page names, or fixture-specific selectors.
- Do not claim universal visual mismatch reduction for all design files.
- Do not replace browser verification, visual diff, or evidence capture with static code checks.

## Visual Diff Hard Gate

- Required: yes
- Reason: this change modifies `packages/project-generator/**` typography output and claims a generator capability seam that can affect generated page rendering.
- Required evidence: generated project artifacts, browser render evidence, target and generated screenshots, visual diff or mismatch report, threshold, viewport, command, timestamp, and artifact paths.
- Blocking rule: skipped, pending, blocked, follow-up, or unavailable visual diff evidence blocks handoff completion, ready-to-archive, capability completion, promotion, and mismatch-improvement claims.
- Delta rule: passing the product mismatch threshold is necessary but insufficient for evaluating generator capability quality; verification must compare candidate mismatch against the accepted visual baseline and classify the result as `improved`, `neutral`, or `regressed`.
- Capability effect rule: verification must distinguish “the generated output is visually safe” from “this specific typography capability caused a visual improvement.” If capability-specific attribution is missing, the change may claim a bounded implemented seam but must not claim universal mismatch improvement or stable promotion.
- Current status: visual safety, visual delta, and bounded capability effect evidence are recorded for Experiment 01 and Experiment 02; stable promotion and accepted baseline replacement remain explicitly unclaimed.

## Proposed Change

Introduce the `project-generator-font-metrics-fallback` OpenSpec capability. The capability requires `project-generator` to compile explicit Design IR typography semantics through a deterministic seam, emit stable browser CSS/font behavior where facts are supported, and report degraded or unsupported behavior when facts are missing or ambiguous.

The implementation plan produced later must keep TypeScript changes under focused modules rather than expanding package `index.ts` files, and must preserve a legacy fallback path until the capability is proven by evidence.

## Capabilities

### New Capabilities

- `project-generator-font-metrics-fallback`: Defines the required behavior for compiling explicit Design IR typography facts into deterministic generated project font metrics and fallback behavior.

### Modified Capabilities

- None.

## Minimum Slice Rationale

- Why this is the smallest safe change: typography is a recurring, measurable visual mismatch source and can be isolated behind a generator capability seam without requiring layout-stack or responsive-system redesign.
- Why broader work is deferred: Layout Stack, Responsive Constraints, Asset/Vector Handling, and Token/Theme Emission require typography evidence to be stable first so future mismatch attribution is not polluted.
- What would make this change stop, split, or be re-scoped: missing Design IR typography facts, high-impact `unclassified` findings, inability to produce browser evidence, or implementation pressure to add experiment-specific heuristics.

## Affected Projects

- Project: `project-generator`
- Reason: owns compilation from explicit Design IR semantics to generated runnable web project source.
- Boundary impact: primary future write scope is `packages/project-generator/**`; contract or evidence work may require coordinated OpenSpec/docs changes. Changes to `packages/design-understanding/**`, `packages/verification-loop/**`, or `packages/delivery-runner/**` require explicit split or follow-up change unless limited to documentation/spec contracts.

## Success Criteria

- OpenSpec defines the `project-generator-font-metrics-fallback` capability with explicit requirements and scenarios.
- The change plan separates Design IR contract, generator seam, fallback/degraded behavior, implementation, and proof tasks.
- The change records typography attribution under problem-space category 7 and preserves `unclassified` handling for unknown mismatch.
- The change forbids experiment-specific generator behavior and universal mismatch claims.
- The change records visual safety, visual delta, capability effect, baseline-sync decision, and allowed/forbidden claims before completion.
- The change can be handed off to GSD planning without re-deciding what capability comes next.

## Drift Expectations

- Architecture docs expected to change: likely `docs/architecture/project-generator.md` after implementation details or capability lifecycle evolve; no architecture doc update is required merely to initialize the change.
- OpenSpec specs expected to change: add `project-generator-font-metrics-fallback` delta spec and eventually main spec on archive.
- Agent required reads expected to change: none expected; `project-generator` already reads the system roadmap, capability review, Design IR, design-understanding, and verification-loop docs.
- Evidence or baseline expected to change: implementation phase should add or refresh browser evidence, visual diff reports, regression cases, and holdout/cross-experiment rationale.

## Open Questions

- Which existing typography fixture or experiment artifact should serve as the first regression case during implementation?
- What is the minimum Design IR typography field set already available today versus requiring upstream contract work?
