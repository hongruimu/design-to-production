---
phase: "04"
slug: visual-model-evaluation-against-multimodal-contract
status: draft
nyquist_compliant: true
wave_0_complete: true
created: 2026-10-10
---

# Phase 04 — Validation Strategy

## Test Infrastructure

| Property | Value |
|---|---|
| **Framework** | Node.js 24 `node:test` |
| **Config file** | none — package script is authoritative |
| **Quick run command** | `node --test --experimental-strip-types packages/design-understanding/test/visual-model-evaluation.test.ts` |
| **Full suite command** | `npm --prefix packages/design-understanding test` |
| **Estimated runtime** | under 10 seconds excluding live provider calls |

## Sampling Rate

- After every implementation task: run the focused test file.
- After every plan wave: run the full package suite.
- Before verification handoff: run focused, full, strict OpenSpec, Agent Fabric, generated-runtime, secret scan, protected-path, and replay hash checks.
- Live provider calls are manual/checkpoint evidence and never part of the default unit-test command.
- Max automated feedback latency: 15 seconds.

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---|---|---|---|---|---|---|---|---|---|
| 04-01-01 | 01 | 1 | baseline / run manifest / bounded claims | T-04-01, T-04-05, T-04-08 | explicit authorized paths and immutable dirty/tree hashes | artifact | structured `EXECUTION_BASELINE.json` completeness check | ❌ | ⬜ pending |
| 04-01-02 | 01 | 1 | all | T-04-05 | complete human selection or machine-readable halted summary | checkpoint | field-complete resume or `04-01-SUMMARY.md status: halted` | ❌ | ⬜ pending |
| 04-01-03 | 01 | 1 | contract RED suite | T-04-01..07 | forbidden paths, prompt injection, and states fail | unit RED | focused test must fail for `PHASE04_PRODUCTION_MODULE_MISSING` only | ❌ | ⬜ pending |
| 04-02-01 | 02 | 2 | observation + manifest | T-04-01, T-04-03 | strict validation | unit | focused test | ❌ | ⬜ pending |
| 04-02-02 | 02 | 2 | execution + replay | T-04-02, T-04-04, T-04-06 | one call, immutable response | unit | focused test | ❌ | ⬜ pending |
| 04-02-03 | 02 | 2 | comparison + compatibility | T-04-03, T-04-05 | no IR authority transfer | unit | focused + full suite | ❌ | ⬜ pending |
| 04-03-01 | 03 | 3 | selected adapter | T-04-01, T-04-02, T-04-07 | secret-safe provider edge; prompt injection remains inert | unit | focused adapter/adversarial tests | ❌ | ⬜ pending |
| 04-03-02 | 03 | 3 | evidence authorization | T-04-01..07 | human supplies selected credential/artifacts or blocks | checkpoint | exact fresh-live / replay-only / blocked resume signal | ❌ | ⬜ pending |
| 04-03-03 | 03 | 3 | live/replay evidence | T-04-01..09 | two-call live, selection-bound zero-call replay, or halted summary | integration | `mktemp -d` branch verifier + config/path/hash binding + halted-summary check | ❌ | ⬜ pending |
| 04-04-01 | 04 | 4 | additive exports + compatibility | T-04-05, T-04-07 | reject halted dependencies before any write; public surface remains compatible | regression | dependency-summary/evidence-status precondition + focused/full suite | ❌ | ⬜ pending |
| 04-04-02 | 04 | 4 | architecture docs + issue analysis | T-04-05, T-04-07 | non-authoritative boundary and Forbidden Claims are explicit | documentation | positive boundary checks + narrow affirmative-achievement prohibition | ❌ | ⬜ pending |
| 04-04-03 | 04 | 4 | full verification | all, T-04-08 | per-dirty-record/tree baseline, non-blocked claims, VDH N/A, governance | verification | immutable status/existence/hash checker before local handoff-ready | ❌ | ⬜ pending |

## Wave 0 Requirements

Existing Node test infrastructure covers this phase. Plan 01 creates the new RED test file and fixtures before production implementation.

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|---|---|---|---|
| Fresh live visual-model evidence | credential-gated execution | No provider key is available in the current environment | Run the exact command recorded in `MODEL_SELECTION.md`, return non-secret manifest/response artifacts, then validate hashes and schema |
| Provider account/model availability | explicit selected configuration | Availability and billing are account-specific | Confirm model access and data-retention terms before accepting selection |

## Validation Sign-Off

- [x] All planned tasks have automated verification or an explicit manual credential checkpoint.
- [x] No three consecutive implementation tasks lack automated feedback.
- [x] Existing infrastructure covers Wave 0.
- [x] No watch-mode flags are used.
- [x] Automated feedback latency target is below 15 seconds.
- [x] `nyquist_compliant: true` is set.

**Approval:** planning-approved 2026-10-10; execution evidence pending
