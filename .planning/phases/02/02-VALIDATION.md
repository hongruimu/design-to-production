---
phase: "02"
slug: multimodal-design-understanding-evaluation-contract
status: draft
nyquist_compliant: true
wave_0_complete: false
created: 2026-10-10
---

# Phase 02 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node native test runner with `node:test` and `node:assert/strict` under Node `v26.8.2` |
| **Config file** | None; `packages/design-understanding/package.json` owns the package test command |
| **Quick run command** | `node --test --experimental-strip-types packages/design-understanding/test/multimodal-evaluation.test.ts` after Wave 0; before Wave 0 use `node --test --experimental-strip-types packages/design-understanding/test/semantic-section-classification.test.ts` |
| **Full suite command** | `npm test --prefix packages/design-understanding` |
| **Estimated runtime** | Focused and full commands must each complete within the plan verifier limit of 60 seconds |

Required architecture reads for validation ownership and protected boundaries:

- `docs/architecture/source-adapters.md`
- `docs/architecture/design-understanding.md`
- `docs/architecture/design-ir.md`
- `docs/architecture/project-generator.md`

---

## Sampling Rate

- **After every task commit:** Run the task-specific automated command from the map below.
- **After every plan wave:** Run `npm test --prefix packages/design-understanding`; Wave 1 additionally confirms the expected RED reason.
- **Before `$gsd-verify-work`:** Focused suite, full package suite, strict OpenSpec, base-commit guards, protected-path guards, additive-export guard, Agent Fabric checks, and structured `VERIFICATION.md` checks must be green.
- **Max feedback latency:** 60 seconds per automated command; stop and split any command that exceeds the verifier budget.

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 02-01-01 | 01 | 1 | positive-and-negative-control-fixtures | T-02-01 / T-02-02 | Exact read-only paths and hashes pass before the expected RED import failure | fixture integration | Plan 01 Task 1 hash/JQ gate followed by expected missing-module assertion | ❌ W0 | ⬜ pending |
| 02-01-02 | 01 | 1 | versioned-multimodal-visual-truth-contract | T-02-03 / T-02-05 | Provider-specific fields and authority escalation are rejected by the RED contract suite | unit/contract | Plan 01 Task 2 expected-RED command plus required-literal scan | ❌ W0 | ⬜ pending |
| 02-02-01 | 02 | 2 | structure-only-observation-normalization | T-02-06 / T-02-07 | Strict validation and normalization preserve missing, provenance, ambiguity, and unsupported states | unit | `node --test --experimental-strip-types --test-name-pattern="validates provider-neutral truth|rejects provider-specific fields|normalizes structure facts|fails fixture evidence" packages/design-understanding/test/multimodal-evaluation.test.ts` | ❌ W0 | ⬜ pending |
| 02-02-02 | 02 | 2 | deterministic-dimension-comparison, sidecar-evaluation-report | T-02-08 / T-02-10 | All outcomes, stable ordering, narrow serializer, negative control, and additive exports pass | unit/integration | `node --test --experimental-strip-types packages/design-understanding/test/multimodal-evaluation.test.ts` plus additive `src/index.ts` guard | ❌ W0 | ⬜ pending |
| 02-03-01 | 03 | 3 | bounded-acceptance-claims | T-02-14 | Architecture docs preserve sidecar-only authority and unchanged default Design IR | documentation contract | Plan 03 Task 1 `rg` assertions plus `git diff --check` | ✅ | ⬜ pending |
| 02-03-02 | 03 | 3 | all phase requirements | T-02-11 / T-02-12 / T-02-13 / T-02-15 | Base commit, unchanged function/OpenSpec, allowed paths, no output paths, structured evidence, and Agent Fabric gates all execute with pipefail | regression/governance | Plan 03 Task 2 full automated command | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `packages/design-understanding/test/multimodal-evaluation.test.ts` — failing contract, evidence, deterministic report, negative-control, serializer, conflict, and compatibility tests.
- [ ] `packages/design-understanding/test/fixtures/multimodal-design-understanding/hero-positive.json` — exact characterized Hero truth fixture.
- [ ] `packages/design-understanding/test/fixtures/multimodal-design-understanding/feature-negative-control.json` — exact characterized Feature negative control.
- [ ] Test-local evidence resolver using Node built-ins — rejects absolute/traversal paths, missing artifacts, and hash mismatch before production import/scoring.
- [ ] `.planning/phases/02/FIXTURE_CHARACTERIZATION.md` — records `plan_execution_base_commit`, artifact identities, visual authoring rationale, and claim boundaries.

No framework installation or test configuration file is required.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Human-authored Hero and Feature visual truth accurately describes the cited screenshot crops | positive-and-negative-control-fixtures | Role, hierarchy, composition, and primary visual asset interpretation require visual judgment; automated checks can validate identity and schema but not authoring quality | Inspect the exact crop bounds in the two locked screenshots, compare against the matching structure sections, and record role/hierarchy/layout/text/action/asset rationale, confidence, ambiguity, and provenance in `FIXTURE_CHARACTERIZATION.md` before fixture JSON is accepted |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verification commands.
- [x] Sampling continuity has no three consecutive tasks without automated verification.
- [x] Wave 0 covers every test or fixture file that does not yet exist.
- [x] No watch-mode flags are used.
- [x] Feedback latency is capped at 60 seconds per command.
- [x] `nyquist_compliant: true` is set in frontmatter.
- [ ] Wave 0 artifacts exist and the expected RED reason is confirmed.
- [ ] External Agent Fabric singular `PLAN.md` compatibility blocker is resolved before execution.

**Approval:** pending execution of Wave 0
