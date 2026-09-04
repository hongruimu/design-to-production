# Design: add-issue-analysis-governance-protocol

## Overview

This change introduces a lightweight issue-analysis governance protocol for non-trivial problems encountered during agent execution. The protocol exists to reduce repeated user-driven review loops by requiring the agent to classify the issue, map it to affected gates, record evidence, challenge its own decision, and state claim boundaries before treating the issue as resolved.

The protocol is not a business feature and must not alter `packages/**` behavior. It is a project workflow contract that should live in OpenSpec, GSD templates, project-local runtime instructions, and supporting workflow docs.

## Five-Step Loop

### 1. Characterize

- Current behavior, evidence, or baseline: issues are currently analyzed ad hoc. The project has strong Advance/Archive workflows, Visual Diff Hard Gate, and claim-boundary examples, but no general protocol for classifying newly discovered problems.
- Problem boundary: applies to non-trivial issues affecting claims, gates, architecture, baseline sync, promotion, workflow routing, or evidence sufficiency.
- Known unknowns or `unclassified` items: exact future issue types are not fully knowable; the protocol must allow `unclassified` root cause with explicit evidence gaps.

### 2. Select

- Selected smallest safe slice: project-local workflow protocol and templates only.
- Alternatives rejected: global Agent Fabric enforcement first is deferred because the project needs to prove the protocol shape locally; full incident-management tooling is too heavy.
- Selection evidence: recent Font Metrics and Fallback work showed that visual safety, visual delta, capability effect, baseline sync, and promotion can be confused without explicit issue analysis.

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes: add an OpenSpec capability contract for issue analysis governance; update project-local templates or docs during implementation so agents know when and where to record the analysis.
- Compatibility and migration expectations: existing changes do not need retroactive rewrites. Future changes should apply the protocol only when the trigger conditions are met.
- Unsupported, degraded, or legacy behavior: trivial issues may remain inline; unresolved root causes may be recorded as `unknown` or `unclassified` rather than guessed.

### 4. Compile

- Implementation seam or documentation landing point: likely `agent-workflow/**` policy/template files, `.planning/phases/_template/**`, root runtime instructions generated from `agent-workflow/agents.json`, and a concise docs reference.
- Fallback or rollback path: if the protocol becomes too heavy, keep only the trigger rules and claim-boundary block while removing optional detail sections.
- Module boundaries and ownership: OpenSpec owns durable requirements; GSD owns execution-time issue records; architecture docs own long-term governance principles; Agent Fabric owns only structural/template checks that are deterministic.

### 5. Prove

- Verification commands or skipped-check rationale: run OpenSpec validation, Agent Fabric doctor, Agent Fabric generate check, and diff check after implementation. No browser visual diff is required unless the implementation scope changes to output-affecting generator code.
- Evidence to capture: updated templates/instructions, example or template issue-analysis block, verification command outputs, and explicit N/A rationale for Visual Diff Hard Gate.
- Visual diff hard gate: not-applicable; the change is workflow governance only and does not affect generated page output.
- Regression, holdout, or hard-guard expectations: verify that the protocol is tiered and does not require full analysis for trivial issues; verify that non-trivial issues cannot be marked resolved without evidence and claim boundaries.

## Contracts

- API or CLI contract: no public API or package CLI behavior is required in the minimum slice.
- Data contract: issue analysis records should use a stable markdown block with fields for `Problem`, `Problem Type`, `Affected Gate`, `Evidence Observed`, `First-Principles Impact`, `Root Cause`, `Adversarial Objections`, `Decision`, `Minimal Fix`, `Durable Fix`, `Verification Evidence`, `Allowed Claims`, and `Forbidden Claims`.
- Runtime instruction contract: agents must apply the protocol before proposing fixes for non-trivial issues that affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency.

## Architecture Drift Control

- Relevant architecture docs reviewed: `docs/architecture/project-generator.md`, `docs/architecture/project-generator-system-roadmap.md`, `agent-workflow/agents.json`, `agent-workflow/policies.json`, `.planning/phases/_template/VERIFICATION.md`, and OpenSpec change templates.
- Architecture docs requiring updates: add or update a workflow-governance doc only if the protocol needs a durable explanation outside templates.
- OpenSpec specs requiring updates: add `agent-workflow-issue-analysis-governance`.
- Agent registry or required reads requiring updates: likely root runtime instructions should mention when the issue-analysis protocol applies.
- Evidence, baseline, or artifact policy requiring updates: no experiment baseline or image evidence should change.
- Effect drift status: not-applicable because this is not an output-affecting generator change.
- Accepted drift, if any, with reason and follow-up: none expected.

## Alternatives Considered

- Option: rely on the agent to remember to perform ad hoc reviews.
- Trade-off: rejected because repeated user prompts exposed that informal review is not reliable enough.

- Option: force the full issue-analysis block for every response.
- Trade-off: rejected because it would be too heavy and would encourage performative template filling.

- Option: immediately enforce every issue-analysis field in Agent Fabric.
- Trade-off: deferred because only stable, mechanical checks should move into Agent Fabric; business correctness still requires human/agent judgment.

## Risks

- Risk: the protocol becomes paperwork and slows small fixes.
- Mitigation: include trigger thresholds and allow trivial issues to remain inline.

- Risk: agents classify issues into one convenient category and miss cross-cutting impacts.
- Mitigation: require multi-label classification and affected-gate mapping.

- Risk: the protocol blurs OpenSpec, GSD, Agent Fabric, and architecture ownership.
- Mitigation: include explicit routing rules and prohibit Agent Fabric from judging business correctness.

## Rollout

- Migration: apply to future non-trivial issue handling; do not rewrite prior archived changes except as examples.
- Compatibility: current Advance and Archive workflows remain intact.
- Fallback: if the protocol proves too heavy, reduce the required block to trigger, affected gate, evidence, decision, verification, and claim boundary.
