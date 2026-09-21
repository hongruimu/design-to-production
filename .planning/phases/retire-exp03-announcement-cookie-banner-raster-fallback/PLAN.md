---
phase: retire-exp03-announcement-cookie-banner-raster-fallback
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback
handoff: .planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/OPEN_SPEC_HANDOFF.md
risk_class: high
review_status: ready
work_mode: implementation-iteration
depends_on:
  - archive/2026-09-20-assess-exp03-text-action-semantic-compile-impact-and-next-slice
files_modified:
  - packages/project-generator/src/**
  - packages/project-generator/test/**
  - examples/experiment-03-synkra/generated/app/**
  - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/**
  - .planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/RETIRE_FALLBACK_IMPLEMENTATION.md
  - .planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/VERIFICATION.md
  - .planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/SUMMARY.md
  - .planning/ROADMAP.md
  - docs/architecture/project-generator-system-roadmap.md
autonomous: true
requirements:
  - project-generator-text-action-semantics
  - semantic-code-generation-acceptance
  - visual-refinement-loop-contract
user_setup: []
estimate:
  tokens: 90000
  raw_tokens: 90000
  tasks: 6
  confidence: medium
must_haves:
  truths:
    - OpenSpec owns durable requirements and acceptance facts; this GSD plan owns execution and evidence only.
    - Work mode is implementation-iteration; promotion-readiness, baseline-sync, and discovery-probe are excluded.
    - Business-code writes stay under packages/project-generator/** and must use focused modules rather than broad index.ts growth.
    - packages/design-understanding/**, provider source artifacts, accepted baselines, accepted screenshots/source, visual thresholds, and hand-edited generated app business code are protected.
    - Legacy visual-region fallback must remain for unsupported, ambiguous, incomplete, visually unsafe, or out-of-scope sections.
    - Output-affecting completion requires fresh Visual Diff Hard Gate evidence, Semantic Coverage Gate evidence, Raster Fallback Budget evidence, generated-source drift classification, and generated source manifest evidence.
    - Promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, and universal semantic generation quality are forbidden claims.
  artifacts:
    - openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/proposal.md
    - openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/design.md
    - openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/tasks.md
    - openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/specs/project-generator-text-action-semantics/spec.md
    - .planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md
    - .planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
    - examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json
  key_links:
    - docs/architecture/project-generator-system-roadmap.md identifies retire-exp03-announcement-cookie-banner-raster-fallback as the next safe candidate.
    - npm run workflow:experiment-03:generate-visual-evidence is the output-affecting acceptance surface.
    - Visual diff passing is necessary but not sufficient; semantic and raster fallback gates must also be recorded.
---

<objective>
Implement controlled raster fallback retirement for Experiment 03 announcement/cookie/banner-like sections that are already covered by source-backed Text/Action Semantics, while preserving legacy fallback and explicit degraded evidence for every unsupported or unsafe section.

Purpose: convert a bounded part of the current fallback-assisted visual pass into real DOM/CSS section output without claiming promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
Output: focused project-generator modules/tests, refreshed Experiment 03 generated output and visual evidence, raster fallback retirement evidence, generated-source drift classification, protected-scope verification, and phase summary artifacts.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/CONTEXT.md
@.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/OPEN_SPEC_HANDOFF.md
@openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/proposal.md
@openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/design.md
@openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/tasks.md
@openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback/specs/project-generator-text-action-semantics/spec.md
@.planning/phases/assess-exp03-text-action-semantic-compile-impact-and-next-slice/TEXT_ACTION_COMPILE_IMPACT_ASSESSMENT.md
@.planning/phases/compile-exp03-announcement-text-action-semantics/TEXT_ACTION_SEMANTIC_COMPILE.md
@.planning/phases/compile-exp03-announcement-text-action-semantics/VERIFICATION.md
@.planning/phases/compile-exp03-announcement-text-action-semantics/SUMMARY.md
@docs/architecture/project-generator.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/design-ir.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/verification-loop.md
@openspec/specs/project-generator-text-action-semantics/spec.md
@openspec/specs/semantic-code-generation-acceptance/spec.md
</context>

## OpenSpec Coverage

### Goals

- Retire `visual-region-fallback` only for supported announcement/cookie/banner-like sections already covered by source-backed Text/Action Semantics facts.
- Preserve legacy fallback for unsupported, ambiguous, incomplete, visually unsafe, or out-of-scope sections.
- Keep implementation modular inside `packages/project-generator/**` and avoid broad `index.ts` growth.
- Produce fresh Experiment 03 visual, semantic, raster fallback, manifest, and source-drift evidence.

### Non-Goals

- No broad layout compiler rewrite.
- No `packages/design-understanding/**` or source extraction changes.
- No provider refresh, Figma token usage, or accepted baseline/screenshot/source/threshold updates.
- No capability promotion, stable mismatch reduction claim, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement claim.

### Success Criteria

- Supported first-slice sections can be generated with real DOM/CSS and without their `visual-region-fallback` raster UI region when safety predicates pass.
- Unsupported or unsafe sections keep legacy fallback and record explicit `preserved`, `unsupported`, `unsafe`, or `unclassified` reasons.
- Targeted project-generator tests pass.
- `npm run workflow:experiment-03:generate-visual-evidence` produces fresh passing Visual Diff Hard Gate evidence for the configured Experiment 03 matrix.
- Evidence records fallback retired count, fallback preserved count, fallback ratio movement, Semantic Coverage Gate status, Raster Fallback Budget status, generated source manifest paths, and generated-source drift classification.

### Guardrails

- Declare and maintain work mode `implementation-iteration` throughout execution.
- Use only Design IR facts such as section role, semantic text/action facts, layout intent, bounds, provenance, confidence, and ambiguity.
- Do not key behavior on experiment id, file key, node id, page name, benchmark identity, route name, or screenshot-only observations.
- Stop/split if implementation requires source-understanding changes, provider refresh/token access, broad layout compiler rewrite, baseline replacement, threshold relaxation, screenshot substitution, discovery-probe ranking, or unsupported internal component reconstruction.
- Apply issue-analysis governance before fixing non-trivial blockers affecting gates, claims, architecture, baselines, promotion, workflow routing, or evidence sufficiency.

### Boundary

- OpenSpec change: `openspec/changes/retire-exp03-announcement-cookie-banner-raster-fallback`.
- GSD phase: `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback`.
- Write scope: `packages/project-generator/**`, this phase directory, active OpenSpec task checkboxes, `.planning/ROADMAP.md`, and `docs/architecture/project-generator-system-roadmap.md` if evidence requires roadmap movement.
- Protected scope: `packages/source-adapters/**`, `packages/design-understanding/**`, `packages/agent-environment/**`, `packages/verification-loop/**`, `packages/deployment-adapters/**`, `packages/delivery-runner/**`, provider artifacts, accepted baselines, accepted screenshots/source, visual thresholds, and hand-edited generated app business code.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why appropriate: this change implements one bounded output-affecting project-generator capability slice selected by archived evidence.
- Other modes excluded: promotion-readiness is excluded because implementation changes are required; baseline-sync is excluded because accepted artifacts must not change; discovery-probe is excluded because the candidate is already selected and must pass implementation gates.
- Allowed claims: bounded implementation completion for covered supported sections and visual safety for the configured Experiment 03 matrix if gates pass.
- Forbidden claims: promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, universal semantic generation quality.

## Execution Decomposition

### Task 1 — Characterize Existing Generator Seam

Read `text-action-semantics.ts`, `visual-region-fallback.ts`, generator wiring, tests, and current Experiment 03 evidence. Record starting metrics and existing report surfaces in `RETIRE_FALLBACK_IMPLEMENTATION.md`.

Acceptance:

- Starting metrics are recorded: 28 Text/Action sections, 28 text facts, 14 action facts, 14/14 visual targets passing, max mismatch `0.007827812643958012`, fallback reliance `103/110`.
- Candidate support and unsupported reasons are listed without expanding scope.

### Task 2 — Contract Fallback-Retirement Predicate

Define a fail-closed predicate for already-supported announcement/cookie/banner-like Text/Action sections using source-backed facts, bounds or safe placement metadata, simple visual style, confidence, ambiguity, and unresolved facts.

Acceptance:

- Predicate lives in a focused project-generator module.
- Unsupported states are explicitly classified as `preserved`, `unsupported`, `unsafe`, or `unclassified`.
- Tests prove no experiment/file/node/page identity keying.

### Task 3 — Compile Retired Sections Without Raster UI Fallback

Implement the minimal generator path that omits the `visual-region-fallback` raster UI region only for sections passing the predicate, while keeping real text/action DOM/CSS and supported section styling.

Acceptance:

- Supported fixture retires fallback and emits DOM/CSS.
- Unsupported fixture preserves legacy fallback.
- Report includes retired/preserved counts and fallback ratio contribution.

### Task 4 — Verification and Evidence Refresh

Run targeted project-generator tests and Experiment 03 visual evidence workflow. If the workflow needs local server permissions or other user-only commands, stop and provide exact commands.

Acceptance:

- Targeted tests pass.
- Fresh visual evidence records generated project artifacts, browser render, target screenshots, generated screenshots, visual diff/mismatch report, threshold, viewport, command, timestamp, and result.
- Semantic Coverage Gate and Raster Fallback Budget evidence record actual movement and remaining degraded fallback.
- Generated-source drift is classified.

### Task 5 — OpenSpec/GSD Closure

Update OpenSpec task checkboxes only after matching evidence exists. Write `VERIFICATION.md` and `SUMMARY.md`, update roadmap if evidence establishes the true next candidate, and run handoff checks.

Acceptance:

- `openspec validate retire-exp03-announcement-cookie-banner-raster-fallback --strict` passes.
- `agent-fabric handoff ready --check` and complete checks pass only after required evidence exists.
- Forbidden claims are absent from verification and summary.

## Threat Model

- Threat: benchmark-specific implementation falsely improves Experiment 03 only.
  - Mitigation: predicate must use Design IR facts only and tests must include generic fixtures.
- Threat: visual diff passes because raster fallback remains dominant.
  - Mitigation: record fallback retired/preserved counts and Raster Fallback Budget status separately from visual diff.
- Threat: retiring fallback causes visual regression.
  - Mitigation: fail closed through Visual Diff Hard Gate and preserve fallback for unsafe sections.
- Threat: implementation quietly expands into layout compiler rewrite.
  - Mitigation: stop/split when unsupported component/layout semantics are needed.

## Verification Matrix

| Gate | Command/Evidence | Required Result |
| --- | --- | --- |
| OpenSpec validation | `npx --no-install openspec validate retire-exp03-announcement-cookie-banner-raster-fallback --strict` | passed |
| Project-generator tests | `npm --prefix packages/project-generator test` or narrower existing target | passed |
| Experiment 03 visual evidence | `npm run workflow:experiment-03:generate-visual-evidence` | `visual-evidence-passed` |
| Visual Diff Hard Gate | `generation-visual-evidence-report.json` plus screenshot/diff paths | all configured targets under threshold |
| Semantic/Raster evidence | phase implementation report + generated source manifest | retired/preserved counts, fallback ratio movement, unresolved findings recorded |
| Drift checks | generated-source drift classification + `git diff --check` | expected capability drift only; no whitespace errors |
| Agent Fabric | `agent-fabric handoff ready/complete` | ready before execution, complete only after evidence |

## Stop Conditions

- Any missing source-backed facts needed for the selected predicate.
- Any visual diff failure that cannot be fixed without broad layout/source-understanding changes.
- Any requirement to mutate accepted baselines or thresholds.
- Any source drift classified as unrelated semantic drift, dependency drift, or high-impact `unclassified`.
- Any implementation pressure to hard-code Experiment 03 identities.
