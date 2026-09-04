# Summary

## Completed

- Added a project-local issue-analysis governance protocol for non-trivial problems.
- Added trigger rules, multi-label taxonomy, affected-gate mapping, ownership routing, and claim-boundary rules.
- Updated workflow policies, runtime source metadata, GSD templates, OpenSpec templates, and workflow docs.
- Regenerated runtime instructions after registry and policy changes.

## Changed Files

- `docs/architecture/agent-workflow-issue-analysis-governance.md`
- `agent-workflow/policies.json`
- `agent-workflow/agents.json`
- `agent-workflow/README.md`
- `agent-workflow/templates/implementation-log.md`
- `agent-workflow/templates/phase-handoff.md`
- `.planning/README.md`
- `.planning/ROADMAP.md`
- `.planning/STATE.md`
- `.planning/phases/_template/VERIFICATION.md`
- `.planning/phases/_template/SUMMARY.md`
- `openspec/changes/_template/proposal.md`
- `openspec/changes/_template/design.md`
- `openspec/changes/_template/tasks.md`
- `openspec/schemas/spec-driven/templates/proposal.md`
- `openspec/schemas/spec-driven/templates/design.md`
- `openspec/schemas/spec-driven/templates/tasks.md`
- `AGENTS.md`
- `GEMINI.md`
- `.claude/agents/*.md`

## Decisions

- Keep the protocol project-local in this change.
- Do not modify `packages/**` business code.
- Do not require full issue-analysis records for trivial issues.
- Do not make Agent Fabric judge domain-specific business correctness.

## Issue Analysis Summary

- Triggered: yes.
- Problems analyzed: ad hoc issue review created repeated risk of missed gate, baseline, promotion, and claim-boundary distinctions.
- Affected gates: Workflow Routing Gate, Archive Gate, Promotion Gate, Baseline Sync Gate, Delta Gate, Capability Effect Gate.
- Decisions: add a tiered issue-analysis protocol and template hooks; defer global Fabric enforcement until rules are stable and mechanical.
- Allowed claims: future non-trivial issue handling has a documented protocol and stable template locations.
- Forbidden claims: this does not guarantee all future reasoning is correct and does not change generated project output.

## Follow-Up

- Consider a later Agent Fabric change if structural issue-analysis checks become stable and worth automating.
