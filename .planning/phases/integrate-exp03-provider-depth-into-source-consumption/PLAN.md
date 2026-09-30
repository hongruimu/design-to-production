---
phase: integrate-exp03-provider-depth-into-source-consumption
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/integrate-exp03-provider-depth-into-source-consumption
handoff: .planning/phases/integrate-exp03-provider-depth-into-source-consumption/OPEN_SPEC_HANDOFF.md
risk_class: medium provider-depth source-consumption implementation-iteration
review_status: ready-for-execution
autonomous: true
work_mode: implementation-iteration
requirements:
  - figma-api-source-baseline
  - figma-to-design-ir-generation-quality
  - generator-capability-selection
user_setup:
  - If token-backed provider-depth artifacts are missing, stale, invalid, or insufficient, stop and ask the user to run the secret-safe Figma commands in this plan.
files_modified:
  - packages/source-adapters/src/figma-provider-depth-evidence.ts
  - packages/source-adapters/src/index.ts
  - packages/source-adapters/test/figma-provider-depth-evidence.test.ts
  - packages/design-understanding/src/provider-depth-recovery.ts
  - packages/design-understanding/src/index.ts
  - packages/design-understanding/test/provider-depth-recovery.test.ts
  - packages/design-understanding/test/semantic-section-evidence.test.ts
  - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
  - examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json
  - .planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md
  - .planning/phases/integrate-exp03-provider-depth-into-source-consumption/VERIFICATION.md
  - .planning/phases/integrate-exp03-provider-depth-into-source-consumption/SUMMARY.md
  - docs/architecture/project-generator-system-roadmap.md
must_haves:
  truths:
    - Work mode is `implementation-iteration` per D-GOV-01 and D-GOV-04.
    - This is a small Experiment 03 decision milestone, not a generic framework project, per D-GOV-05.
    - Provider-depth artifacts are consumed by source-preparation/source-consumption and reported with before/after source-depth metrics per D-GOV-07.
    - The phase ends with exactly one selected decision, and only one, from `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.
    - The selected decision gates downstream `project-generator` work; no generator implementation begins in this phase.
    - Visual-region fallback remains degraded evidence and is never counted as source-backed semantic evidence.
    - No `packages/project-generator/**`, generated app output, screenshots, accepted baselines, or visual thresholds are edited.
    - No claim is made that generated output changed, raster fallback reduced, visual mismatch improved, stable mismatch reduction occurred, promotion happened, accepted baselines were replaced, Experiment 03 broadly passed, or the global generator improved per D-GOV-08.
  artifacts:
    - Source-adapter provider-depth evidence contract and tests represent provenance, blocker reasons, and secret-safe artifact references.
    - Design-understanding source-consumption contract and tests represent provider-depth-backed metrics, family readiness, and decision outcomes.
    - Refreshed Experiment 03 source-consumption evidence or a first-class `provider-data-required` blocker exists.
    - `PROVIDER_DEPTH_CONSUMPTION_DECISION.md` records exactly one final decision with evidence and rationale.
    - `VERIFICATION.md` records command evidence, protected-scope checks, architecture drift checks, and allowed/forbidden claims.
    - `SUMMARY.md` records the safe delivery point and next action implied by the decision.
  key_links:
    - `.planning/phases/recover-exp03-provider-component-definition-depth-evidence/provider-depth-summary.json` -> source-adapter provider-depth evidence contract.
    - Source-adapter provider-depth summaries -> Design IR/source-consumption metrics and blocker classification.
    - Source-consumption report -> final decision report -> `docs/architecture/project-generator-system-roadmap.md` next candidate summary.
---

<objective>
Integrate recovered Experiment 03 provider-depth evidence into source-preparation/source-consumption evidence, then make one governed downstream decision: `go-generator-slice`, `no-go-current-route`, or `provider-data-required`.

Purpose: decide whether recovered Figma provider depth materially improves source-backed semantic Design IR evidence enough to select a bounded downstream generator slice, without editing generator behavior or generated output.

Output: source-adapter and design-understanding provider-depth consumption support, refreshed source-consumption evidence or provider-data blocker evidence, `PROVIDER_DEPTH_CONSUMPTION_DECISION.md`, `VERIFICATION.md`, `SUMMARY.md`, and a roadmap decision summary.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/skills/superpowers-executing-plans/SKILL.md
@.planning/phases/integrate-exp03-provider-depth-into-source-consumption/CONTEXT.md
@.planning/phases/integrate-exp03-provider-depth-into-source-consumption/OPEN_SPEC_HANDOFF.md
</execution_context>

<context>
@openspec/changes/integrate-exp03-provider-depth-into-source-consumption/proposal.md
@openspec/changes/integrate-exp03-provider-depth-into-source-consumption/design.md
@openspec/changes/integrate-exp03-provider-depth-into-source-consumption/tasks.md
@openspec/changes/integrate-exp03-provider-depth-into-source-consumption/specs/figma-api-source-baseline/spec.md
@openspec/changes/integrate-exp03-provider-depth-into-source-consumption/specs/figma-to-design-ir-generation-quality/spec.md
@openspec/changes/integrate-exp03-provider-depth-into-source-consumption/specs/generator-capability-selection/spec.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@.planning/STATE.md
@.planning/ROADMAP.md
@.planning/phases/recover-exp03-provider-component-definition-depth-evidence/PROVIDER_DEPTH_EVIDENCE.md
@.planning/phases/recover-exp03-provider-component-definition-depth-evidence/provider-depth-summary.json
@packages/source-adapters/src/figma-provider-depth-evidence.ts
@packages/source-adapters/src/index.ts
@packages/source-adapters/test/figma-provider-depth-evidence.test.ts
@packages/design-understanding/src/provider-depth-recovery.ts
@packages/design-understanding/src/index.ts
@packages/design-understanding/test/provider-depth-recovery.test.ts
@packages/design-understanding/test/semantic-section-evidence.test.ts
@run-experiment-03-workflow.mjs
</context>

## Project Boundary

- Confirmed project: `design-to-production`.
- Current plan write scope: only `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/PLAN.md`.
- Execution scope: `packages/source-adapters/**`, `packages/design-understanding/**`, Experiment 03 source-consumption evidence, GSD phase evidence, and a roadmap decision summary only.
- Protected scope: `packages/project-generator/**`, generated app output, screenshots, accepted baselines, visual thresholds, provider secrets, and large raw provider JSON.

## Governance Classification

- Mode: `implementation-iteration` per D-GOV-01 and OpenSpec proposal.
- Why this mode applies: this phase implements a bounded upstream source-adapter/design-understanding consumption seam before downstream generator work can be selected.
- Why `promotion-readiness` is excluded: this phase does not evaluate promotion of a completed generator capability.
- Why `baseline-sync` is excluded: this phase does not replace accepted baselines, screenshots, generated source, or thresholds.
- Why `discovery-probe` is excluded: this phase uses archived provider-depth evidence and deterministic source-consumption evidence; it is not ranking isolated generator candidates.
- Allowed actions: consume archived provider-depth summary and user-supplied provider-depth artifacts, add focused source-adapter/design-understanding contracts and tests, refresh Experiment 03 source-consumption evidence, write GSD decision evidence, and update the roadmap decision summary.
- Forbidden actions: edit `packages/project-generator/**`, generate pages, mutate generated app output, update accepted baselines, mutate screenshots, relax thresholds, store provider secrets, commit large raw provider JSON without explicit approval, or treat fallback screenshots as semantic source facts.
- Output-affecting status: no.
- Visual Diff Hard Gate: not required for this phase because generated app output is protected; any later generator slice must satisfy the Visual Diff Hard Gate before handoff completion.
- Stop/split conditions: implementation requires `packages/project-generator/**`, generated output changes, baseline replacement, visual threshold changes, a broad layout compiler rewrite, downstream component compilation before source evidence depth is proven, or provider artifacts are missing and cannot be supplied.

## OpenSpec Coverage

| Source | Item | Coverage |
| --- | --- | --- |
| Goals | Decide whether recovered Figma provider-depth evidence moves Synkra source-consumption toward source-backed semantic Design IR evidence. | Covered by Tasks 1-3 and final decision report. |
| Non-Goals | Do not implement generator behavior, generate pages, retire fallback, replace baselines, relax visual thresholds, or make broad success claims. | Covered by governance classification, architecture drift checks, and protected-scope verification. |
| Success Criteria | Provider-depth evidence is either consumed with before/after semantic metrics and one decision, or the phase stops with `provider-data-required` and exact user-run commands. | Covered by Task 3, `PROVIDER_DEPTH_CONSUMPTION_DECISION.md`, `VERIFICATION.md`, and `SUMMARY.md`. |
| Guardrails | Keep work inside source-adapter/design-understanding and evidence docs; preserve fallback as degraded evidence; forbid secrets, raw large JSON commits, and output-affecting changes. | Covered by Tasks 1-3, architecture drift checks, and verification commands. |
| GOAL | Decide whether recovered Figma provider-depth evidence moves Synkra source-consumption toward source-backed semantic Design IR evidence. | Covered by Tasks 1-3 and final decision report. |
| REQ | `figma-api-source-baseline`: link provider-depth evidence to file key, requested node id, recovered node id, family, method, source mode, capture timestamp, provenance, and blocker states. | Covered by Task 1 and Task 2 source-adapter contract/tests. |
| REQ | `figma-api-source-baseline`: raw provider data remains controlled and non-output-affecting. | Covered by Task 1, Task 2, protected-scope checks, and user-run command boundary. |
| REQ | `figma-to-design-ir-generation-quality`: preserve provider-depth-backed child/text/action/component/asset/layout/provenance/confidence/ambiguity/blocker facts distinctly from fallback screenshots. | Covered by Task 2 design-understanding contract/tests. |
| REQ | `figma-to-design-ir-generation-quality`: report before/after metrics and family readiness. | Covered by Task 3 source-consumption refresh and decision report. |
| REQ | `figma-to-design-ir-generation-quality`: choose exactly one outcome and avoid forbidden claims. | Covered by Task 3 decision gate and verification. |
| REQ | `generator-capability-selection`: downstream generator selection waits for decision; go/no-go/provider-data-required semantics are enforced. | Covered by Task 3 roadmap decision summary and final decision constraints. |
| RESEARCH | Archived provider-depth evidence: 20/20 probed nodes recovered, 854 descendants, 180 text descendants, 0 blockers; family coverage for hero, feature, cta, faq, repeated-content, and other. | Covered by Task 1 baseline and Task 3 before/after comparison. |
| CONTEXT | D-GOV-01 through D-GOV-08. | Covered in governance classification, must-haves, tasks, claims, and architecture drift checks. |

## Baseline Facts To Preserve

- Current source-consumption baseline: 110 sections, 7 source-backed sections, 103 fallback-backed sections, 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, and 75 remaining internal-component semantic unavailable findings.
- Provider instance/component recovery baseline: 35 recovered sections, 21 provider-blocked shallow instances, 54 still-unavailable empty provider-returned containers, and 0 unclassified.
- Provider-depth recovery input: 10/10 component definitions and 10/10 direct section nodes recovered, with 854 descendants and 180 text descendants.
- Provider-depth families recovered in archived evidence: hero 3/3, feature 1/1, cta 3/3, faq 3/3, repeated-content 4/4, other 6/6.
- The archived provider-depth summary has raw input references `/tmp/exp03-component-definitions.json` and `/tmp/exp03-direct-section-depth.json`; raw provider JSON is not committed.

<tasks>

<task type="tracer" tdd="true">
  <name>Task 1: Characterize, Select, and Contract the provider-depth consumption seam</name>
  <files>packages/source-adapters/src/figma-provider-depth-evidence.ts, packages/source-adapters/src/index.ts, packages/source-adapters/test/figma-provider-depth-evidence.test.ts, packages/design-understanding/src/provider-depth-recovery.ts, packages/design-understanding/test/provider-depth-recovery.test.ts, .planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md</files>
  <behavior>
    - Test source-adapter normalization of archived `source-adapters.figma-provider-depth-evidence.v0` summaries into a secret-safe provider-depth input record with file key, requested node id, recovered node id, family, recovery method, source mode, capture timestamp, artifact provenance, and raw input locator metadata.
    - Test source-adapter missing/stale/invalid/inaccessible artifact handling records one of `provider-depth-artifact-missing`, `provider-depth-artifact-invalid`, `provider-access-required`, or `provider-depth-insufficient` and includes a secret-safe user-run command when provider access is required.
    - Test design-understanding provider-depth coverage accepts the archived summary shape and reports recovered, partially recovered, provider-blocked, unsupported, unrecoverable, still-unavailable, and unclassified counts by Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other.
    - Test no fallback screenshot, visual-region fallback, generated output, screenshot, baseline, or visual threshold path can be treated as provider-depth semantic source evidence.
  </behavior>
  <action>Characterize the current evidence baseline from the required context and archived provider-depth files. Select the narrow provider-depth consumption seam per D-GOV-04 and D-GOV-05: source-adapter evidence normalization plus design-understanding coverage/decision metrics only. Contract the source-adapter output as deterministic, secret-safe provider-depth evidence that can link component-definition and direct-node recovery to source artifacts without requiring committed raw provider JSON. Contract design-understanding inputs so provider-depth evidence can affect source-consumption metrics and blocker states while visual-region fallback remains degraded evidence. Create the initial `PROVIDER_DEPTH_CONSUMPTION_DECISION.md` with sections for Characterize, Select, Contract, Compile, Prove, before/after metrics, family readiness, final decision, allowed claims, forbidden claims, and architecture drift checks; leave the final decision section explicitly unselected until Task 3 evidence exists.</action>
  <verify>
    <automated>node --test --experimental-strip-types packages/source-adapters/test/figma-provider-depth-evidence.test.ts packages/design-understanding/test/provider-depth-recovery.test.ts</automated>
  </verify>
  <done>Provider-depth evidence contracts can represent archived and missing provider-depth inputs with provenance and blockers; design-understanding can summarize provider-depth family coverage; `PROVIDER_DEPTH_CONSUMPTION_DECISION.md` records characterized baselines and an unselected decision slot only.</done>
</task>

<task type="auto" tdd="true">
  <name>Task 2: Compile provider-depth facts into Design IR/source-consumption evidence</name>
  <files>packages/source-adapters/src/figma-provider-depth-evidence.ts, packages/source-adapters/src/index.ts, packages/source-adapters/test/figma-provider-depth-evidence.test.ts, packages/design-understanding/src/provider-depth-recovery.ts, packages/design-understanding/src/index.ts, packages/design-understanding/test/provider-depth-recovery.test.ts, packages/design-understanding/test/semantic-section-evidence.test.ts</files>
  <behavior>
    - Test provider-depth-backed sections increment provider-depth-backed/source-backed metrics only when source-backed child, text, action, component, asset, layout-intent, provenance, confidence, ambiguity, or blocker facts exist in provider-depth evidence.
    - Test before/after metrics include source-backed sections, fallback-backed sections, provider-depth-backed sections, recovered descendants, text descendants, text DOM readiness, component recognition, action facts, asset classification, provider-blocked findings, still-unavailable findings, unsupported findings, unrecoverable findings, and `unclassified` findings.
    - Test Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other family readiness are reported with blockers and a bounded downstream family/component class only when evidence supports `go-generator-slice`.
    - Test benchmark-specific node ids are fixtures only; implementation decisions derive from provider-depth evidence shape, semantic family classification, provenance, and blocker status, not hard-coded Experiment 03 identities.
  </behavior>
  <action>Implement the focused source-adapter/design-understanding integration per D-GOV-07. Extend the existing provider-depth evidence summary functions and exports instead of adding a parallel framework. Add Design IR/source-consumption metrics and decision helpers that consume provider-depth summaries and return one of the allowed decision states based on the OpenSpec Go/No-Go rules. Keep generated output, project-generator adapters, browser evidence, baselines, screenshots, and thresholds untouched per D-GOV-08. Preserve unresolved blockers instead of silently falling back to screenshots. Keep token execution outside committed code paths; any user-run command must redact or avoid storing `FIGMA_ACCESS_TOKEN`.</action>
  <verify>
    <automated>node --test --experimental-strip-types packages/source-adapters/test/figma-provider-depth-evidence.test.ts packages/design-understanding/test/provider-depth-recovery.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts</automated>
    <automated>npm --prefix packages/source-adapters test</automated>
    <automated>npm --prefix packages/design-understanding test</automated>
  </verify>
  <done>Provider-depth-backed facts are available to source-consumption evidence with deterministic metrics, family readiness, blocker classifications, secret-safe provenance, and no benchmark-specific behavior.</done>
</task>

<task type="auto">
  <name>Task 3: Prove source-consumption evidence and record the one decision</name>
  <files>examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json, examples/experiment-03-synkra/artifacts/design-ir/provider-depth-consumption-decision.json, .planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md, .planning/phases/integrate-exp03-provider-depth-into-source-consumption/VERIFICATION.md, .planning/phases/integrate-exp03-provider-depth-into-source-consumption/SUMMARY.md, docs/architecture/project-generator-system-roadmap.md</files>
  <action>Run the deterministic Experiment 03 source-consumption refresh or stop with `provider-data-required` if provider-depth artifacts are absent, stale, invalid, inaccessible, or insufficient. Compare before/after semantic/source-depth metrics from the baseline facts and the refreshed report. Record Header, Footer, Hero, Feature, CTA, FAQ, repeated content, and other readiness or blockers. Select exactly one final decision: `go-generator-slice` only when provider-depth facts are consumed and at least one target family has enough source-backed text/action/component/layout facts for a bounded generator slice; `no-go-current-route` when artifacts are consumed but the fallback-heavy blocker profile remains materially unchanged; `provider-data-required` when the implementation seam is ready but provider data is missing or insufficient. Update `docs/architecture/project-generator-system-roadmap.md` only with the milestone decision and the next real candidate implied by that decision. Write `VERIFICATION.md` with command outputs, protected-scope checks, architecture drift checks, and allowed/forbidden claims. Write `SUMMARY.md` with the safe delivery point and no forbidden claims per D-GOV-08.</action>
  <verify>
    <automated>npm run workflow:experiment-03:consume-source</automated>
    <automated>npm --prefix packages/source-adapters test</automated>
    <automated>npm --prefix packages/design-understanding test</automated>
    <automated>openspec validate integrate-exp03-provider-depth-into-source-consumption --strict</automated>
    <automated>./node_modules/.bin/agent-fabric doctor --target .</automated>
    <automated>./node_modules/.bin/agent-fabric generate --target . --runtime all --check</automated>
    <automated>git diff --check</automated>
    <automated>git diff --name-only | rg '^(packages/project-generator/|examples/.*/generated/|examples/.*/artifacts/.*/(screenshots|visual|baseline|accepted)|evidence/accepted|.*threshold)' && exit 1 || exit 0</automated>
  </verify>
  <done>`PROVIDER_DEPTH_CONSUMPTION_DECISION.md` and `provider-depth-consumption-decision.json` contain exactly one selected outcome; `VERIFICATION.md` records all required commands and drift checks; `SUMMARY.md` records only allowed claims; roadmap next candidate matches the selected decision.</done>
</task>

</tasks>

## Characterize

- Record the work mode as `implementation-iteration` and cite D-GOV-01 through D-GOV-08.
- Record current source-consumption baseline metrics: 110 sections, 7 source-backed, 103 fallback-backed, 28 internal components, 14 internal text facts, 14 action labels, 0 internal asset classifications, and 75 remaining internal-component semantic unavailable findings.
- Record provider instance/component recovery baseline metrics: 35 recovered, 21 provider-blocked shallow, 54 still-unavailable empty provider-returned containers, and 0 unclassified.
- Record provider-depth input metrics from archived evidence: 20/20 recovered nodes, 854 descendants, 180 text descendants, 0 blockers, and family coverage for hero, feature, cta, faq, repeated-content, and other.
- Record which provider-depth inputs are available: committed summary at `.planning/phases/recover-exp03-provider-component-definition-depth-evidence/provider-depth-summary.json` and optional raw local artifacts at `/tmp/exp03-component-definitions.json` and `/tmp/exp03-direct-section-depth.json`.

## Select

- Select source-adapter provider-depth summary normalization plus design-understanding source-consumption metrics as the smallest seam.
- Select existing package tests as the first proof surface and `npm run workflow:experiment-03:consume-source` as the deterministic source-consumption refresh command.
- Reject `packages/project-generator/**`, generated pages, screenshots, visual diffs, accepted baseline changes, threshold changes, promotion checks, and fallback retirement.
- Reject benchmark-specific special cases that depend on Experiment 03 node ids instead of provider-depth evidence shape.

## Contract

- Source-adapter contract: provider-depth evidence links file key, requested node id, recovered node id, family, recovery method, source mode, capture timestamp, provenance, blocker reason, status, descendant count, text descendant count, component count, instance count, component property count, image fill count, and raw input locator metadata when present.
- Missing-artifact contract: source preparation/source-consumption records `provider-depth-artifact-missing`, `provider-depth-artifact-invalid`, `provider-access-required`, or `provider-depth-insufficient` and includes secret-safe user-run commands.
- Design-understanding contract: provider-depth-backed facts can affect source-backed child, text, action, component, asset, layout-intent, provenance, confidence, ambiguity, blocker, before/after, and family-readiness metrics.
- Decision contract: final report chooses exactly one of `go-generator-slice`, `no-go-current-route`, or `provider-data-required` and records evidence/rationale.
- Claim contract: allowed claim is limited to provider-depth artifacts being consumed and a decision report stating whether Experiment 03 semantic source evidence materially improved, stayed blocked, or requires more provider data.

## Compile

- Add tests before implementation for source-adapter provider-depth input normalization, missing-artifact blockers, secret-safe provenance, and non-output-affecting constraints.
- Add tests before implementation for design-understanding provider-depth consumption metrics, family readiness, decision outcomes, and fallback separation.
- Implement only the focused source-adapter/design-understanding seam and keep existing public APIs backward-compatible.
- Refresh source-consumption evidence only after deterministic provider-depth inputs exist or a first-class `provider-data-required` blocker is recorded.

## Prove

Run these commands and record exact output, status, timestamp, and artifact paths in `VERIFICATION.md`:

```bash
node --test --experimental-strip-types packages/source-adapters/test/figma-provider-depth-evidence.test.ts packages/design-understanding/test/provider-depth-recovery.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts
npm --prefix packages/source-adapters test
npm --prefix packages/design-understanding test
npm run workflow:experiment-03:consume-source
openspec validate integrate-exp03-provider-depth-into-source-consumption --strict
./node_modules/.bin/agent-fabric doctor --target .
./node_modules/.bin/agent-fabric generate --target . --runtime all --check
git diff --check
git diff --name-only | rg '^(packages/project-generator/|examples/.*/generated/|examples/.*/artifacts/.*/(screenshots|visual|baseline|accepted)|evidence/accepted|.*threshold)' && exit 1 || exit 0
```

If `npm run workflow:experiment-03:consume-source` is not yet able to consume provider-depth evidence directly, run it as the closest deterministic source evidence command, record the gap in `VERIFICATION.md`, and select `provider-data-required` unless the committed archived summary is sufficient to evaluate the decision through the new package-level consumption helpers.

## Architecture Drift Checks

- Confirm no files under `packages/project-generator/**` changed.
- Confirm no generated app output changed under `examples/**/generated/**`.
- Confirm no screenshots, accepted baselines, visual thresholds, visual diff reports, or accepted evidence changed.
- Confirm raw `/tmp/exp03-component-definitions.json` and `/tmp/exp03-direct-section-depth.json` are not committed.
- Confirm provider secrets are absent from diffs, evidence files, and reports.
- Confirm visual-region fallback remains degraded evidence and is not counted as semantic source-backed coverage.
- Confirm final claims do not include generated output change, raster fallback reduction, visual mismatch improvement, stable mismatch reduction, promotion, accepted baseline replacement, final broad Experiment 03 acceptance, or global generator improvement.
- Confirm roadmap update only records the selected decision and next real candidate implied by that decision.

## Decision Rules

- Select `go-generator-slice` only when provider-depth facts are consumed into Design IR/source-consumption evidence and at least one target family gains enough source-backed text/action/component/layout facts to support a bounded downstream generator slice. The roadmap summary must name the specific family or component class and define expected semantic coverage movement, fallback budget impact, Visual Diff Hard Gate requirements, source-drift classification, allowed claims, and forbidden claims for that later slice.
- Select `no-go-current-route` when provider-depth artifacts are consumed but do not materially improve source-backed semantic evidence or leave the same fallback-heavy blocker profile. The roadmap summary must stop selecting downstream generator slices from the current source-consumption route and route to an explicit strategy reconsideration.
- Select `provider-data-required` when provider-depth artifacts are missing, stale, invalid, inaccessible, or insufficient to evaluate the decision. The decision report must include exact user-run provider commands or artifact requirements and state that generator implementation must not proceed until evidence is supplied or the route is explicitly abandoned.

## User-Run Provider Commands If Required

Use these only when Task 3 selects `provider-data-required` because token-backed provider-depth artifacts are missing, stale, invalid, inaccessible, or insufficient. Do not commit the raw JSON files.

```bash
read -s FIGMA_ACCESS_TOKEN
export FIGMA_ACCESS_TOKEN
curl -sS -o /tmp/exp03-component-definitions.json -w "component-definitions HTTP %{http_code}\n" -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" "https://api.figma.com/v1/files/lWYesJuHnpRld8N0z9d1jq/nodes?ids=14868%3A3118,15029%3A5025,14833%3A4175,14866%3A395,14921%3A4187,15346%3A35108,15346%3A35022,15023%3A11904,15346%3A37417,15346%3A36861" > /tmp/exp03-component-definitions.http
curl -sS -o /tmp/exp03-direct-section-depth.json -w "direct-sections HTTP %{http_code}\n" -H "X-Figma-Token: $FIGMA_ACCESS_TOKEN" "https://api.figma.com/v1/files/lWYesJuHnpRld8N0z9d1jq/nodes?ids=14829%3A2998,14791%3A1724,14892%3A3539,15030%3A6186,15067%3A17065,15067%3A17388,15067%3A17182,15346%3A30072,15346%3A30304,15346%3A38084" > /tmp/exp03-direct-section-depth.http
unset FIGMA_ACCESS_TOKEN
cat /tmp/exp03-component-definitions.http
cat /tmp/exp03-direct-section-depth.http
node -e "const fs=require('fs'); for (const p of ['/tmp/exp03-component-definitions.json','/tmp/exp03-direct-section-depth.json']) { const j=JSON.parse(fs.readFileSync(p,'utf8')); console.log(p, Object.fromEntries(Object.entries(j.nodes||{}).map(([id,v])=>[id,{name:v.document?.name,type:v.document?.type,children:v.document?.children?.length||0,componentId:v.document?.componentId||null}]))); }"
```

## Threat Model

| Boundary | Description |
| --- | --- |
| Local provider artifacts -> source-adapter evidence | Untrusted or stale JSON artifacts enter deterministic evidence parsing. |
| Source-adapter evidence -> Design IR/source-consumption | Provider-depth facts affect semantic evidence metrics and downstream decision state. |
| GSD evidence -> roadmap candidate selection | Decision report controls whether generator work can be selected next. |
| Shell/user provider command -> local `/tmp` files | Token-backed provider responses are created outside committed repo state. |

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
| --- | --- | --- | --- | --- | --- |
| T-integrate-provider-depth-01 | Spoofing | Provider-depth artifact provenance | medium | mitigate | Require schema version, capture timestamp, source mode, file key, node ids, recovery method, and artifact provenance before treating evidence as source-backed. |
| T-integrate-provider-depth-02 | Tampering | Provider-depth summary parsing | medium | mitigate | Validate status, counts, family classification, blocker reasons, and impossible totals; classify invalid data as `provider-depth-artifact-invalid`. |
| T-integrate-provider-depth-03 | Information Disclosure | Figma token and raw provider JSON | high | mitigate | Keep token input user-run, unset token, do not commit raw JSON, and store only deterministic secret-free summaries. |
| T-integrate-provider-depth-04 | Repudiation | Final decision evidence | medium | mitigate | Record command, timestamp, artifact path, before/after metrics, source-drift classification, and rationale in `VERIFICATION.md` and decision report. |
| T-integrate-provider-depth-05 | Elevation of Privilege | Downstream generator selection | medium | mitigate | Gate generator work on exactly one explicit decision and protected-scope checks; forbid promotion and broad generator success claims. |
| T-integrate-provider-depth-SC | Tampering | npm package execution | low | accept | No package installs are planned; existing repo scripts and local dependencies are used. |

## Success Criteria

- Source-adapter tests prove provider-depth evidence linkage, blocker classification, and secret-safe provenance.
- Design-understanding tests prove provider-depth facts affect only source-consumption evidence and decision metrics, not fallback screenshots or generated output.
- Experiment 03 source-consumption evidence is refreshed with provider-depth consumption or the phase records `provider-data-required` with exact artifact requirements.
- `PROVIDER_DEPTH_CONSUMPTION_DECISION.md` and `provider-depth-consumption-decision.json` select exactly one outcome.
- `VERIFICATION.md` records all exact verification commands listed in this plan.
- Architecture drift checks prove protected scopes stayed unchanged.
- `SUMMARY.md` reports only allowed claims and the safe next delivery point.

## Output

When execution is complete, create `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/SUMMARY.md` and ensure it cites `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/PROVIDER_DEPTH_CONSUMPTION_DECISION.md` and `.planning/phases/integrate-exp03-provider-depth-into-source-consumption/VERIFICATION.md`.
