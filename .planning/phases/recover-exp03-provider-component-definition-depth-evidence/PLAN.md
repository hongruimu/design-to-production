---
phase: recover-exp03-provider-component-definition-depth-evidence
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/recover-exp03-provider-component-definition-depth-evidence
handoff: .planning/phases/recover-exp03-provider-component-definition-depth-evidence/OPEN_SPEC_HANDOFF.md
risk_class: medium provider-depth source-evidence implementation-iteration
review_status: reviewed
autonomous: true
requirements:
  - figma-api-source-baseline
  - figma-to-design-ir-generation-quality
user_setup:
  - If provider component-definition/direct-node-depth refresh requires Figma credentials, stop and ask the user to run the token-backed command from this plan.
files_modified:
  - packages/source-adapters/**
  - packages/design-understanding/**
  - examples/experiment-03-synkra/artifacts/** source-preparation/source-consumption evidence only
  - .planning/phases/recover-exp03-provider-component-definition-depth-evidence/**
  - openspec/changes/recover-exp03-provider-component-definition-depth-evidence/tasks.md
  - .planning/ROADMAP.md
must_haves:
  truths:
    - Work mode is implementation-iteration.
    - This change is upstream provider/source-understanding evidence only.
    - Do not modify packages/project-generator/**, generated app output, accepted baselines, screenshots/source baselines, or visual thresholds.
    - Do not generate pages or run visual evidence for this change.
    - Do not use screenshots or visual-region fallback as semantic source evidence.
    - Do not claim visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
    - If Figma token access is needed, provide an exact user-run command and stop until output is supplied.
  artifacts:
    - PROVIDER_DEPTH_EVIDENCE.md with before/after provider-depth recovery counts and blocker classifications
    - VERIFICATION.md with command evidence and protected-scope checks
    - SUMMARY.md with allowed and forbidden claims
    - OpenSpec tasks updated only after matching evidence exists
---

<objective>
Determine whether Figma provider component definitions or direct section node refresh can recover deeper source structure for Experiment 03 provider-blocked shallow instances and still-unavailable empty containers without changing generated output.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.planning/phases/recover-exp03-provider-component-definition-depth-evidence/CONTEXT.md
@.planning/phases/recover-exp03-provider-component-definition-depth-evidence/OPEN_SPEC_HANDOFF.md
</execution_context>

<context>
@openspec/changes/recover-exp03-provider-component-definition-depth-evidence/proposal.md
@openspec/changes/recover-exp03-provider-component-definition-depth-evidence/design.md
@openspec/changes/recover-exp03-provider-component-definition-depth-evidence/tasks.md
@openspec/changes/recover-exp03-provider-component-definition-depth-evidence/specs/figma-api-source-baseline/spec.md
@openspec/changes/recover-exp03-provider-component-definition-depth-evidence/specs/figma-to-design-ir-generation-quality/spec.md
@openspec/changes/archive/2026-09-22-recover-exp03-figma-instance-component-source-evidence/
@.planning/phases/recover-exp03-figma-instance-component-source-evidence/SOURCE_EVIDENCE_RECOVERY.md
@docs/architecture/source-adapters.md
@docs/architecture/design-understanding.md
@docs/architecture/design-ir.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/agent-workflow-issue-analysis-governance.md
@packages/source-adapters/src/index.ts
@packages/source-adapters/src/figma-instance-component-evidence.ts
@packages/design-understanding/src/index.ts
@packages/design-understanding/src/source-evidence-recovery.ts
@examples/experiment-03-synkra/experiment.json
@examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/figma-selected-nodes.json
@examples/experiment-03-synkra/artifacts/source-preparation-report.json
@examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
</context>

## OpenSpec Coverage

- Goals: recover or explicitly classify Figma provider component-definition/direct-node-depth evidence for provider-blocked and still-unavailable Experiment 03 families.
- Non-Goals: no `project-generator` changes, no generated pages, no screenshots, no visual diffs, no accepted baselines, no threshold changes, no provider-secret storage, and no visual improvement/fallback reduction/promotion claims.
- Success Criteria: provider depth evidence or blocker states are represented in source and Design IR/source-consumption evidence, before/after counts are recorded, tests/checks pass, and protected scopes remain unchanged.
- Guardrails: Visual Diff Hard Gate is not applicable because output cannot change; any downstream output-affecting change must independently pass visual/semantic/fallback gates.
- Boundary: `packages/source-adapters/**` and `packages/design-understanding/**` plus Experiment 03 source-preparation/source-consumption evidence and GSD/OpenSpec records.

## Work Mode Declaration

- Mode: `implementation-iteration`.
- Why this mode applies: the phase implements a bounded provider/source-understanding evidence seam needed before later downstream generator work.
- Why other modes are excluded: it does not evaluate promotion readiness, does not update accepted baselines, and does not run isolated candidate-ranking probes.
- Allowed actions: inspect existing Figma artifacts, add focused provider-depth/source-understanding modules, add tests, reuse or request token-backed Experiment 03 provider/source-consumption workflows, write GSD evidence, and update OpenSpec task status after evidence exists.
- Forbidden actions: modify `packages/project-generator/**`, generated apps, accepted baselines, visual evidence artifacts, screenshots/source baselines, thresholds, provider secrets, or default generator behavior.
- Required evidence gates: provider depth evidence report, Design IR source-consumption report, targeted package tests, protected-scope diff checks, OpenSpec validation/status, Agent Fabric doctor/generate, handoff ready/complete checks, and `git diff --check`.
- Allowed claims: provider-backed depth evidence recovered for covered families, or blockers classified with provenance.
- Forbidden claims: visual mismatch improvement, raster fallback reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, stable mismatch reduction, or global generator improvement.
- Stop/split conditions: Figma token/API access is required; recovered provider data is unavailable; scope pressure reaches `project-generator`; visual/page evidence becomes necessary; broad Design IR contract rewrite is required.

## Execution Plan

### Step 1 — Characterize Current Provider Depth Gaps

- Read prior recovery evidence and Experiment 03 source-consumption artifacts.
- Inventory provider-blocked shallow instances and still-unavailable empty containers by family.
- Identify component references, component properties, possible component-definition ids, direct node ids, and provider fields in current artifacts.
- Record whether existing artifacts are enough or token-backed provider refresh is required.

### Step 2 — Select Recovery Seam

- Prefer existing node-tree evidence if usable provider depth is already present.
- If not, add the smallest source-adapter/design-understanding seam to represent component-definition/direct-node-depth recovery and blocker states.
- Reject downstream generator compile, visual-only inference, broad layout compiler rewrite, baseline sync, promotion, and discovery probe.
- Stop and provide exact user-run token command if provider access is required for evidence.

### Step 3 — Contract Provider Depth Evidence

- Define provider depth evidence fields: recovery method, recovered children, component references, component definitions, direct-node refresh status, provider blockers, provenance, confidence, unsupported evidence, and unrecoverable gaps.
- Define Design IR/source-consumption evidence fields for family-level depth recovery status and counts.
- Preserve backward compatibility and avoid growing package `index.ts` with broad logic.

### Step 4 — Implement Source/Understanding Seam Or Stop For Token

- Implement focused modules under `packages/source-adapters/**` and/or `packages/design-understanding/**` only.
- Add targeted tests for component-definition-backed evidence, direct-node-refresh evidence, provider-access-required blockers, provider-response blockers, secret-safe metadata, and Design IR consumption.
- Refresh source/source-consumption evidence only when artifacts are available or after user-run provider output is supplied.
- Do not touch generated app output, screenshots, accepted baselines, visual thresholds, or `packages/project-generator/**`.

### Step 5 — Prove And Handoff

- Run targeted package tests.
- Run permitted Experiment 03 source evidence workflow or stop with token command.
- Record before/after counts and blocker classifications in `PROVIDER_DEPTH_EVIDENCE.md`, `VERIFICATION.md`, and `SUMMARY.md`.
- Run protected-scope checks proving no forbidden files changed.
- Run `openspec validate recover-exp03-provider-component-definition-depth-evidence --strict`, `openspec status --change recover-exp03-provider-component-definition-depth-evidence`, `agent-fabric doctor --target .`, `agent-fabric generate --target . --runtime all --check`, `git diff --check`, and handoff ready/complete checks.

## User-Run Figma Command If Needed

```bash
read -s FIGMA_ACCESS_TOKEN
export FIGMA_ACCESS_TOKEN
curl -sS -o /tmp/exp03-component-definitions.json -w "component-definitions HTTP %{http_code}\n" -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" "https://api.figma.com/v1/files/lWYesJuHnpRld8N0z9d1jq/nodes?ids=14868%3A3118,15029%3A5025,14833%3A4175,14866%3A395,14921%3A4187,15346%3A35108,15346%3A35022,15023%3A11904,15346%3A37417,15346%3A36861" > /tmp/exp03-component-definitions.http
curl -sS -o /tmp/exp03-direct-section-depth.json -w "direct-sections HTTP %{http_code}\n" -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" "https://api.figma.com/v1/files/lWYesJuHnpRld8N0z9d1jq/nodes?ids=14829%3A2998,14791%3A1724,14892%3A3539,15030%3A6186,15067%3A17065,15067%3A17388,15067%3A17182,15346%3A30072,15346%3A30304,15346%3A38084" > /tmp/exp03-direct-section-depth.http
unset FIGMA_ACCESS_TOKEN
```

After running it, provide:

```bash
cat /tmp/exp03-component-definitions.http
cat /tmp/exp03-direct-section-depth.http
node -e "const fs=require('fs'); for (const p of ['/tmp/exp03-component-definitions.json','/tmp/exp03-direct-section-depth.json']) { const j=JSON.parse(fs.readFileSync(p,'utf8')); console.log(p, Object.fromEntries(Object.entries(j.nodes||{}).map(([id,v])=>[id,{name:v.document?.name,type:v.document?.type,children:v.document?.children?.length||0,componentId:v.document?.componentId||null}]))); }"
```

## Review Notes

- This plan intentionally advances provider/source evidence before another output-affecting generator change.
- Passing this phase can make a later generator slice safer, but cannot prove generated page quality improved because generated output is out of scope.
