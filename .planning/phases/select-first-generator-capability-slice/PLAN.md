---
phase: select-first-generator-capability-slice
plan: 01
type: execute
wave: 1
generated_by: codex-fallback
source_change: openspec/changes/select-first-generator-capability-slice
handoff: .planning/phases/select-first-generator-capability-slice/OPEN_SPEC_HANDOFF.md
risk_class: planning-only
review_status: not-required
depends_on: []
files_modified:
  - openspec/changes/select-first-generator-capability-slice/evidence-characterization.md
  - openspec/changes/select-first-generator-capability-slice/attribution-records.md
  - openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md
  - openspec/changes/select-first-generator-capability-slice/selection-decision.md
  - .planning/phases/select-first-generator-capability-slice/VERIFICATION.md
  - .planning/phases/select-first-generator-capability-slice/SUMMARY.md
autonomous: true
requirements:
  - generator-capability-selection
user_setup: []
must_haves:
  truths:
    - OpenSpec remains the durable source of selection facts and task completion.
    - GSD records execution steps, evidence, and summary without redefining OpenSpec facts.
    - No packages/** business code is modified by this selection change.
    - A selected first capability slice or explicit no-selection decision is produced from evidence.
  artifacts:
    - openspec/changes/select-first-generator-capability-slice/evidence-characterization.md
    - openspec/changes/select-first-generator-capability-slice/attribution-records.md
    - openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md
    - openspec/changes/select-first-generator-capability-slice/selection-decision.md
    - .planning/phases/select-first-generator-capability-slice/VERIFICATION.md
    - .planning/phases/select-first-generator-capability-slice/SUMMARY.md
  key_links:
    - .planning/phases/select-first-generator-capability-slice/OPEN_SPEC_HANDOFF.md links this plan to openspec/changes/select-first-generator-capability-slice/tasks.md.
    - selection-decision.md consumes evidence-characterization.md, attribution-records.md, and candidate-scorecard.md.
---

<objective>
Create the evidence-backed selection package for the first project-generator capability slice.

Purpose: choose the smallest safe generator capability to implement next without changing runtime generator behavior in this change.
Output: planning/evidence artifacts that identify either one selected capability slice or a no-selection blocker decision, plus verification and summary evidence for handoff completion.
</objective>

<execution_context>
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/workflows/execute-plan.md
@/Users/ligen120/code/acgn/design-to-production/.codex/gsd-core/templates/summary.md
</execution_context>

<context>
@.planning/PROJECT.md
@.planning/ROADMAP.md
@.planning/STATE.md
@.planning/phases/select-first-generator-capability-slice/CONTEXT.md
@.planning/phases/select-first-generator-capability-slice/OPEN_SPEC_HANDOFF.md
@openspec/changes/select-first-generator-capability-slice/proposal.md
@openspec/changes/select-first-generator-capability-slice/design.md
@openspec/changes/select-first-generator-capability-slice/tasks.md
@openspec/changes/select-first-generator-capability-slice/specs/generator-capability-selection/spec.md
@docs/architecture/project-generator.md
@docs/architecture/design-ir.md
@docs/architecture/design-understanding.md
@docs/architecture/verification-loop.md
@docs/architecture/project-generator-capability-system-adversarial-review.md
</context>

<notes>
This PLAN.md was created by the Codex orchestrator through the GSD generic-agent fallback path because typed GSD subagents are not available in this session. Keep execution conservative and evidence-first.
</notes>

## OpenSpec Coverage

- Goals: create a planning-only capability selection contract, attribution records, `unclassified` handling, candidate scoring, and a selected or no-selection output.
- Non-Goals: no `packages/**` business code, runtime Design IR schema, generator behavior, visual threshold, provider credential, or accepted baseline changes.
- Success Criteria: attribution, `unclassified`, candidate pool, scoring, selection decision, no behavior authorization, and drift expectations are represented in OpenSpec artifacts.
- Guardrails: preserve OpenSpec as durable fact source, keep GSD as execution evidence, do not mark tasks complete without evidence, and do not claim visual mismatch reduction from this planning-only change.
- Boundary: this plan may update `openspec/changes/select-first-generator-capability-slice/**` and `.planning/phases/select-first-generator-capability-slice/**`; `packages/**` remains protected.

<tasks>

<task type="auto">
  <name>Task 1: Characterize generator and experiment evidence</name>
  <files>openspec/changes/select-first-generator-capability-slice/evidence-characterization.md</files>
  <read_first>openspec/changes/select-first-generator-capability-slice/tasks.md, docs/architecture/project-generator.md, docs/architecture/design-ir.md, docs/architecture/design-understanding.md, docs/architecture/verification-loop.md</read_first>
  <action>Create evidence-characterization.md documenting current project-generator entrypoints, generation branches, emitted project shape, legacy fallback behavior, available Experiment 01/02 evidence, missing evidence limitations, project boundary impact, and any unclassified findings. Preserve owner-stage uncertainty instead of forcing generator ownership.</action>
  <verify>rg -n "project-generator|Experiment 01|Experiment 02|unclassified|confidence limitation|packages/\*\*" openspec/changes/select-first-generator-capability-slice/evidence-characterization.md</verify>
  <acceptance_criteria>
    - evidence-characterization.md references concrete repo paths for generator entrypoints and evidence artifacts.
    - unavailable evidence is recorded as a confidence limitation, not omitted.
    - protected packages/** scope is explicitly preserved for this planning-only change.
  </acceptance_criteria>
  <done>OpenSpec tasks 0.1-0.5 and 1.1-1.4 have supporting evidence or explicit N/A rationale.</done>
</task>

<task type="auto">
  <name>Task 2: Build attribution records</name>
  <files>openspec/changes/select-first-generator-capability-slice/attribution-records.md</files>
  <read_first>openspec/changes/select-first-generator-capability-slice/evidence-characterization.md, openspec/changes/select-first-generator-capability-slice/specs/generator-capability-selection/spec.md</read_first>
  <action>Create attribution-records.md. For each observed mismatch, failure, or generation gap included in selection evidence, record id, source, stage, category, candidateCapability, confidence, evidence, reason, impact, and status. Use unknown/unclassified where evidence is insufficient, and do not force non-generator-owned issues into generator capability categories.</action>
  <verify>rg -n "id:|source:|stage:|category:|candidateCapability:|confidence:|evidence:|reason:|impact:|status:|unclassified|unknown" openspec/changes/select-first-generator-capability-slice/attribution-records.md</verify>
  <acceptance_criteria>
    - Every included attribution record has all required fields.
    - Non-generator ownership is preserved when evidence points outside project-generator.
    - High-impact unclassified findings are clearly marked for blocking review.
  </acceptance_criteria>
  <done>OpenSpec tasks 2.1, 2.2, and relevant unclassified rules have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 3: Score candidate generator capabilities</name>
  <files>openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md</files>
  <read_first>openspec/changes/select-first-generator-capability-slice/attribution-records.md, openspec/changes/select-first-generator-capability-slice/specs/generator-capability-selection/spec.md, docs/architecture/project-generator-capability-system-adversarial-review.md</read_first>
  <action>Create candidate-scorecard.md with the required static-page candidate pool: Container, Stack, Row, Grid, Wrap, Absolute Region, Sizing Constraints, Alignment and Distribution, Responsive Reflow, Responsive Reorder, Font Metrics and Fallback, Text Wrapping, Asset Crop and Object Fit, Mask and Clipping, Layering and Z-order, Background and Visual Effects, Repeated Component Composition, and Design Token Emission. Score each candidate using weights visual-fidelity impact 30%, recurrence 20%, cross-design relevance 20%, observability/testability 15%, semantic readiness 10%, and migration safety 5%.</action>
  <verify>rg -n "Container|Stack|Row|Grid|Wrap|Absolute Region|Sizing Constraints|Alignment and Distribution|Responsive Reflow|Responsive Reorder|Font Metrics and Fallback|Text Wrapping|Asset Crop and Object Fit|Mask and Clipping|Layering and Z-order|Background and Visual Effects|Repeated Component Composition|Design Token Emission|30%|20%|15%|10%|5%" openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md</verify>
  <acceptance_criteria>
    - Candidate pool includes every required candidate from the spec.
    - Every score includes a short reason and evidence reference.
    - No candidate is selected solely because it is familiar, foundational, convenient, or tied to Experiment 01/02 identity.
  </acceptance_criteria>
  <done>OpenSpec tasks 2.3, 2.4, and 2.5 have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 4: Record selected slice or no-selection decision</name>
  <files>openspec/changes/select-first-generator-capability-slice/selection-decision.md</files>
  <read_first>openspec/changes/select-first-generator-capability-slice/evidence-characterization.md, openspec/changes/select-first-generator-capability-slice/attribution-records.md, openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md, openspec/changes/select-first-generator-capability-slice/tasks.md</read_first>
  <action>Create selection-decision.md with either selected or no-selection. Include selected and rejected candidates, final score table, high-impact unclassified review, rationale, and either follow-up implementation requirements or blocker evidence requirements. If selecting a capability, document required Design IR facts, inferred intent, provenance, confidence, ambiguity, generator seam expectations, legacy fallback expectations, and verification evidence for the follow-up implementation change.</action>
  <verify>rg -n "Decision:|selected|no-selection|Rejected|Final score|unclassified|Design IR|provenance|confidence|ambiguity|generator seam|legacy fallback|follow-up" openspec/changes/select-first-generator-capability-slice/selection-decision.md</verify>
  <acceptance_criteria>
    - Decision is exactly one of selected or no-selection.
    - High-impact unclassified findings are classified, scoped out, or block selection.
    - Follow-up implementation change can consume the decision without re-litigating the taxonomy.
  </acceptance_criteria>
  <done>OpenSpec tasks 3.1-3.4 and 4.1-4.3 have supporting evidence.</done>
</task>

<task type="auto">
  <name>Task 5: Verify, summarize, and prepare handoff completion</name>
  <files>.planning/phases/select-first-generator-capability-slice/VERIFICATION.md, .planning/phases/select-first-generator-capability-slice/SUMMARY.md, openspec/changes/select-first-generator-capability-slice/tasks.md</files>
  <read_first>.planning/phases/select-first-generator-capability-slice/OPEN_SPEC_HANDOFF.md, openspec/changes/select-first-generator-capability-slice/tasks.md, openspec/changes/select-first-generator-capability-slice/selection-decision.md</read_first>
  <action>Run and record verification evidence, update OpenSpec checkboxes only when supported by evidence, and create SUMMARY.md with changed files, decisions, follow-ups, and generic-agent fallback disclosure. Do not mark handoff complete until agent-fabric handoff complete --check passes.</action>
  <verify>openspec validate select-first-generator-capability-slice --strict && openspec status --change select-first-generator-capability-slice && git diff --check -- openspec/changes/select-first-generator-capability-slice .planning/phases/select-first-generator-capability-slice openspec/schemas/spec-driven openspec/config.yaml && node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change select-first-generator-capability-slice --phase select-first-generator-capability-slice --check</verify>
  <acceptance_criteria>
    - VERIFICATION.md contains fresh command evidence and skipped-check rationale if any.
    - SUMMARY.md contains completion evidence and follow-up status.
    - OpenSpec tasks are checked only after supporting artifacts exist.
    - agent-fabric handoff complete --check passes before completion is claimed.
  </acceptance_criteria>
  <done>OpenSpec tasks 5.1-5.4 and 6.1-6.4 have supporting evidence.</done>
</task>

</tasks>

<verification>
Before declaring this phase complete:
- [ ] openspec validate select-first-generator-capability-slice --strict
- [ ] openspec status --change select-first-generator-capability-slice
- [ ] git diff --check -- openspec/changes/select-first-generator-capability-slice .planning/phases/select-first-generator-capability-slice openspec/schemas/spec-driven openspec/config.yaml
- [ ] node --experimental-strip-types ../agent-fabric/src/cli.ts handoff complete --target . --change select-first-generator-capability-slice --phase select-first-generator-capability-slice --check
</verification>

<success_criteria>

- Evidence characterization, attribution records, candidate scorecard, and selection decision exist.
- Selection decision is evidence-backed and either selects one first generator capability slice or blocks selection with explicit evidence requirements.
- No packages/** business code is modified by this change.
- GSD verification and summary evidence support every checked OpenSpec task.
- Handoff completion check passes.

</success_criteria>

<output>
After completion, create `.planning/phases/select-first-generator-capability-slice/SUMMARY.md`.
</output>
