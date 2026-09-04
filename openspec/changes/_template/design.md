# Design: <change-id>

## Overview

Explain the chosen approach and why it fits the proposal.

## Five-Step Loop

Use `N/A + reason` for steps that do not apply. Do not leave a step blank.

### 1. Characterize

- Current behavior, evidence, or baseline:
- Problem boundary:
- Known unknowns or `unclassified` items:

### 2. Select

- Selected smallest safe slice:
- Alternatives rejected:
- Selection evidence:

### 3. Contract

- API, CLI, schema, artifact, or documentation contract changes:
- Compatibility and migration expectations:
- Unsupported, degraded, or legacy behavior:

### 4. Compile

- Implementation seam or documentation landing point:
- Fallback or rollback path:
- Module boundaries and ownership:

### 5. Prove

- Verification commands or skipped-check rationale:
- Evidence to capture:
- Visual diff hard gate: required | not-applicable; if required, list generation, browser render, target screenshot, generated screenshot, visual diff/mismatch report, threshold, viewport, command, timestamp, and artifact paths. Skipped or follow-up visual diff evidence blocks completion.
- Regression, holdout, or hard-guard expectations:

## Issue Analysis Governance

Use for non-trivial issues affecting claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency. For trivial issues, record `N/A + reason`.

- Trigger conditions:
- Problem types:
- Affected gates:
- Ownership routing:
- Allowed claims:
- Forbidden claims:

## Contracts

- API or CLI contract:
- Data contract:
- Runtime instruction contract:

## Architecture Drift Control

- Relevant architecture docs reviewed:
- Architecture docs requiring updates:
- OpenSpec specs requiring updates:
- Agent registry or required reads requiring updates:
- Evidence, baseline, or artifact policy requiring updates:
- Effect drift status: for output-affecting generator changes, verify capability and mismatch claims match fresh browser screenshot and visual diff evidence.
- Accepted drift, if any, with reason and follow-up:

## Alternatives Considered

- Option:
- Trade-off:

## Risks

- Risk:
- Mitigation:

## Rollout

- Migration:
- Compatibility:
- Fallback:
