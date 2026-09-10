---
phase: add-experiment-03-section-visual-region-fallback
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase-generic-agent-workaround
source_change: openspec/changes/add-experiment-03-section-visual-region-fallback
handoff: .planning/phases/add-experiment-03-section-visual-region-fallback/OPEN_SPEC_HANDOFF.md
risk_class: high output-affecting generator capability implementation-iteration
review_status: pending
requirements:
  - experiment-03-synkra-design-system-multipage
  - figma-to-design-ir-generation-quality
user_setup:
  - If existing provider render artifacts cannot produce section-level visual-region assets, stop and ask the user to run the exact Figma-token command instead of using ad hoc network access.
files_modified:
  - packages/design-understanding/src/visual-region-fallback.ts
  - packages/design-understanding/src/index.ts
  - packages/design-understanding/test/design-ir-v0.test.ts
  - packages/project-generator/src/visual-region-fallback.ts
  - packages/project-generator/src/index.ts
  - packages/project-generator/test/nextjs-generator.test.ts
  - run-experiment-03-workflow.mjs
  - .planning/phases/add-experiment-03-section-visual-region-fallback/ISSUE_ANALYSIS.md
  - .planning/phases/add-experiment-03-section-visual-region-fallback/VISUAL_REGION_FALLBACK.md
  - .planning/phases/add-experiment-03-section-visual-region-fallback/VERIFICATION.md
  - .planning/phases/add-experiment-03-section-visual-region-fallback/SUMMARY.md
  - openspec/changes/add-experiment-03-section-visual-region-fallback/tasks.md
must_haves:
  truths:
    - The mode is implementation-iteration; no promotion-readiness, baseline-sync, or discovery-probe claims are allowed.
    - Visual-region fallback is degraded visual evidence, not semantic component recognition.
    - The fallback must be section-scoped and source-backed; full-page screenshot substitution is forbidden.
    - Existing generated behavior must remain fallback-compatible when no visual-region facts exist.
    - Fresh Experiment 03 visual evidence is required before handoff completion.
  artifacts:
    - VISUAL_REGION_FALLBACK.md records selected sections, provenance, fallback records, rejected alternatives, and unresolved unclassified semantics.
    - VERIFICATION.md records commands, tests, visual matrix, delta, source drift classification, and allowed/forbidden claims.
    - SUMMARY.md records implementation scope, outcome, limitations, and next safe action.
---

<objective>
Implement the selected bounded Experiment 03 section visual-region fallback seam so high-residual empty/sparse sections can render source-backed visual regions, then prove the output with full Experiment 03 visual evidence without claiming promotion, accepted baseline replacement, stable mismatch reduction, global generator improvement, or final Experiment 03 acceptance.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
@AGENTS.md
@.planning/STATE.md
@.planning/ROADMAP.md
@.planning/phases/add-experiment-03-section-visual-region-fallback/CONTEXT.md
@.planning/phases/add-experiment-03-section-visual-region-fallback/OPEN_SPEC_HANDOFF.md
@openspec/changes/add-experiment-03-section-visual-region-fallback/proposal.md
@openspec/changes/add-experiment-03-section-visual-region-fallback/design.md
@openspec/changes/add-experiment-03-section-visual-region-fallback/tasks.md
@openspec/changes/add-experiment-03-section-visual-region-fallback/specs/experiment-03-synkra-design-system-multipage/spec.md
@openspec/changes/add-experiment-03-section-visual-region-fallback/specs/figma-to-design-ir-generation-quality/spec.md
@.planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md
@examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
@examples/experiment-03-synkra/artifacts/design-ir/pages/
@examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/
@packages/design-understanding/src/index.ts
@packages/design-understanding/src/nested-content.ts
@packages/project-generator/src/index.ts
@packages/project-generator/src/nested-content.ts
@run-experiment-03-workflow.mjs
</execution_context>

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why: this phase may change Design IR enrichment and generated page output through a bounded visual-region fallback seam.
- Excluded modes: not `promotion-readiness` because behavior changes are allowed; not `baseline-sync` because accepted evidence must not change; not `discovery-probe` because the candidate was already selected by archived residual attribution.
- Allowed actions: add modular fallback data/renderer code, update Experiment 03 workflow evidence reporting, generate new ignored Experiment 03 artifacts, run full visual evidence, and record measured delta.
- Forbidden actions: full-page screenshot substitution, broad layout compiler rewrite, hard-coded experiment-node behavior in default generator output, accepted baseline writes, generator promotion, stable mismatch-reduction claims, and final Experiment 03 acceptance claims.
- Output-affecting: yes.
- Visual Diff Hard Gate: required for handoff completion; failed or missing visual evidence means the safe delivery point is `effect-evidence-required`, not `ready-to-archive`.

## OpenSpec Coverage

- Problem: Experiment 03 still has severe mismatch because many high-residual sections are empty or sparse after nested text recovery.
- Goals: add source-backed section visual-region fallback facts, render them deterministically in generated output, and record fresh 14-target visual evidence plus delta.
- Non-goals: pixel-perfect Experiment 03, full component recognition, full asset pipeline, full-page screenshot output, accepted baseline replacement, promotion, or stable mismatch claims.
- Success Criteria: selected fallback sections have provenance-rich visual-region records; generated output renders them only under degraded semantics; fresh full-matrix visual evidence and delta exist; accepted baselines remain unchanged; focused tests and workflow checks pass or fail closed with blockers.
- Guardrails: implementation-iteration only; Visual Diff Hard Gate is required; full-page screenshot substitution, broad generator rewrites, accepted baseline updates, promotion claims, stable mismatch-reduction claims, and final Experiment 03 acceptance claims are forbidden.
- Boundary: write scope is focused `packages/design-understanding/**`, `packages/project-generator/**`, `run-experiment-03-workflow.mjs`, active OpenSpec change artifacts, and active GSD phase artifacts; accepted baselines, accepted screenshots, provider credentials, and unrelated packages are protected.
- Specs: `experiment-03-synkra-design-system-multipage` adds bounded traceable fallback evidence; `figma-to-design-ir-generation-quality` adds degraded visual fallback preservation without semantic promotion.

## Execution Plan

### Step 1 — Characterize Evidence And Feasibility

<task id="01" type="auto">
<files>
- .planning/phases/attribute-experiment-03-residual-mismatch-after-nested-content/RESIDUAL_ATTRIBUTION.md
- examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
- examples/experiment-03-synkra/artifacts/design-ir/pages/*.json
- examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/metadata.json
- examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/*.png
- .planning/phases/add-experiment-03-section-visual-region-fallback/ISSUE_ANALYSIS.md
- .planning/phases/add-experiment-03-section-visual-region-fallback/VISUAL_REGION_FALLBACK.md
</files>
<action>
Read the archived attribution and current visual/source artifacts. Identify a minimal first set of high-residual empty/sparse sections with existing provider render assets or target screenshots that can support section-scoped fallback. Record current matrix, selected candidate criteria, rejected alternatives, unresolved unclassified semantics, and whether additional Figma-token export is required.
</action>
<verify>
`test -f .planning/phases/add-experiment-03-section-visual-region-fallback/ISSUE_ANALYSIS.md && test -f .planning/phases/add-experiment-03-section-visual-region-fallback/VISUAL_REGION_FALLBACK.md`
</verify>
<done>
The phase has explicit selected fallback candidates or a fail-closed blocker with exact user-run provider command.
</done>
</task>

### Step 2 — Contract Visual-Region Fallback Facts

<task id="02" type="auto">
<files>
- packages/design-understanding/src/visual-region-fallback.ts
- packages/design-understanding/src/index.ts
- packages/design-understanding/test/design-ir-v0.test.ts
- run-experiment-03-workflow.mjs
- .planning/phases/add-experiment-03-section-visual-region-fallback/VISUAL_REGION_FALLBACK.md
</files>
<action>
Add a focused Design IR-compatible visual-region fallback module. Define record shape with kind, source node/page/viewport, bounds, asset path/hash, confidence, fallback reason, degraded semantic status, and unclassified semantics. Wire it into Experiment 03 source consumption only where selected source-backed section evidence exists. Keep `index.ts` changes minimal and leave legacy Design IR unchanged when no fallback facts exist.
</action>
<verify>
`node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts`
</verify>
<done>
Design IR artifacts can carry explicit visual-region fallback records without treating them as semantic components.
</done>
</task>

### Step 3 — Compile Fallback Deterministically

<task id="03" type="auto">
<files>
- packages/project-generator/src/visual-region-fallback.ts
- packages/project-generator/src/index.ts
- packages/project-generator/test/nextjs-generator.test.ts
</files>
<action>
Add a focused project-generator fallback renderer that renders section-scoped visual-region assets only when explicit fallback facts exist and semantic content is absent or sparse. Preserve legacy section rendering for pages without fallback records. Avoid broad layout compiler rewrites and do not hard-code Experiment 03 node ids in generator defaults.
</action>
<verify>
`node --experimental-strip-types --test packages/project-generator/test/nextjs-generator.test.ts`
</verify>
<done>
Generated output can render fallback regions deterministically from Design IR facts and keeps legacy behavior for unaffected fixtures.
</done>
</task>

### Step 4 — Prove With Experiment 03 Visual Evidence

<task id="04" type="auto">
<files>
- run-experiment-03-workflow.mjs
- examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
- examples/experiment-03-synkra/artifacts/design-ir/pages/*.json
- examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generation-visual-evidence-report.json
- examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/generated-source-manifest.json
- examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/screenshots/*.png
- examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/diffs/*.png
- examples/experiment-03-synkra/artifacts/experiment-03-multipage-generation-visual-evidence/visual-diffs/*.json
- .planning/phases/add-experiment-03-section-visual-region-fallback/VERIFICATION.md
</files>
<action>
Run source consumption if fallback enrichment changed Design IR, then run full Experiment 03 visual evidence. Record command, timestamp, generated project root, target/generated screenshots, visual diff reports, thresholds, result, visual delta against prior blocked matrix, generated-source drift classification, and whether the hard gate passed or failed.
</action>
<verify>
`npm run workflow:experiment-03:consume-source` if Design IR enrichment changed, then `npm run workflow:experiment-03:generate-visual-evidence`
</verify>
<done>
All 14 configured page/viewport targets have fresh evidence, or the phase records an explicit fail-closed blocker. Passing visual threshold is required for handoff completion; otherwise report `effect-evidence-required`.
</done>
</task>

### Step 5 — Close Tasks, Drift, And Claim Boundaries

<task id="05" type="auto">
<files>
- openspec/changes/add-experiment-03-section-visual-region-fallback/tasks.md
- .planning/phases/add-experiment-03-section-visual-region-fallback/VERIFICATION.md
- .planning/phases/add-experiment-03-section-visual-region-fallback/SUMMARY.md
- .planning/ROADMAP.md
</files>
<action>
Mark OpenSpec tasks complete only when their evidence exists. Record architecture drift check, protected-scope check, accepted-baseline no-change check, allowed claims, forbidden claims, and next safe action. Update ROADMAP status only to the level supported by evidence.
</action>
<verify>
`npx openspec validate add-experiment-03-section-visual-region-fallback --strict && npx openspec validate --all --strict && npx agent-fabric doctor --target . && npx agent-fabric generate --target . --runtime all --check && git diff --check`
</verify>
<done>
The phase is either ready for `agent-fabric handoff complete --check` or explicitly stopped at `effect-evidence-required` / provider-command-required / split-required with no forbidden claims.
</done>
</task>

## Stop / Split Rules

- If only full-page screenshots can improve the page, stop and split; do not implement.
- If provider token access is required to export section regions, stop and give the user exact commands.
- If visual-region fallback hides semantic gaps, stop and redesign the contract.
- If unrelated semantic generated-source drift appears, stop and classify before claiming completion.
- If the work needs broad component recognition or layout compiler rewrite, split into a new change.

## Verification Commands

- `node --experimental-strip-types --test packages/design-understanding/test/design-ir-v0.test.ts packages/project-generator/test/nextjs-generator.test.ts`
- `npm run workflow:experiment-03:consume-source`
- `npm run workflow:experiment-03:generate-visual-evidence`
- `npx openspec validate add-experiment-03-section-visual-region-fallback --strict`
- `npx openspec validate --all --strict`
- `npx agent-fabric doctor --target .`
- `npx agent-fabric generate --target . --runtime all --check`
- `git diff --check`

## Completion Criteria

- Required OpenSpec tasks are checked only after evidence exists.
- Visual Diff Hard Gate is satisfied for handoff completion, or the phase reports the exact non-complete safe delivery point.
- No accepted baseline artifacts are changed.
- No stable mismatch reduction, generator promotion, global generator improvement, or final Experiment 03 acceptance claim is made.
