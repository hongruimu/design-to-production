---
phase: select-next-semantic-generation-slice-after-exp03-classification
plan: 01
type: execute
wave: 1
generated_by: codex
source_change: openspec/changes/select-next-semantic-generation-slice-after-exp03-classification
handoff: .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/OPEN_SPEC_HANDOFF.md
work_mode: promotion-readiness
risk_class: planning-only
review_status: ready
output_affecting: false
visual_diff_hard_gate: not-applicable
depends_on: []
files_modified:
  - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md
  - docs/architecture/project-generator-system-roadmap.md
  - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/VERIFICATION.md
  - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md
autonomous: true
requirements:
  - generator-capability-selection
  - semantic-code-generation-acceptance
user_setup: []
estimate:
  tokens: 36000
  raw_tokens: 36000
  tasks: 3
  confidence: low
must_haves:
  truths:
    - D-GOV-01/D-GOV-07/D-GOV-08 are preserved: this is `promotion-readiness`, planning/selection only, with no implementation, promotion, baseline replacement, stable mismatch reduction, final Experiment 03 acceptance, global generator improvement, or output improvement claim.
    - D-GOV-02/D-GOV-06 are preserved: archived `classify-experiment-03-semantic-section-components` evidence is consumed and the 103/110 degraded or unclassified fallback-backed sections remain explicit blockers unless evidence supports a fail-closed exit.
    - The selection cites baseline metrics: section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, and visual-region fallback reliance 103/110.
    - The selected next slice or fail-closed exit is ranked against upstream semantic extraction, downstream semantic rendering for source-backed sections, asset-vs-raster reduction, and bounded layout/component recognition.
    - Characterize -> Select -> Contract -> Compile -> Prove is visible in `SEMANTIC_SLICE_SELECTION.md`, `VERIFICATION.md`, and `SUMMARY.md`.
    - Visual Diff Hard Gate is recorded as not applicable because no generated output, screenshots, thresholds, accepted baselines, provider artifacts, or generated app code changes occur.
  artifacts:
    - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md
    - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/VERIFICATION.md
    - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md
    - docs/architecture/project-generator-system-roadmap.md only if `.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md` already records decision evidence
  key_links:
    - .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/OPEN_SPEC_HANDOFF.md links this plan to `openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/tasks.md` without redefining OpenSpec facts.
    - .planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md supplies the semantic/fallback baseline used by `SEMANTIC_SLICE_SELECTION.md`.
    - `SEMANTIC_SLICE_SELECTION.md` gates any update to `docs/architecture/project-generator-system-roadmap.md`.
---

<objective>
Create the evidence-ranked, GSD-native selection plan for the next semantic-generation slice after Experiment 03 semantic classification.

Purpose: choose exactly one next safe implementation candidate, or return a fail-closed evidence/routing exit, without changing generator behavior or treating fallback-heavy visual success as semantic acceptance.
Output: `SEMANTIC_SLICE_SELECTION.md`, optional post-decision architecture roadmap update, `VERIFICATION.md`, and `SUMMARY.md` for handoff completion.
</objective>

<execution_context>
@.codex/gsd-core/workflows/execute-plan.md
@.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/CONTEXT.md
@.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/OPEN_SPEC_HANDOFF.md
@openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/proposal.md
@openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/design.md
@openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/tasks.md
@openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/specs/generator-capability-selection/spec.md
@openspec/specs/generator-capability-selection/spec.md
@openspec/specs/semantic-code-generation-acceptance/spec.md
@.planning/phases/classify-experiment-03-semantic-section-components/SEMANTIC_CLASSIFICATION_EVIDENCE.md
@.planning/phases/classify-experiment-03-semantic-section-components/VERIFICATION.md
@docs/architecture/project-generator-system-roadmap.md
@docs/architecture/agent-workflow-generator-capability-work-mode-governance.md
@docs/architecture/agent-workflow-issue-analysis-governance.md
@agent-workflow/policies.json
</context>

<notes>
Selected project boundary for execution: workflow planning and generator strategy evidence. This plan may write phase-scoped GSD artifacts and may update `docs/architecture/project-generator-system-roadmap.md` only after decision evidence exists; `packages/**`, generated output, accepted baselines, provider artifacts, visual thresholds, generated apps, OpenSpec tasks, and OpenSpec specs remain protected.
</notes>

## OpenSpec Coverage

- Goals: choose exactly one next minimal semantic-generation slice from archived Experiment 03 classification evidence, or return a fail-closed selection exit.
- Non-Goals: no `packages/**` edits, no generated page refresh, no visual evidence generation, no accepted baseline update, no provider artifact mutation, no threshold change, no generated app hand edit, no promotion, no stable mismatch-reduction claim, and no final broad Experiment 03 acceptance claim.
- Success Criteria: `SEMANTIC_SLICE_SELECTION.md` ranks all required candidate classes against the 7/110, 0/14, 7/49, and 103/110 baseline; records exactly one exit; documents expected metric movement, verification gates, Visual Diff risk, fallback-budget impact, allowed/forbidden claims, and next safe change; roadmap, verification, and summary align with the decision.
- Guardrails: this promotion-readiness phase remains planning-only; fallback-heavy visual evidence is not semantic success; protected-scope checks prove forbidden paths did not change; Visual Diff Hard Gate is recorded as not applicable with full fields because generated output is unchanged.

| Source | Item | Plan Coverage | Notes |
| --- | --- | --- | --- |
| GOAL | Select the next semantic-generation slice after Experiment 03 classification | Task 1, Task 2, Task 3 | Covered through decision evidence, post-decision roadmap alignment, and handoff evidence. |
| REQ | `generator-capability-selection`: post-semantic-classification selection is evidence-ranked | Task 1 | Baseline metrics and four candidate classes are scored before any implementation work. |
| REQ | `generator-capability-selection`: record candidate scoring and decision | Task 1 | `SEMANTIC_SLICE_SELECTION.md` records candidate id, problem-space category, expected metric movement, implementation boundary, verification gates, Visual Diff risk, fallback impact, rejected alternatives, allowed claims, forbidden claims, and one exit. |
| REQ | `generator-capability-selection`: preserve implementation and promotion boundaries | Task 1, Task 3 | Protected-scope checks and claim-boundary fields prevent implementation, promotion, baseline, and mismatch claims. |
| REQ | `semantic-code-generation-acceptance`: semantic coverage and raster fallback remain separate gates | Task 1, Task 3 | The plan records 7/110 semantic coverage and 103/110 fallback reliance as selection inputs, not semantic success. |
| RESEARCH | No separate `RESEARCH.md` exists for this phase | Task 1 | OpenSpec design and archived classification evidence provide the phase research inputs. |
| CONTEXT | D-GOV-01 generator capability governance applies | Task 1, Task 3 | Work mode and boundary checks are explicit. |
| CONTEXT | D-GOV-02 archived classification evidence is the source decision change | Task 1 | Required evidence files are read and cited. |
| CONTEXT | D-GOV-03 decision status is provisional | Task 1, Task 3 | Summary and verification must preserve provisional status until handoff evidence exists. |
| CONTEXT | D-GOV-04 candidate capability is selected from a bounded pool | Task 1 | Candidate pool is exactly the four OpenSpec-defined classes unless evidence supports a fail-closed exit. |
| CONTEXT | D-GOV-05 problem-space categories are bounded | Task 1 | Selection records one or more of semantic coverage, text DOM readiness, component recognition, asset-vs-raster distinction, layout composition, or `unclassified`. |
| CONTEXT | D-GOV-06 103/110 fallback-backed sections remain degraded/unclassified | Task 1, Task 3 | Fallback-heavy evidence is treated as a blocker, not a pass. |
| CONTEXT | D-GOV-07 allowed implementation claim is none | Task 1, Task 3 | Artifacts state selection/defer/blocked decision only. |
| CONTEXT | D-GOV-08 forbidden claims are promotion, accepted baseline replacement, stable mismatch reduction, final broad acceptance, global generator improvement, and output improvement | Task 1, Task 3 | Artifacts include allowed/forbidden claim sections and protected-scope checks. |
| CONTEXT | D-GOV-09 promotion evidence requires a separate promotion-readiness change with full gates | Task 1, Task 3 | Next safe action cannot perform promotion or baseline sync in this phase. |

## Dependency Graph

| Task | Needs | Creates | Wave |
| --- | --- | --- | --- |
| Task 1 | OpenSpec handoff, change files, archived classification evidence, governance docs | `SEMANTIC_SLICE_SELECTION.md` | 1 |
| Task 2 | `SEMANTIC_SLICE_SELECTION.md` with decision evidence | Optional scoped update to `docs/architecture/project-generator-system-roadmap.md` | 1, after Task 1 |
| Task 3 | Task 1 output and Task 2 result or explicit no-update rationale | `VERIFICATION.md`, `SUMMARY.md` | 1, after Task 2 |

<tasks>

<task type="tracer">
  <name>Task 1: End-to-end evidence-to-selection decision path</name>
  <files>.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md</files>
  <action>Create `SEMANTIC_SLICE_SELECTION.md` as the single decision artifact for the phase. Before editing, snapshot protected scope with `git status --short -- packages examples evidence .planning/ROADMAP.md openspec/specs openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/tasks.md openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/specs > /tmp/select-next-semantic-protected-before.txt` so existing dirty files are not misattributed to this phase. Start the artifact by recording the selected project boundary, `promotion-readiness` work mode per D-GOV-01, why implementation-iteration/baseline-sync/discovery-probe are excluded, output-affecting status `no`, and Visual Diff Hard Gate fields: required `no`, reason, required evidence when yes, blocking rule, and not-applicable result. Apply issue-analysis governance before the selection: Problem Type `Evidence Gap + Workflow Routing Gate + Capability Selection Gate`, Affected Gate `Semantic Coverage Gate`, `Raster Fallback Budget`, `Visual Diff Hard Gate boundary`, `Promotion Gate`, and `Baseline Sync Gate`. Characterize archived evidence per D-GOV-02/D-GOV-06 with exact baseline metrics: section semantic coverage 7/110, text DOM readiness 0/14, component recognition 7/49, visual-region fallback reliance 103/110, and record that fallback-backed regions are degraded or `unclassified`, not semantic success. Score exactly these candidate classes from the OpenSpec contract per D-GOV-04/D-GOV-05: upstream semantic extraction for dominant fallback regions, downstream semantic rendering for already source-backed sections, asset-vs-raster reduction, and bounded layout/component recognition. Use the design scoring dimensions: semantic coverage impact, fallback budget impact, boundary fit, Visual Diff risk, determinism, verification cost, implementation boundary, and claim safety. Select exactly one exit value: `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`. If selecting a candidate, record candidate id, problem-space category, expected metric movement for section semantic coverage, text DOM coverage, component recognition coverage, asset-vs-raster classification, visual-region fallback ratio, and visual mismatch safety; record implementation boundary, verification gates, fallback-budget impact, rejected alternatives, allowed claims, forbidden claims, and next safe change. If evidence cannot rank candidates, record the fail-closed exit and the smallest evidence-gathering or split action without forcing a candidate. Explicitly reject visual-only polishing, baseline replacement, promotion, broad generator rewrite, and fallback promotion as unsafe in this phase per D-GOV-07/D-GOV-08/D-GOV-09.</action>
  <verify>
    <automated>test -f .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md && grep -Eq '7/110|0/14|7/49|103/110' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md && grep -Eq 'upstream semantic extraction|downstream semantic rendering|asset-vs-raster|bounded layout/component recognition' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md && grep -Eq 'select-for-implementation|more-evidence-required|unclassified-blocked|split-required' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md</automated>
  </verify>
  <done>`SEMANTIC_SLICE_SELECTION.md` contains Characterize, Select, Contract, Compile, and Prove sections; cites the archived metrics; ranks all four candidate classes; records one exit decision; preserves D-GOV-01 through D-GOV-09 claim boundaries; and does not authorize implementation, promotion, baseline replacement, stable mismatch reduction, final broad Experiment 03 acceptance, global generator improvement, or output improvement.</done>
</task>

<task type="auto">
  <name>Task 2: Align roadmap only after decision evidence exists</name>
  <files>.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md, docs/architecture/project-generator-system-roadmap.md</files>
  <action>After Task 1 creates decision evidence, inspect `SEMANTIC_SLICE_SELECTION.md`. If the exit is `select-for-implementation`, update only `docs/architecture/project-generator-system-roadmap.md` to replace the generic next semantic-generation candidate direction with the selected follow-up and its claim boundaries. The roadmap note must cite the decision artifact path, preserve D-GOV-07/D-GOV-08/D-GOV-09 forbidden claims, and state that implementation, generated output evidence, promotion, and baseline sync require separate explicitly authorized changes. If the exit is `more-evidence-required`, `unclassified-blocked`, or `split-required`, do not edit the roadmap; instead add a `Roadmap Update` section inside `SEMANTIC_SLICE_SELECTION.md` stating that roadmap mutation is intentionally blocked because decision evidence did not select an implementation candidate. Do not edit `.planning/ROADMAP.md`, OpenSpec tasks, OpenSpec specs, `packages/**`, generated output, accepted baselines, provider artifacts, visual thresholds, screenshots, or generated app code.</action>
  <verify>
    <automated>test -f .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md && grep -Eq 'Roadmap Update|docs/architecture/project-generator-system-roadmap.md' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md</automated>
    <automated>if grep -Eq '^Exit Decision: select-for-implementation|^Decision: select-for-implementation' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md; then git diff -- docs/architecture/project-generator-system-roadmap.md | grep -Eq 'SEMANTIC_SLICE_SELECTION|select-next-semantic-generation-slice-after-exp03-classification'; else grep -Eq 'Roadmap Update.*blocked|Roadmap Update.*not updated|roadmap.*unchanged' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SEMANTIC_SLICE_SELECTION.md; fi</automated>
  </verify>
  <done>Roadmap alignment follows the decision evidence: selected implementation candidates are reflected in `docs/architecture/project-generator-system-roadmap.md` with claim boundaries, while fail-closed exits leave roadmap docs unchanged and record the no-update rationale in `SEMANTIC_SLICE_SELECTION.md`.</done>
</task>

<task type="auto">
  <name>Task 3: Prove protected scope and handoff readiness</name>
  <files>.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/VERIFICATION.md, .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md</files>
  <action>Create `VERIFICATION.md` and `SUMMARY.md` after the decision artifact and roadmap action are complete. `VERIFICATION.md` must record command, timestamp, exit status, and result for: `openspec validate select-next-semantic-generation-slice-after-exp03-classification --strict`; `openspec status --change select-next-semantic-generation-slice-after-exp03-classification`; `agent-fabric doctor --target .`; `agent-fabric generate --target . --runtime all --check`; `agent-fabric handoff ready --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --check`; protected-scope checks for no new `packages/**`, generated output, accepted baselines, provider artifacts, thresholds, screenshots, generated app code, `.planning/ROADMAP.md`, OpenSpec tasks, or OpenSpec specs changes attributable to this phase; and `agent-fabric handoff complete --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --check`. Record Visual Diff Hard Gate as not applicable with fields for required `no`, reason, output-affecting status `no`, required evidence when yes, command `not run`, timestamp, result, and artifact paths `not applicable`. `SUMMARY.md` must report the exit decision, selected candidate or fail-closed reason, changed files, allowed claims, forbidden claims per D-GOV-07/D-GOV-08/D-GOV-09, protected-scope result, roadmap action, and next safe action. Run `agent-fabric handoff complete --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --write` only after verification evidence exists and the complete check passes.</action>
  <verify>
    <automated>openspec validate select-next-semantic-generation-slice-after-exp03-classification --strict</automated>
    <automated>agent-fabric handoff ready --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --check</automated>
    <automated>agent-fabric handoff complete --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --check</automated>
    <automated>test -f /tmp/select-next-semantic-protected-before.txt && git status --short -- packages examples evidence .planning/ROADMAP.md openspec/specs openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/tasks.md openspec/changes/select-next-semantic-generation-slice-after-exp03-classification/specs > /tmp/select-next-semantic-protected-after.txt && diff -u /tmp/select-next-semantic-protected-before.txt /tmp/select-next-semantic-protected-after.txt</automated>
    <automated>test -f .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/VERIFICATION.md && test -f .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md && grep -Eq 'Visual Diff Hard Gate.*not applicable|not-applicable' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/VERIFICATION.md && grep -Eq 'Allowed Claims|Forbidden Claims|Protected Scope' .planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md</automated>
  </verify>
  <done>`VERIFICATION.md` contains reproducible proof for OpenSpec, Agent Fabric, protected-scope, and Visual Diff Hard Gate non-applicability checks; `SUMMARY.md` records only selection/defer/blocked claims and the next safe action; handoff completion write occurs only after evidence exists and the check passes.</done>
</task>

</tasks>

<threat_model>
## Trust Boundaries

| Boundary | Description |
| --- | --- |
| Archived evidence -> selection artifact | Prior GSD/OpenSpec evidence is read and summarized into the new phase decision. |
| Selection artifact -> architecture roadmap | A decision artifact may update long-term roadmap direction after evidence exists. |
| Local workspace -> handoff checks | Dirty workspace state can obscure whether protected scopes were newly changed by this phase. |

## STRIDE Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation Plan |
| --- | --- | --- | --- | --- | --- |
| T-select-next-semantic-01 | Tampering | `SEMANTIC_SLICE_SELECTION.md` evidence summary | medium | mitigate | Cite archived evidence paths and exact metrics; fail closed when evidence cannot rank candidates. |
| T-select-next-semantic-02 | Repudiation | `VERIFICATION.md` and `SUMMARY.md` | medium | mitigate | Record commands, timestamps, exit statuses, changed files, protected-scope checks, allowed claims, and forbidden claims. |
| T-select-next-semantic-03 | Elevation of Privilege | Roadmap update after selection | low | mitigate | Allow roadmap mutation only after decision evidence exists; forbid package, baseline, generated output, threshold, OpenSpec task, and OpenSpec spec edits in this phase. |
| T-select-next-semantic-04 | Information Disclosure | Evidence paths and local reports | low | accept | Phase consumes local planning artifacts only; do not include provider credentials, tokens, or private external source payloads in new evidence. |
| T-select-next-semantic-SC | Tampering | npm/pip/cargo installs | low | accept | No package installation or dependency mutation is planned. |
</threat_model>

<verification>
- `openspec validate select-next-semantic-generation-slice-after-exp03-classification --strict` passes.
- `openspec status --change select-next-semantic-generation-slice-after-exp03-classification` is recorded.
- `agent-fabric doctor --target .` and `agent-fabric generate --target . --runtime all --check` are recorded.
- `agent-fabric handoff ready --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --check` passes before execution claims.
- `agent-fabric handoff complete --target . --change select-next-semantic-generation-slice-after-exp03-classification --phase select-next-semantic-generation-slice-after-exp03-classification --check` passes before handoff completion write.
- Protected-scope evidence proves no new `packages/**`, generated output, accepted baseline, provider artifact, visual threshold, generated app, OpenSpec task, OpenSpec spec, or `.planning/ROADMAP.md` changes are attributable to this phase.
</verification>

<success_criteria>
- `SEMANTIC_SLICE_SELECTION.md` ranks all four required candidate classes against the archived 7/110, 0/14, 7/49, and 103/110 baseline metrics.
- The phase exits with exactly one of `select-for-implementation`, `more-evidence-required`, `unclassified-blocked`, or `split-required`.
- Any roadmap update is gated by existing decision evidence and preserves implementation, promotion, baseline, mismatch, final acceptance, and global improvement claim boundaries.
- Visual Diff Hard Gate non-applicability is documented with full fields because the phase is not output-affecting.
- `VERIFICATION.md` and `SUMMARY.md` contain enough evidence for OpenSpec/Fabric handoff completion without redefining OpenSpec facts.
</success_criteria>

<output>
Create `.planning/phases/select-next-semantic-generation-slice-after-exp03-classification/SUMMARY.md` when done.
</output>
