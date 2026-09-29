---
phase: recover-exp03-figma-instance-component-source-evidence
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/recover-exp03-figma-instance-component-source-evidence
handoff: .planning/phases/recover-exp03-figma-instance-component-source-evidence/OPEN_SPEC_HANDOFF.md
risk_class: medium source-evidence source-understanding implementation-iteration
review_status: reviewed
autonomous: true
requirements:
  - figma-api-source-baseline
  - figma-to-design-ir-generation-quality
user_setup:
  - If provider refresh requires Figma credentials, stop and ask the user to run the token-backed command from the plan.
files_modified:
  - packages/source-adapters/**
  - packages/design-understanding/**
  - examples/experiment-03-synkra/artifacts/** source-preparation/source-consumption evidence only
  - .planning/phases/recover-exp03-figma-instance-component-source-evidence/**
  - openspec/changes/recover-exp03-figma-instance-component-source-evidence/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - Work mode is implementation-iteration.
    - This change recovers or preserves Figma instance/component source evidence and Design IR consumption evidence only.
    - Do not modify packages/project-generator/**, generated app output, accepted baselines, screenshots/source baselines, or visual thresholds.
    - Do not generate pages or run visual evidence for this change.
    - Do not claim visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
    - If Figma token access is needed, provide an exact user-run command and stop until output is supplied.
  artifacts:
    - SOURCE_EVIDENCE_RECOVERY.md with before/after source evidence counts and blocker classifications
    - VERIFICATION.md with package/source evidence checks and protected-scope evidence
    - SUMMARY.md with allowed and forbidden claims
    - OpenSpec tasks updated only after matching evidence exists
---

<objective>
Recover or preserve deeper Experiment 03 Figma instance/component source evidence for Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks, then surface that recovery in Design IR/source-consumption evidence without changing generated output.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.planning/phases/recover-exp03-figma-instance-component-source-evidence/CONTEXT.md
@.planning/phases/recover-exp03-figma-instance-component-source-evidence/OPEN_SPEC_HANDOFF.md
</execution_context>

<context>
@openspec/changes/recover-exp03-figma-instance-component-source-evidence/proposal.md
@openspec/changes/recover-exp03-figma-instance-component-source-evidence/design.md
@openspec/changes/recover-exp03-figma-instance-component-source-evidence/tasks.md
@openspec/changes/recover-exp03-figma-instance-component-source-evidence/specs/figma-api-source-baseline/spec.md
@openspec/changes/recover-exp03-figma-instance-component-source-evidence/specs/figma-to-design-ir-generation-quality/spec.md
@openspec/changes/archive/2026-09-21-assess-exp03-internal-component-semantics-impact-and-next-slice/
@docs/architecture/source-adapters.md
@docs/architecture/design-understanding.md
@docs/architecture/design-ir.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/agent-workflow-issue-analysis-governance.md
@packages/source-adapters/src/index.ts
@packages/source-adapters/src/figma-source-completeness.ts
@packages/source-adapters/src/figma-source-metadata.ts
@packages/design-understanding/src/index.ts
@packages/design-understanding/src/internal-component-semantics.ts
@packages/design-understanding/src/nested-content.ts
@examples/experiment-03-synkra/experiment.json
@examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json
@examples/experiment-03-synkra/artifacts/source-preparation-report.json
@examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
</context>

## OpenSpec Coverage

- Goals: recover or preserve deeper source-backed instance/component evidence for high-value Experiment 03 sections and expose recovery status through source-preparation/source-consumption evidence.
- Non-Goals: no `project-generator` changes, no generated pages, no screenshots, no visual diffs, no accepted baselines, no threshold changes, no provider-secret storage, and no visual improvement/fallback reduction/promotion claims.
- Success Criteria: recovered/blocked evidence is classified with provenance, Design IR consumption reports family-level recovery counts, before/after gaps are recorded, tests/checks pass, and protected scopes remain unchanged.
- Guardrails: Visual Diff Hard Gate is explicitly not applicable because this is non-output work; any downstream output-affecting change must independently pass visual/semantic/fallback gates.
- Boundary: `packages/source-adapters/**` and `packages/design-understanding/**` plus Experiment 03 source-preparation/source-consumption evidence and GSD/OpenSpec records.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why this mode applies: the phase implements a bounded upstream source-evidence/source-understanding seam needed before a later downstream generator slice.
- Why other modes are excluded: it does not evaluate promotion readiness, does not update accepted baselines, and does not run discovery probes or candidate-ranking interventions.
- Allowed actions: inspect existing Figma artifacts, add focused source-adapter/design-understanding modules, add tests, reuse or request token-backed Experiment 03 provider/source-consumption workflows, write GSD evidence, and update OpenSpec task status after evidence exists.
- Forbidden actions: modify `packages/project-generator/**`, generated apps, accepted baselines, visual evidence artifacts, screenshots/source baselines, thresholds, provider secrets, or default generator behavior.
- Required evidence gates: source evidence recovery report, Design IR source-consumption report, targeted package tests, protected-scope diff checks, OpenSpec validation/status, Agent Fabric doctor/generate, handoff ready/complete checks, and `git diff --check`.
- Allowed claims: source evidence recovered/preserved for covered sections, or blockers classified with provenance.
- Forbidden claims: visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
- Stop/split conditions: Figma token/API access is required; recovered provider data is unavailable; implementation pressure reaches `project-generator`; visual/page evidence becomes necessary; broad Design IR contract rewrite is required.

## Execution Plan

### Step 1 — Characterize Current Source Evidence

- Inventory Experiment 03 page nodes and section families: Header, Footer, Hero, Feature, CTA, FAQ, and repeated content blocks.
- Count child-bearing versus shallow/empty sections, component references, component properties, component definitions, recovered text/action facts, asset/component facts, provider-blocked sections, and remaining `unclassified` findings.
- Identify whether current artifacts already contain recoverable instance children or component-property evidence, versus cases that require token-backed provider refresh/additional API calls.
- Write initial findings into `SOURCE_EVIDENCE_RECOVERY.md`.

### Step 2 — Select The Smallest Recovery Seam

- Prefer preserving provider-returned evidence already present in `figma-selected-nodes.json` before adding provider calls.
- If existing artifacts lack necessary data, define the smallest source-adapter API recovery path and stop for the user-run Figma token command before provider access.
- Keep rejected alternatives explicit: generator compile, visual-only inference, broad layout compiler rewrite, baseline sync, promotion, and discovery probe.

### Step 3 — Contract Source And Design IR Evidence

- Define source recovery fields for component references, component properties, recovered children, component definition status, provider blockers, provenance, confidence, and unsupported evidence.
- Define Design IR/source-consumption fields for family-level recovery status and counts while preserving backward compatibility.
- Keep new TS logic in focused modules rather than expanding broad `index.ts` logic.

### Step 4 — Implement Source/Understanding Seam

- Implement focused modules under `packages/source-adapters/**` and/or `packages/design-understanding/**` only.
- Add targeted tests covering recovered component evidence, blocked provider evidence, secret-safe metadata, backward compatibility, and Design IR consumption.
- Refresh Experiment 03 source-preparation/source-consumption evidence only when source artifacts are available or after the user provides token-backed command output.
- Do not touch generated app output, screenshots, accepted baselines, visual thresholds, or `packages/project-generator/**`.

### Step 5 — Prove And Handoff

- Run targeted package tests for changed modules.
- Run permitted Experiment 03 source evidence workflow (`workflow:experiment-03:consume-source` or token-backed provider refresh supplied by user when needed).
- Record before/after counts and blocker classifications in `SOURCE_EVIDENCE_RECOVERY.md`, `VERIFICATION.md`, and `SUMMARY.md`.
- Run protected-scope checks proving no forbidden files changed.
- Run `openspec validate recover-exp03-figma-instance-component-source-evidence --strict`, `openspec status --change recover-exp03-figma-instance-component-source-evidence`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, `git diff --check`, and handoff ready/complete checks.

## User-Run Figma Command If Needed

```bash
read -s FIGMA_ACCESS_TOKEN
export FIGMA_ACCESS_TOKEN
EXPERIMENT_03_RUN_ID=recover-instance-source-user npm run workflow:experiment-03:provider-refresh > /tmp/exp03-provider-refresh.log 2>&1
echo $? > /tmp/exp03-provider-refresh.exit
unset FIGMA_ACCESS_TOKEN
```

After running it, provide:

```bash
cat /tmp/exp03-provider-refresh.exit
tail -120 /tmp/exp03-provider-refresh.log
```

## Review Notes

- This plan intentionally advances source understanding before another output-affecting generator change.
- Passing this phase can make a later generator slice safer, but it cannot prove generated page quality improved because generated output is out of scope.
