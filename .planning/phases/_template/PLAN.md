---
phase:
plan:
type: execute
wave:
generated_by:
source_change:
handoff:
risk_class:
review_status:
depends_on: []
files_modified: []
autonomous: true
requirements: []
user_setup: []
must_haves:
  truths: []
  artifacts: []
  key_links: []
---

# Plan

## Execution Context

Reference `CONTEXT.md` and `OPEN_SPEC_HANDOFF.md`. GSD should fill this plan from those files; Agent Fabric does not translate OpenSpec tasks into GSD tasks.

## Required Inputs

- `CONTEXT.md`
- `OPEN_SPEC_HANDOFF.md`
- OpenSpec proposal, design, specs, and tasks referenced from the phase context

## GSD Coverage Requirements

- Generated plan objectives must cover trackable decisions from `CONTEXT.md` `<decisions>`.
- Generated plan frontmatter `requirements` must include related requirement IDs when available, or record an explicit N/A reason.
- Generated plan must preserve decision status semantics: `selected`, `provisional`, `no-selection`, or `not-applicable`.

## Pre-Execute Gate

- `generated_by` records whether the plan came from `gsd-plan-phase`, `codex-fallback`, or another explicit planner.
- `source_change` must equal the OpenSpec change path.
- `handoff` must point to this phase's `OPEN_SPEC_HANDOFF.md`.
- `review_status` must be `reviewed` before executing fallback implementation, cross-project, or high-risk plans.

## OpenSpec Coverage

- Goals:
- Non-Goals:
- Success Criteria:
- Guardrails:
- Boundary:

## Outcome

Describe the target outcome in one or two sentences.

## Execution Decomposition

GSD should replace this section with concrete `<tasks>` and `<task>` entries during planning. This template intentionally contains no executable placeholder task.

## Verification Strategy

- Command:
- Expected evidence:
- Risk if skipped:

## Drift Handling

- Architecture docs update needed:
- OpenSpec update needed:
- Agent runtime regeneration needed:
- Evidence or baseline update needed:
- Cross-project split needed:
