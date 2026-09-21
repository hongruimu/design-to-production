---
phase: extract-exp03-internal-component-semantics-for-fallback-sections
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/extract-exp03-internal-component-semantics-for-fallback-sections
handoff: .planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/OPEN_SPEC_HANDOFF.md
risk_class: medium
review_status: ready
work_mode: implementation-iteration
depends_on:
  - archive/2026-09-21-assess-exp03-fallback-retirement-impact-and-next-slice
files_modified:
  - packages/design-understanding/src/**
  - packages/design-understanding/test/**
  - examples/experiment-03-synkra/artifacts/design-ir/**
  - .planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/INTERNAL_COMPONENT_SEMANTICS.md
  - .planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/VERIFICATION.md
  - .planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/SUMMARY.md
  - docs/architecture/project-generator-system-roadmap.md
  - .planning/ROADMAP.md
  - openspec/changes/extract-exp03-internal-component-semantics-for-fallback-sections/tasks.md
autonomous: true
requirements:
  - figma-to-design-ir-generation-quality
user_setup: []
estimate:
  tokens: 50000
  raw_tokens: 50000
  tasks: 5
  confidence: medium
must_haves:
  truths:
    - Work mode is implementation-iteration; promotion-readiness, baseline-sync, and discovery-probe are excluded.
    - Write scope is packages/design-understanding/** plus planning/evidence artifacts.
    - packages/project-generator/**, generated app output, provider artifacts, accepted baselines, screenshots/source, and thresholds are protected.
    - Output-affecting status is no; Visual Diff Hard Gate is not applicable unless the scope is split.
    - Unsupported internal structures must remain unclassified with source-backed reasons.
    - No promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, raster fallback reduction, or generated-output change claims are allowed.
  artifacts:
    - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md
    - openspec/changes/extract-exp03-internal-component-semantics-for-fallback-sections/proposal.md
    - openspec/changes/extract-exp03-internal-component-semantics-for-fallback-sections/design.md
    - openspec/changes/extract-exp03-internal-component-semantics-for-fallback-sections/tasks.md
    - openspec/changes/extract-exp03-internal-component-semantics-for-fallback-sections/specs/figma-to-design-ir-generation-quality/spec.md
    - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
  key_links:
    - Current blocker is high-volume internal component semantics unavailable across fallback-backed sections.
    - The next downstream generator slice must consume source-backed facts rather than screenshot-only inference.
    - OpenSpec owns durable requirements; GSD owns execution evidence and summary.
---

# PLAN: extract-exp03-internal-component-semantics-for-fallback-sections

## Objective

Implement a bounded `design-understanding` internal-component semantic extraction seam for Experiment 03 fallback-backed sections, refresh source-consumption evidence from existing artifacts, and select/update the next safe roadmap candidate without changing generated page output.

## OpenSpec Coverage

- Goals: extract source-backed internal component groups, text roles, action roles, asset/vector hints, layout intent, provenance, confidence, ambiguity, and remaining `unclassified` findings for fallback-backed sections.
- Non-Goals: no `packages/project-generator/**`, generated page output, provider refresh/token access, accepted baseline, screenshot/source, threshold, promotion, stable mismatch-reduction, final broad Experiment 03 acceptance, or global improvement work.
- Success Criteria: focused implementation and tests exist, source-consumption evidence records metric movement, unsupported structures remain `unclassified`, protected scopes are unchanged, and OpenSpec/Fabric checks pass.
- Guardrails: preserve implementation-iteration mode and split downstream generator compilation, baseline-sync, promotion, visual evidence, and discovery-probe work into later changes.
- Boundary: `packages/design-understanding/**` plus GSD/OpenSpec/architecture evidence.

## Change Guardrails

- Do not edit `packages/project-generator/**`.
- Do not run Experiment 03 page generation or visual evidence workflows.
- Do not refresh provider/Figma source or require token access.
- Do not update accepted baselines, accepted screenshots, accepted generated source, or visual thresholds.
- Do not claim raster fallback reduction, mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.

## Tasks

### Task 1 — Characterize Current Source Understanding

- Read current `packages/design-understanding/src/**` semantic modules and tests.
- Inspect Experiment 03 Design IR/source-consumption evidence and baseline counts.
- Record starting counts for sections, fallback-backed sections, component recognition, text/action readiness, and `internal component semantics unavailable`.
- Output: initial section in `INTERNAL_COMPONENT_SEMANTICS.md`.

### Task 2 — Define And Test The Extraction Contract

- Add targeted failing tests for supported internal child extraction, unsupported/unclassified preservation, provenance/confidence/ambiguity, and no benchmark-specific keying.
- Contract facts should be additive and source-backed: internal group kind, text role, action role, asset/vector hint, layout intent, provenance, confidence, ambiguity, unresolved reason.
- Keep tests inside `packages/design-understanding/test/**`.

### Task 3 — Implement Focused Design-Understanding Seam

- Implement or extend focused modules under `packages/design-understanding/src/**`; do not dump broad logic into `index.ts`.
- Reuse existing source/Design IR child facts; do not add provider fetching.
- Preserve degraded fallback semantics and `unclassified` reasons when evidence is insufficient.
- Export the seam through existing package entrypoints only as needed.

### Task 4 — Refresh Source-Consumption Evidence

- Run source-consumption workflow or equivalent Design IR evidence path using existing Experiment 03 source artifacts only.
- Do not run page generation or visual evidence generation.
- Record movement in component recognition, text/action readiness, section semantic coverage, asset-vs-raster/internal component classification, and remaining `unclassified` findings.
- Update `INTERNAL_COMPONENT_SEMANTICS.md` and roadmap next candidate based on evidence.

### Task 5 — Verify And Complete Handoff

- Run targeted design-understanding tests.
- Run OpenSpec validation/status.
- Run Agent Fabric ready/doctor/generate/complete checks.
- Run `git diff --check`.
- Verify protected scopes: no `packages/project-generator/**`, generated app output, provider artifacts, baselines, screenshots/source, or thresholds changed by this phase.
- Write `VERIFICATION.md` and `SUMMARY.md` with allowed and forbidden claims, then complete handoff.

## Verification Commands

Run these in order or record why a command is not applicable:

1. `npm --prefix packages/design-understanding test`
2. `npm run workflow:experiment-03:consume-source`
3. `openspec validate extract-exp03-internal-component-semantics-for-fallback-sections --strict`
4. `openspec status --change extract-exp03-internal-component-semantics-for-fallback-sections`
5. `npx agent-fabric handoff ready --target . --change extract-exp03-internal-component-semantics-for-fallback-sections --phase extract-exp03-internal-component-semantics-for-fallback-sections --check`
6. `npx agent-fabric doctor --target .`
7. `npx agent-fabric generate --target . --runtime all --check`
8. `git diff --check`
9. `npx agent-fabric handoff complete --target . --change extract-exp03-internal-component-semantics-for-fallback-sections --phase extract-exp03-internal-component-semantics-for-fallback-sections --check`
10. `npx agent-fabric handoff complete --target . --change extract-exp03-internal-component-semantics-for-fallback-sections --phase extract-exp03-internal-component-semantics-for-fallback-sections --write`

## Expected Outputs

- `packages/design-understanding/src/internal-component-semantics.ts` or equivalent focused module.
- Updated `packages/design-understanding/src/index.ts` only for narrow wiring/export.
- Targeted tests under `packages/design-understanding/test/**`.
- Refreshed Experiment 03 Design IR/source-consumption evidence if required by implementation.
- `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/INTERNAL_COMPONENT_SEMANTICS.md`.
- `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/VERIFICATION.md`.
- `.planning/phases/extract-exp03-internal-component-semantics-for-fallback-sections/SUMMARY.md`.
- Updated `docs/architecture/project-generator-system-roadmap.md` with next candidate or no-selection.
- Updated OpenSpec tasks.

## Completion Criteria

- Characterize → Select → Contract → Implementation → Verification → Architecture Drift Check is reflected in evidence.
- Source-backed internal component semantics are extracted for covered fallback-backed sections.
- Unsupported cases remain `unclassified` with reasons.
- Tests and source-consumption evidence pass.
- Protected output/generator/baseline scopes remain unchanged by this phase.
- Handoff completion check/write passes; archive waits for explicit user intent.
