---
phase: classify-experiment-03-semantic-section-components
plan: 01
type: execute
wave: 1
generated_by: codex-gsd-plan-phase
source_change: openspec/changes/classify-experiment-03-semantic-section-components
handoff: .planning/phases/classify-experiment-03-semantic-section-components/OPEN_SPEC_HANDOFF.md
risk_class: medium
review_status: ready
work_mode: implementation-iteration
depends_on: []
files_modified:
  - packages/design-understanding/src/semantic-section-classification.ts
  - packages/design-understanding/src/semantic-section-evidence.ts
  - packages/design-understanding/src/index.ts
  - packages/design-understanding/test/semantic-section-classification.test.ts
  - packages/design-understanding/test/semantic-section-evidence.test.ts
  - examples/experiment-03-synkra/artifacts/design-ir/pages/*.json
  - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
  - .planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
  - .planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md
  - .planning/phases/classify-experiment-03-semantic-section-components/SUMMARY.md
autonomous: true
requirements:
  - figma-to-design-ir-generation-quality
  - semantic-code-generation-acceptance
user_setup: []
estimate:
  tokens: 60000
  raw_tokens: 60000
  tasks: 3
  confidence: low
must_haves:
  truths:
    - OpenSpec owns durable requirements and acceptance facts; this GSD plan owns execution steps and evidence only.
    - Work mode is implementation-iteration per D-GOV-01 through D-GOV-09; promotion-readiness, baseline-sync, and discovery-probe are excluded.
    - Implementation writes stay under packages/design-understanding/**; package-generator, accepted baselines, thresholds, provider artifacts, and hand-edited generated app code remain protected.
    - Experiment 03 semantic section/component facts are source-evidence driven and preserve unsupported regions as unclassified, degraded, or unsupported.
    - Semantic coverage, text DOM readiness, component recognition, asset-vs-raster counts, fallback ratio, and unresolved unclassified findings are recorded with explicit allowed and forbidden claims.
    - Visual Diff Hard Gate evidence is required only when generated output is refreshed during execution; source-consumption-only refreshes record the gate as not-triggered.
  artifacts:
    - packages/design-understanding/src/semantic-section-classification.ts
    - packages/design-understanding/src/semantic-section-evidence.ts
    - packages/design-understanding/test/semantic-section-classification.test.ts
    - packages/design-understanding/test/semantic-section-evidence.test.ts
    - examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
    - .planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
    - .planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md
    - .planning/phases/classify-experiment-03-semantic-section-components/SUMMARY.md
  key_links:
    - packages/design-understanding/src/index.ts wires the focused semantic modules without broad index dumping.
    - npm run workflow:experiment-03:consume-source regenerates source-consumption Design IR evidence through existing workflow entrypoints.
    - SEMANTIC_CLASSIFICATION_EVIDENCE.md cites POST_PASS_FALLBACK_RELIANCE.md and preserves the 103/110 fallback-backed baseline as degraded visual-pass evidence.
---

<objective>
Implement a bounded, source-understanding-first semantic section/component classification seam for Experiment 03 so selected high-value Synkra regions gain explicit Design IR facts, source provenance, confidence, ambiguity, and unclassified evidence without changing downstream generator behavior.

Purpose: reduce fallback reliance at the Design IR evidence layer while preserving OpenSpec ownership, generator capability governance, and claim boundaries.
Output: focused design-understanding modules, tests, refreshed source-consumption evidence, semantic coverage/fallback evidence, protected-scope verification, and phase summary artifacts.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/classify-experiment-03-semantic-section-components/CONTEXT.md
@.planning/phases/classify-experiment-03-semantic-section-components/OPEN_SPEC_HANDOFF.md
@openspec/changes/classify-experiment-03-semantic-section-components/proposal.md
@openspec/changes/classify-experiment-03-semantic-section-components/design.md
@openspec/changes/classify-experiment-03-semantic-section-components/tasks.md
@openspec/changes/classify-experiment-03-semantic-section-components/specs/figma-to-design-ir-generation-quality/spec.md
@openspec/specs/semantic-code-generation-acceptance/spec.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/project-generator.md
@docs/architecture/design-understanding.md
@docs/architecture/design-ir.md
@.planning/phases/assess-experiment-03-post-pass-fallback-reliance-and-next-capability/POST_PASS_FALLBACK_RELIANCE.md
@packages/design-understanding/src/index.ts
@packages/design-understanding/src/nested-content.ts
@packages/design-understanding/src/visual-region-fallback.ts
@packages/design-understanding/test/design-ir-v0.test.ts
@run-experiment-03-workflow.mjs
</context>

## OpenSpec Coverage

- Goals: classify bounded, source-backed Experiment 03 section/component-like regions into explicit Design IR semantic facts with provenance, confidence, ambiguity, asset-vs-raster distinction, coverage metrics, and `unclassified` findings.
- Boundary: implementation and tests stay under `packages/design-understanding/**`; phase evidence stays under `.planning/phases/classify-experiment-03-semantic-section-components/**`; refreshed Design IR/source-consumption artifacts may be updated only through existing Experiment 03 workflow commands.
- Non-Goals: no `packages/project-generator/**` changes, no accepted baseline replacement, no visual-threshold changes, no provider artifact mutation, no hand-edited generated app code, no generator promotion, no stable mismatch-reduction claim, and no final broad Experiment 03 semantic acceptance claim.
- Success Criteria: semantic classification seam is implemented behind focused modules; tests cover source-backed classification, unresolved `unclassified`, asset-vs-raster classification, and legacy compatibility; semantic/fallback evidence cites the 103/110 fallback-backed baseline and records allowed/forbidden claims; OpenSpec/Fabric/protected-scope checks pass.
- Guardrails: raster visual-region fallback must remain degraded evidence and must not count as semantic success; Visual Diff Hard Gate is required only if generated output is refreshed or generated-output artifacts change, and missing/failing visual evidence blocks completion when triggered.

## Project Boundary

- Selected project boundary: `design-understanding`.
- Implementation write scope: `packages/design-understanding/**` only.
- Evidence write scope: `.planning/phases/classify-experiment-03-semantic-section-components/**` and regenerated Experiment 03 source-consumption Design IR artifacts produced by existing workflow commands.
- Protected scopes: `packages/project-generator/**`, accepted baselines, accepted screenshots, accepted generated source, visual thresholds, provider source artifacts, and hand-edited generated app code.
- OpenSpec files are read-only for this GSD plan. Do not edit `openspec/changes/classify-experiment-03-semantic-section-components/tasks.md`; record execution evidence in GSD artifacts instead.

## Generator Capability Work Mode

- Mode: `implementation-iteration`.
- Why this mode: this phase implements bounded source-understanding behavior under `packages/design-understanding/**` and measures Experiment 03 semantic coverage movement.
- Why other modes are excluded: `promotion-readiness` would evaluate archived evidence only; `baseline-sync` would mutate accepted artifacts; `discovery-probe` would produce isolated candidate-ranking evidence rather than default source-understanding behavior.
- Allowed actions: add focused design-understanding modules/tests, wire additive Design IR semantic facts, run existing Experiment 03 source-consumption evidence workflow, record GSD evidence and protected-scope checks.
- Forbidden actions: edit `packages/project-generator/**`, update accepted baselines/screenshots/generated source, change visual thresholds, modify provider source artifacts, hand-edit generated app code, treat raster fallback as semantic success, or mark OpenSpec tasks complete from this plan.
- Required evidence gates: Semantic Coverage Gate, Raster Fallback Budget evidence, asset-vs-raster classification, unresolved `unclassified` findings, protected-scope check, OpenSpec/Fabric validation, and conditional Visual Diff Hard Gate only if generated output is refreshed.
- Output-affecting: potentially yes if source-consumption refresh is followed by generated-output refresh; otherwise this is source-evidence-affecting only.
- Visual Diff Hard Gate: required only when `npm run workflow:experiment-03:generate-visual-evidence` is run or generated-output artifacts change.
- Stop/split conditions: stop if implementation needs `packages/project-generator/**`, provider-token refresh, accepted baseline mutation, threshold changes, broad source schema rewrite, or unsupported semantic claims without source evidence.

## Allowed And Forbidden Claims

- Allowed implementation claim: bounded source-understanding semantic classification exists for configured Experiment 03 evidence and measured semantic-coverage/fallback movement is recorded.
- Allowed evidence claim: refreshed source-consumption evidence records section semantic coverage, text DOM readiness, component recognition coverage, asset-vs-raster counts, fallback ratio, budget status, and unresolved `unclassified` findings.
- Conditional visual claim: if generated output is refreshed and all configured visual targets pass, visual safety is recorded for that refreshed Experiment 03 run only.
- Forbidden claims: generator promotion, accepted baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, semantic code-generation acceptance when Semantic Coverage Gate or Raster Fallback Budget fail, or proof that visual-region fallback is semantic success.

## Change Loop Mapping

- Characterize: inventory Experiment 03 source/Design IR artifacts, cite the 103/110 fallback-backed baseline, classify the issue as Acceptance Gap + Evidence Gap + Implementation Gap with possible Architecture Drift, and choose a bounded high-value section/component subset.
- Select: choose the focused `design-understanding` seam and reject generator-side inference, fallback promotion, broad rewrite, baseline update, and visual-only improvement.
- Contract: define additive Design IR semantic facts and evidence metrics for section role, component kind, text hierarchy, actions, assets, repeat/list groups, layout intent, provenance, confidence, ambiguity, and `unclassified` findings.
- Compile: implement focused modules and tests under `packages/design-understanding/**`; keep `index.ts` as a narrow export/wiring surface only.
- Prove: run package tests, source-consumption workflow, semantic/fallback evidence checks, protected-scope checks, OpenSpec/Fabric validation, and conditional Visual Diff Hard Gate if generated output is refreshed.

## Source Audit

| Source | Item | Coverage |
| --- | --- | --- |
| GOAL | Classify Experiment 03 semantic section components source-understanding first | Covered by Tasks 1 and 2 |
| REQ | Source-backed semantic regions with provenance/confidence/ambiguity | Covered by Tasks 1 and 2 |
| REQ | Preserve unresolved regions as `unclassified`, degraded, or unsupported | Covered by Tasks 1 and 3 |
| REQ | Distinguish design assets, icon/vector exports, content images, visual-region fallback, full-page raster fallback, and `unclassified` | Covered by Tasks 1 and 2 |
| REQ | Report semantic coverage, text DOM readiness, component recognition, asset-vs-raster counts, fallback ratio, budget status, unresolved findings, allowed/forbidden claims | Covered by Tasks 2 and 3 |
| REQ | Compare against 103/110 fallback-heavy baseline without claiming promotion or stable mismatch reduction | Covered by Tasks 2 and 3 |
| RESEARCH | Project-generator roadmap says next safe work is source-understanding first, not generator compilation | Covered by Task 3 guardrails |
| CONTEXT | D-GOV-01 through D-GOV-09 generator capability governance, source-understanding-first selection, allowed/forbidden claims, and later promotion evidence | Covered by all tasks |
| EXCLUDED | Deferred downstream generator compilation, promotion-readiness, baseline-sync, provider refresh, and accepted baseline mutation | Explicitly forbidden in Project Boundary and Task 3 |

<tasks>

<task id="01" type="tracer" tdd="true">
  <name>Task 1: Characterize and contract one semantic classification path</name>
  <files>
packages/design-understanding/src/semantic-section-classification.ts
packages/design-understanding/src/index.ts
packages/design-understanding/test/semantic-section-classification.test.ts
.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
  </files>
  <behavior>
    - A source-backed section with text, button-like copy, layout grouping, and asset references produces semantic facts with section role, component kind, text hierarchy, action/button labels, asset references, repeat/list grouping, layout intent, provenance, confidence, and ambiguity.
    - A fallback-backed or insufficiently evidenced section records `unclassified`, degraded, or unsupported status with a reason and does not count toward semantic section coverage, text DOM readiness, or component recognition coverage.
    - Image-like facts are classified as `design-asset`, `icon-or-vector-export`, `content-image`, `visual-region-fallback`, `full-page-raster-fallback`, or `unclassified`; rasterized UI contributes to fallback budget evidence, not semantic success.
  </behavior>
  <action>
Per D-GOV-02 through D-GOV-08, write the failing semantic-classification tests first, then implement a focused `semantic-section-classification.ts` module with typed inputs/outputs that operate on existing `DesignIrSection`, `DesignIrNestedContentNode`, `DesignIrVisualRegionFallback`, and asset structures. Keep experiment ids, file keys, node ids, page names, and routes usable only as provenance/evidence selectors, never behavior selectors. Update `index.ts` only to export the new types/functions and to add optional semantic facts to `DesignIrSection`/`DesignIrCoverage` when needed; do not move broad logic into `index.ts`. Start `SEMANTIC_CLASSIFICATION_EVIDENCE.md` with Characterize and Select sections citing the 103/110 fallback-backed baseline from `POST_PASS_FALLBACK_RELIANCE.md`, rejected alternatives, stop/split conditions, and explicit allowed/forbidden claims.
  </action>
  <verify>
    <automated>node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts</automated>
    <automated>node --test --experimental-strip-types packages/design-understanding/test/design-ir-v0.test.ts packages/design-understanding/test/semantic-section-classification.test.ts</automated>
  </verify>
  <done>
The package has a tested, focused semantic classification seam, existing Design IR tests still pass, `index.ts` remains a narrow contract/wiring file, and phase evidence records Characterize/Select without claiming semantic acceptance or promotion.
  </done>
</task>

<task id="02" type="auto" tdd="true">
  <name>Task 2: Compile additive semantic evidence into Experiment 03 source-consumption outputs</name>
  <files>
packages/design-understanding/src/semantic-section-evidence.ts
packages/design-understanding/src/index.ts
packages/design-understanding/test/semantic-section-evidence.test.ts
examples/experiment-03-synkra/artifacts/design-ir/pages/*.json
examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json
.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
  </files>
  <behavior>
    - Semantic coverage evidence includes numerator, denominator, artifact paths, assessment method or command, timestamp, result, fallback budget status, allowed claims, and forbidden claims.
    - Experiment 03 source-consumption refresh records semantic section coverage, text DOM readiness, component recognition coverage, asset-vs-raster counts, visual-region fallback ratio, and unresolved `unclassified` findings.
    - The report compares movement against the 103/110 fallback-heavy baseline as improved, neutral, regressed, or insufficient-evidence without claiming stable mismatch reduction or promotion.
  </behavior>
  <action>
Per D-GOV-04 through D-GOV-09, add `semantic-section-evidence.ts` to aggregate semantic classification facts into gate evidence. Integrate the module additively into `createDesignIrFromFigmaNodeTree` / `createDesignIrV0` so regenerated page Design IR artifacts can carry semantic facts and coverage without breaking legacy consumers or degraded visual fallback. Use the existing Experiment 03 source-consumption workflow (`npm run workflow:experiment-03:consume-source`) to refresh Design IR evidence from prepared source artifacts; do not edit `run-experiment-03-workflow.mjs` unless execution proves source-consumption evidence cannot be produced without a separate change, and stop/split before crossing that boundary. Extend `SEMANTIC_CLASSIFICATION_EVIDENCE.md` with Contract and Compile sections, metric table, artifact paths, baseline comparison, unresolved `unclassified` findings, and source evidence limitations.
  </action>
  <verify>
    <automated>node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts packages/design-understanding/test/semantic-section-evidence.test.ts packages/design-understanding/test/design-ir-v0.test.ts</automated>
    <automated>npm run workflow:experiment-03:consume-source</automated>
    <automated>node -e "const fs=require('fs'); const report=JSON.parse(fs.readFileSync('examples/experiment-03-synkra/artifacts/design-ir/source-consumption-report.json','utf8')); if (report.status !== 'design-ir-source-consumed') throw new Error('source consumption did not pass'); const page=JSON.parse(fs.readFileSync('examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json','utf8')); const facts=JSON.stringify(page.designIr ?? {}); if (!/semantic|unclassified|fallback/i.test(facts)) throw new Error('semantic/fallback evidence missing from Design IR artifact');"</automated>
  </verify>
  <done>
Refreshed Experiment 03 source-consumption Design IR artifacts include additive semantic/fallback evidence, semantic coverage and fallback movement are recorded in the phase evidence, and unresolved regions remain unclassified or degraded instead of counted as semantic success.
  </done>
</task>

<task id="03" type="auto">
  <name>Task 3: Prove guardrails, protected scopes, and conditional visual gate</name>
  <files>
.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md
.planning/phases/classify-experiment-03-semantic-section-components/SUMMARY.md
  </files>
  <action>
Per D-GOV-01 through D-GOV-09, complete Prove evidence without editing OpenSpec tasks. Record exact commands, timestamps, pass/fail status, protected-scope diff output, architecture drift status, source-drift classification, allowed/forbidden claims, and skipped-check reasons. Run conditional Visual Diff Hard Gate only if generated output is refreshed or generated-output artifacts change; if execution only refreshes source-consumption Design IR evidence, record Visual Diff Hard Gate as `not-triggered: generated output was not refreshed`. If generated output is refreshed, run `npm run workflow:experiment-03:generate-visual-evidence` and require report status `visual-evidence-passed` with target/generated screenshots, visual diff report paths, threshold, viewport, command, timestamp, result, and artifact paths. Stop at `effect-evidence-required` if visual evidence is required but unavailable, blocked, skipped, pending, deferred, or failing.
  </action>
  <verify>
    <automated>openspec validate classify-experiment-03-semantic-section-components --strict</automated>
    <automated>agent-fabric handoff ready --target . --change classify-experiment-03-semantic-section-components --phase classify-experiment-03-semantic-section-components --check</automated>
    <automated>node -e "const {execSync}=require('child_process'); const files=execSync('git diff --name-only',{encoding:'utf8'}).trim().split(/\n/).filter(Boolean); const forbidden=files.filter((file)=>file.startsWith('packages/project-generator/') || file.startsWith('examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/') || file.includes('/accepted') || file.includes('accepted-baseline') || file.includes('threshold')); if (forbidden.length) throw new Error('Forbidden changes:\n'+forbidden.join('\n'));"</automated>
    <automated>agent-fabric doctor --target .</automated>
    <automated>agent-fabric generate --target . --runtime all --check</automated>
    <automated>git diff --check</automated>
  </verify>
  <done>
VERIFICATION.md and SUMMARY.md prove package tests, source-consumption evidence, semantic/fallback metrics, protected-scope checks, OpenSpec/Fabric validation, and conditional Visual Diff Hard Gate status. No package-generator, accepted baseline, threshold, provider artifact, generated app hand-edit, promotion, stable mismatch-reduction, or final broad acceptance claim is present.
  </done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
| --- | --- |
| Figma/provider artifacts -> design-understanding | Prepared source JSON, node names, text, bounds, and image metadata are treated as untrusted evidence inputs. |
| design-understanding -> Experiment 03 evidence | Generated Design IR and metric reports become downstream evidence and must preserve provenance/ambiguity. |
| GSD evidence -> claims | Phase evidence can support only bounded implementation claims, not promotion or semantic acceptance when gates fail. |

## STRIDE Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
| --- | --- | --- | --- | --- | --- |
| T-classify-semantic-01 | Tampering | `semantic-section-classification.ts` source evidence handling | medium | mitigate | Require provenance for every emitted fact and record unsupported regions as `unclassified` rather than silently accepting inferred semantics. |
| T-classify-semantic-02 | Repudiation | `SEMANTIC_CLASSIFICATION_EVIDENCE.md` and `VERIFICATION.md` | medium | mitigate | Record commands, timestamps, artifact paths, numerators/denominators, allowed claims, forbidden claims, and skipped-check reasons. |
| T-classify-semantic-03 | Information Disclosure | Provider/source artifact references | low | mitigate | Do not require provider refresh or secrets; consume prepared local artifacts and do not copy tokens/secrets into evidence. |
| T-classify-semantic-04 | Denial of Service | Broad source traversal or generated-output refresh | low | mitigate | Keep the implementation bounded to selected high-value Experiment 03 regions and stop if broader project-generator or provider work is required. |
| T-classify-semantic-05 | Elevation of Privilege | Claim boundary bypass | medium | mitigate | Protected-scope checks and explicit forbidden claims block promotion, baseline replacement, stable mismatch reduction, and global improvement claims. |
| T-classify-semantic-SC | Tampering | npm installs | low | accept | No package-manager install task is planned; existing lockfile/dependencies are used. |
</threat_model>

<verification>
Run verification from the repository root. Start with the package tests, then refresh source-consumption evidence, then run OpenSpec/Fabric/protected-scope checks. Only run `npm run workflow:experiment-03:generate-visual-evidence` when execution refreshes generated output; if it runs, record the Visual Diff Hard Gate evidence in `VERIFICATION.md` and fail closed on any missing or failing target.
</verification>

<success_criteria>
- Focused semantic classification and evidence modules exist under `packages/design-understanding/src/**`; `index.ts` remains a narrow export/wiring file.
- Tests prove source-backed classification, unresolved `unclassified` preservation, asset-vs-raster distinction, coverage/fallback metrics, and legacy compatibility.
- Experiment 03 source-consumption evidence is refreshed or an explicit blocker is recorded.
- `SEMANTIC_CLASSIFICATION_EVIDENCE.md` cites the 103/110 fallback-backed baseline and reports semantic coverage/fallback movement without overclaiming.
- Protected-scope checks prove no `packages/project-generator/**`, accepted baseline, threshold, provider artifact, or hand-edited generated app code changes.
- `VERIFICATION.md` and `SUMMARY.md` contain allowed/forbidden claims and conditional Visual Diff Hard Gate status.
</success_criteria>

<output>
When execution completes, create `.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md`, `.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md`, and `.planning/phases/classify-experiment-03-semantic-section-components/SUMMARY.md`.
</output>
