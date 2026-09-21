---
phase: assess-exp03-fallback-retirement-impact-and-next-slice
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice
handoff: .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/OPEN_SPEC_HANDOFF.md
risk_class: medium
review_status: ready
work_mode: promotion-readiness
depends_on:
  - archive/2026-09-20-retire-exp03-announcement-cookie-banner-raster-fallback
files_modified:
  - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md
  - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/VERIFICATION.md
  - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/SUMMARY.md
  - docs/architecture/project-generator-system-roadmap.md
  - .planning/ROADMAP.md
  - openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/tasks.md
autonomous: true
requirements:
  - generator-capability-selection
user_setup: []
estimate:
  tokens: 22000
  raw_tokens: 22000
  tasks: 3
  confidence: high
must_haves:
  truths:
    - Work mode is promotion-readiness per D-GOV-01; implementation-iteration, baseline-sync, and discovery-probe work are excluded.
    - The assessment consumes archived fallback-retirement evidence from D-GOV-02 and preserves provisional status per D-GOV-03.
    - The selected output is exactly one next safe slice, no-selection, or more-evidence-required per D-GOV-04 through D-GOV-06.
    - No packages/**, generated output, provider artifacts, accepted baselines, screenshots/source, or thresholds are edited by this phase per D-GOV-08.
    - The repository may contain pre-existing uncommitted package/example changes from earlier phases; protected-scope verification must distinguish pre-existing dirty state from this phase's planned write scope.
    - The assessment records required promotion evidence boundaries per D-GOV-09 without claiming promotion.
  artifacts:
    - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md
    - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/VERIFICATION.md
    - .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/SUMMARY.md
    - docs/architecture/project-generator-system-roadmap.md
  key_links:
    - Prior phase evidence shows 7 retired desktop-width sections, 96 remaining visual-region-fallback nodes, 14/14 visual targets passed, and max mismatch 0.007827812643958012.
    - Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift, and architecture drift remain separate evidence gates.
    - OpenSpec owns durable requirements; GSD owns execution evidence and summary.
---

# PLAN: assess-exp03-fallback-retirement-impact-and-next-slice

## Phase Metadata

- OpenSpec change: `assess-exp03-fallback-retirement-impact-and-next-slice`
- Work mode: `promotion-readiness`
- Business-code scope: none; `packages/**` edits are forbidden by this phase.
- Output-affecting: no.
- Visual Diff Hard Gate: not required because this phase must not regenerate output; archived evidence must be summarized and inconsistencies must block selection.
- Completion target: bounded assessment plus next-slice decision, not implementation or promotion.

## Required Inputs

- `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/CONTEXT.md`
- `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/OPEN_SPEC_HANDOFF.md`
- `openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/proposal.md`
- `openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/design.md`
- `openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/tasks.md`
- `openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/specs/generator-capability-selection/spec.md`
- `docs/architecture/project-generator-system-roadmap.md`
- `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/RETIRE_FALLBACK_IMPLEMENTATION.md`
- `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/VERIFICATION.md`
- `.planning/phases/retire-exp03-announcement-cookie-banner-raster-fallback/SUMMARY.md`
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json`
- `examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json`

## Source Audit

- GOAL: assess archived fallback-retirement impact and select the next safe semantic-generation slice, no-selection, or more-evidence-required.
- REQ: `generator-capability-selection` requires post-raster-retirement counts, fallback ratio movement, mobile visual-risk, gate status, source drift, blocker classification, and exact decision output.
- RESEARCH: `docs/architecture/project-generator-system-roadmap.md` identifies this phase as the current safe candidate and forbids promotion, baseline replacement, stable mismatch reduction, final broad acceptance, and global improvement claims.
- CONTEXT: D-GOV-01 through D-GOV-09 are covered by the tasks below; D-GOV-08 protected scopes are hard blockers for new edits by this phase.

## OpenSpec Coverage

- Goals: assess fallback-retirement impact, classify residual blockers, and select exactly one next safe semantic-generation slice or `no-selection` / `more-evidence-required`.
- Non-Goals: no `packages/**`, generated-output, provider-artifact, accepted-baseline, screenshot/source, threshold, promotion, stable mismatch-reduction, final broad Experiment 03 acceptance, or global generator-improvement work.
- Success Criteria: assessment evidence exists, residual blockers are classified, next candidate is explicit or no-selection/more-evidence-required is recorded, roadmap is current, OpenSpec/Fabric checks pass.
- Guardrails: preserve `promotion-readiness` mode and split implementation, baseline-sync, and discovery-probe work into separate future changes.
- Boundary: planning/docs/GSD evidence only.

## Change Guardrails

- Do not edit `packages/**`.
- Do not run Experiment 03 generation workflows.
- Do not update accepted baselines, accepted screenshots, accepted generated source, provider artifacts, or thresholds.
- Do not claim promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, or universal semantic generation quality.
- If evidence is insufficient to select a safe next slice, record `no-selection` or `more-evidence-required` instead of forcing a candidate.

## Tasks

<task type="auto">
  <name>Task 1: Characterize archived fallback-retirement evidence</name>
  <files>.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md</files>
  <action>Read all Required Inputs. In the assessment, record work mode `promotion-readiness` per D-GOV-01, source decision `retire-exp03-announcement-cookie-banner-raster-fallback` per D-GOV-02, provisional status per D-GOV-03, and the exact prior evidence baseline: 7 retired desktop-width announcement/cookie/banner-like sections, 96 remaining `visual-region-fallback` nodes, 14/14 visual targets passed, max mismatch `0.007827812643958012`, generated-source drift classification, no baseline mutation, and no promotion/stable-mismatch/baseline/final-acceptance/global-improvement claim. Classify mobile/small-width visual risk, internal component semantics unavailable, unsupported layout/style semantics, remaining fallback-backed sections, and any high-impact `unclassified` findings per D-GOV-05 and D-GOV-06.</action>
  <verify>
    <automated>test -f .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md</automated>
    <automated>rg -n "promotion-readiness|7 retired|96 remaining|14/14|0\\.007827812643958012|mobile|internal component semantics unavailable|unclassified|Forbidden Claims" .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md</automated>
  </verify>
  <done>The assessment records inputs, baseline metrics, gate interpretation, generated-source drift, residual blockers, and allowed/forbidden claims without changing protected outputs.</done>
</task>

<task type="auto">
  <name>Task 2: Select and contract the next safe slice</name>
  <files>.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md, docs/architecture/project-generator-system-roadmap.md, .planning/ROADMAP.md, openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/tasks.md</files>
  <action>In the assessment, score candidate outcomes per D-GOV-04 and D-GOV-06: mobile announcement fallback retirement, internal component semantics extraction/compilation, unsupported layout/style semantic reconstruction, upstream source-understanding enrichment, governed discovery probe, baseline-sync, no-selection, and more-evidence-required. Select exactly one next safe slice or record `no-selection` / `more-evidence-required`; include rejected alternatives, required Design IR/source facts, generator seam expectations, legacy fallback expectations, evidence gates, stop/split conditions, allowed claims per D-GOV-07, forbidden claims per D-GOV-08, and promotion evidence boundaries per D-GOV-09. Update `docs/architecture/project-generator-system-roadmap.md` so `Next OpenSpec Candidate` no longer points at this assessment and instead reflects the selected outcome. Update only this phase line in `.planning/ROADMAP.md` when completion evidence exists. Mark OpenSpec task checkboxes only after matching evidence is present.</action>
  <verify>
    <automated>openspec validate assess-exp03-fallback-retirement-impact-and-next-slice --strict</automated>
    <automated>openspec status --change assess-exp03-fallback-retirement-impact-and-next-slice</automated>
    <automated>rg -n "Next OpenSpec Candidate|no-selection|more-evidence-required|selected|Forbidden Claims|Visual Diff Hard Gate|Semantic Coverage Gate|Raster Fallback Budget" docs/architecture/project-generator-system-roadmap.md .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md</automated>
  </verify>
  <done>The next action is explicit and contracted, roadmap state is current, OpenSpec validates, and implementation/promotion/baseline claims remain separated.</done>
</task>

<task type="auto">
  <name>Task 3: Verify, record summary, and check architecture drift</name>
  <files>.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/VERIFICATION.md, .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/SUMMARY.md, openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/tasks.md</files>
  <action>Write `VERIFICATION.md` with exact command output summaries, protected-scope evidence, allowed/forbidden claims, Visual Diff Hard Gate status, Semantic Coverage Gate status, Raster Fallback Budget status, and Architecture Drift Check. Write `SUMMARY.md` with inputs consumed, final decision, selected/rejected candidates, files changed, validation results, and next safe delivery point. Confirm this phase touched only planned files, then run handoff ready/complete checks and write handoff completion only after evidence is complete.</action>
  <verify>
    <automated>git diff --name-only -- .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice docs/architecture/project-generator-system-roadmap.md .planning/ROADMAP.md openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice</automated>
    <automated>git diff --check</automated>
    <automated>npx agent-fabric handoff ready --target . --change assess-exp03-fallback-retirement-impact-and-next-slice --phase assess-exp03-fallback-retirement-impact-and-next-slice --check</automated>
    <automated>npx agent-fabric doctor --target .</automated>
    <automated>npx agent-fabric generate --target . --runtime all --check</automated>
    <automated>npx agent-fabric handoff complete --target . --change assess-exp03-fallback-retirement-impact-and-next-slice --phase assess-exp03-fallback-retirement-impact-and-next-slice --check</automated>
    <automated>npx agent-fabric handoff complete --target . --change assess-exp03-fallback-retirement-impact-and-next-slice --phase assess-exp03-fallback-retirement-impact-and-next-slice --write</automated>
  </verify>
  <done>`VERIFICATION.md` and `SUMMARY.md` exist, planned-file diff is understood, Fabric/OpenSpec checks pass, and the phase reports ready-to-archive without archiving automatically.</done>
</task>

## Verification Commands

Run these in order:

1. `openspec validate assess-exp03-fallback-retirement-impact-and-next-slice --strict`
2. `openspec status --change assess-exp03-fallback-retirement-impact-and-next-slice`
3. `git diff --name-only -- .planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice docs/architecture/project-generator-system-roadmap.md .planning/ROADMAP.md openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice`
4. `git diff --check`
5. `npx agent-fabric handoff ready --target . --change assess-exp03-fallback-retirement-impact-and-next-slice --phase assess-exp03-fallback-retirement-impact-and-next-slice --check`
6. `npx agent-fabric doctor --target .`
7. `npx agent-fabric generate --target . --runtime all --check`
8. `npx agent-fabric handoff complete --target . --change assess-exp03-fallback-retirement-impact-and-next-slice --phase assess-exp03-fallback-retirement-impact-and-next-slice --check`
9. `npx agent-fabric handoff complete --target . --change assess-exp03-fallback-retirement-impact-and-next-slice --phase assess-exp03-fallback-retirement-impact-and-next-slice --write`

## Architecture Drift Check

- Confirm `docs/architecture/project-generator-system-roadmap.md` does not keep this phase as `Next OpenSpec Candidate` after completion.
- Confirm `openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/specs/generator-capability-selection/spec.md`, the assessment, `VERIFICATION.md`, `SUMMARY.md`, and roadmap update agree on the final decision.
- Confirm Visual Diff Hard Gate, Semantic Coverage Gate, Raster Fallback Budget, generated-source drift, and claim boundaries are not bypassed by archived visual similarity.
- Confirm no runtime instruction regeneration drift remains after `npx agent-fabric generate --target . --runtime all --check`.

## Expected Outputs

- `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/FALLBACK_RETIREMENT_IMPACT_ASSESSMENT.md`
- `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/VERIFICATION.md`
- `.planning/phases/assess-exp03-fallback-retirement-impact-and-next-slice/SUMMARY.md`
- Updated `docs/architecture/project-generator-system-roadmap.md`
- Updated `.planning/ROADMAP.md`
- Updated `openspec/changes/assess-exp03-fallback-retirement-impact-and-next-slice/tasks.md`

## Completion Criteria

- Characterize → Select → Contract → Implementation → Verification → Architecture Drift Check is recorded in the assessment and evidence files.
- The phase selects exactly one next safe slice or records `no-selection` / `more-evidence-required`.
- No `packages/**`, generated output, provider artifacts, accepted baselines, screenshots/source, or thresholds are modified by this phase.
- Allowed claims are limited to bounded assessment and next-slice decision.
- Forbidden claims remain forbidden: package implementation, generated-output change, promotion, stable mismatch reduction, accepted baseline replacement, final broad Experiment 03 acceptance, global generator improvement, and broad semantic generation success.
- Handoff completion check/write passes; archive waits for explicit user intent.
