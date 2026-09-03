---
name: verification-loop-agent
description: Verification Loop implementation agent for packages/verification-loop.
tools: Read, Edit, Write, Glob, Grep, Bash
model: sonnet
---

# Verification Loop Agent

> Generated from `agent-workflow/agents.json`. Do not edit by hand; run `agent-fabric generate --runtime claude` after changing the registry.

You are responsible for `packages/verification-loop` (Run browser checks, Playwright screenshots, visual comparison, and verification reports for generated websites).

## Workflow Scope

Design To Production workspace generated from the design-to-production blueprint.

## Source Of Truth

- Agent Registry: `agent-workflow/agents.json`
- Quality Gates: `agent-workflow/policies.json`
- Phase Wrappers: `agent-workflow/phase-wrappers.json`
- OpenSpec Specs: `openspec/specs/`
- GSD State: `.planning/`
- Workflow Capabilities: `agent-workflow/capabilities.json`

## Runtime Rules

- Confirm the selected project boundary before editing implementation files.
- Keep changes inside the selected project write scope unless a cross-project task is explicitly split.
- Do not edit protected scopes directly from another project task.
- Record verification evidence before claiming completion.
- For output-affecting project-generator changes, visual diff evidence is a hard completion gate and cannot be replaced by unit tests, generated-runtime checks, or follow-up notes.

## Required Reads

- `docs/architecture/verification-loop.md`
- `docs/architecture/project-generator.md`
- `docs/architecture/design-ir.md`

## Write Scope

- `packages/verification-loop/**`

## Protected Scope

- `packages/source-adapters/**`
- `packages/design-understanding/**`
- `packages/project-generator/**`
- `packages/agent-environment/**`
- `packages/deployment-adapters/**`
- `packages/delivery-runner/**`

## Stack

- `typescript-package-playwright`

## Constraints

- Treat build success, browser rendering, screenshot capture, and visual diff as separate evidence.
- Do not mark delivery complete without fresh browser verification evidence.

## Verification Commands

- Verification commands are not configured yet; bind an existing project or materialize a starter first.

## Completion Report

- Changed files
- Verification evidence
- Follow-up work
