# Agent Workflow Issue Analysis Governance

## Purpose

This protocol standardizes how agents analyze non-trivial problems before proposing fixes or claiming completion. It reduces repeated review gaps by requiring explicit classification, gate mapping, evidence, adversarial objections, decisions, and claim boundaries.

The protocol is workflow governance. It does not define product behavior, replace OpenSpec requirements, or authorize `packages/**` implementation changes by itself.

## Trigger

Apply the protocol when the user explicitly asks for problem analysis with phrases such as `问题分析`, `分析这个问题`, `按问题分析治理流程`, `结构化分析`, `先分类分析`, or `先看影响哪些 gate`.

Use the protocol when an issue can affect any of the following:

- Completion, handoff, archive, or promotion claims.
- Quality gates, verification sufficiency, or skipped-check rationale.
- Architecture direction, source-of-truth ownership, or workflow routing.
- Accepted baselines, generated evidence, visual delta, or capability effect.
- Any non-trivial implementation defect or cross-project boundary.

Do not require the full protocol for trivial issues such as typo fixes, local wording clarifications, or small formatting corrections that do not affect claims, gates, architecture, baselines, promotion, routing, or evidence sufficiency.

## Problem Types

Issue analysis supports multiple labels. Do not force a single label when evidence shows the issue crosses categories.

- `Requirement Gap`: the requirement does not say what must happen.
- `Acceptance Gap`: acceptance criteria do not prove the intended outcome.
- `Evidence Gap`: required proof is missing, stale, indirect, or insufficient.
- `Architecture Drift`: implementation, docs, specs, or workflow diverge from architecture direction.
- `Implementation Defect`: code, scripts, templates, or generated artifacts behave incorrectly.
- `Baseline Drift`: candidate output differs from accepted evidence or baseline artifacts.
- `Workflow Gap`: OpenSpec, GSD, Agent Fabric, or runtime instructions do not route the work safely.
- `External Constraint`: token, network, provider, environment, or user-only command blocks direct execution.
- `Unclassified`: available evidence is insufficient to assign a reliable root cause.

## Affected Gate Mapping

Every non-trivial issue record must name the affected gates. Common gates include:

- `Safety Gate`: whether output remains within minimum acceptable thresholds.
- `Delta Gate`: whether candidate output improved, stayed neutral, or regressed relative to accepted baseline.
- `Capability Effect Gate`: whether the selected capability plausibly caused the observed effect.
- `Baseline Sync Gate`: whether accepted evidence or generated-source baselines should be updated, rejected, or deferred.
- `Promotion Gate`: whether an implemented seam can be promoted to stable capability behavior.
- `Archive Gate`: whether an OpenSpec change is safe to archive.
- `Workflow Routing Gate`: whether Advance, Archive, OpenSpec, GSD, or Agent Fabric should own the next action.

For output-affecting `project-generator` changes, passing the product visual mismatch threshold is only a `Safety Gate`. It does not by itself satisfy `Delta Gate`, `Capability Effect Gate`, `Baseline Sync Gate`, or `Promotion Gate`.

## Standard Issue Analysis Block

When the protocol is triggered, record this block in the relevant GSD phase artifact or OpenSpec change artifact:

```text
Problem:
Problem Type:
Affected Gate:
Evidence Observed:
First-Principles Impact:
Root Cause:
Adversarial Objections:
Decision:
Minimal Fix:
Durable Fix:
Verification Evidence:
Allowed Claims:
Forbidden Claims:
```

Use `Unknown` or `Unclassified` when the root cause is not proven. Do not invent certainty to complete the form.

## Ownership Routing

- **Inline response**: small clarifications and trivial local issues.
- **GSD**: execution-time problems, verification findings, skipped checks, and evidence records.
- **OpenSpec**: requirement, acceptance, contract, or task changes.
- **Architecture docs**: durable principles, cross-change methodology, capability lifecycle, and long-term system direction.
- **Agent Fabric**: deterministic structural checks, templates, generated runtime instructions, and bridge validation only.

Agent Fabric must not judge domain-specific business correctness. It may check whether required sections or fields exist after a project decides they are stable and mechanically checkable.

## Claim Boundary Rules

Every non-trivial issue record must state what can and cannot be claimed after the decision.

Examples:

- Visual safety can be claimed only from fresh browser screenshot and visual diff evidence.
- Mismatch improvement can be claimed only from visual delta evidence against an accepted baseline.
- Capability effect can be claimed only when evidence connects the selected capability to the observed output change.
- Capability promotion can be claimed only when safety, delta, capability effect, holdout or cross-experiment evidence, and drift checks support it.
- Baseline replacement can be claimed only after candidate drift is reviewed and accepted as intentional.

## Lightweight Rule

The protocol should prevent missed reasoning, not create paperwork. If applying every field would be disproportionate, record a compact issue analysis with at least:

```text
Problem:
Problem Type:
Affected Gate:
Evidence Observed:
Decision:
Verification Evidence:
Allowed Claims:
Forbidden Claims:
```
