---
phase: "04"
plan: "02"
subsystem: design-understanding
tags: [typescript, node-test, provider-neutral, immutable-replay, benchmark-evaluation]
requires:
  - phase: "04-01"
    provides: [selected visual-model configuration, governed Hero and Feature fixtures, complete RED contract suite]
provides:
  - versioned provider-neutral run, observation, response-reference, result, and benchmark contracts
  - strict closed validation for identities, paths, secrets, target regions, dimensions, and semantic authority boundaries
  - injected one-call live orchestration with immutable persist/read-back/hash-before-normalize ordering
  - credential-free deterministic replay and ordered benchmark serialization
  - Hero and Feature benchmark comparison with separate human, structure, and model evidence categories
affects: [04-03, 04-04, visual-model-evaluation, design-understanding]
actuals:
  tokens: 10882
  tasks: 3
  commits: 0
tech-stack:
  added: []
  patterns: [closed versioned contracts, injected provider boundary, immutable evidence before interpretation, explicit known-order serializers]
key-files:
  created:
    - packages/design-understanding/src/visual-model-evaluation.ts
    - .planning/phases/04/04-02-SUMMARY.md
  modified: []
key-decisions:
  - "Keep provider transport and credentials outside the semantic core; the adapter and normalizer are injected independently."
  - "Treat raw-response persistence and read-back SHA-256 verification as mandatory gates before response-model validation and normalization."
  - "Keep visual-model observations as untrusted sidecar evidence with no import or write path into DesignIrV0 or generator inputs."
patterns-established:
  - "Closed core, provider edge: semantic contracts reject unknown/provider-coupled fields while transport remains Plan 04-03 work."
  - "Persist before interpret: live bytes use exclusive create, read-back identity verification, then shared normalization and validation."
  - "Known-order serialization: observation and benchmark bytes are reconstructed explicitly rather than through a generic canonical JSON utility."
requirements-completed:
  - versioned-provider-neutral-visual-model-observation
  - explicit-visual-model-run-manifest
  - deterministic-recorded-response-replay
  - visual-model-benchmark-comparison
  - default-design-ir-and-generator-compatibility
coverage:
  - id: visual-model-contracts
    description: "Closed versioned provider-neutral run and observation contracts reject unsafe identities, paths, secrets, provider semantics, and dimension drift."
    requirement: versioned-provider-neutral-visual-model-observation
    verification:
      - kind: unit
        ref: "packages/design-understanding/test/visual-model-evaluation.test.ts#manifest and observation validation"
        status: pass
    human_judgment: false
  - id: one-call-runner
    description: "Injected live orchestration performs one adapter call and persists/hash-verifies raw bytes before normalization."
    requirement: explicit-visual-model-run-manifest
    verification:
      - kind: unit
        ref: "packages/design-understanding/test/visual-model-evaluation.test.ts#single-call live and failure states"
        status: pass
    human_judgment: false
  - id: deterministic-replay
    description: "Replay is credential-free, hash-gated before normalization, and deterministic for repeated identical input."
    requirement: deterministic-recorded-response-replay
    verification:
      - kind: unit
        ref: "packages/design-understanding/test/visual-model-evaluation.test.ts#replay identity and deterministic bytes"
        status: pass
    human_judgment: false
  - id: benchmark-comparison
    description: "Hero and Feature reports preserve fixed dimension order, unsupported claims, ambiguity, and bounded claims."
    requirement: visual-model-benchmark-comparison
    verification:
      - kind: unit
        ref: "packages/design-understanding/test/visual-model-evaluation.test.ts#Hero Feature benchmark and deterministic serialization"
        status: pass
    human_judgment: false
  - id: default-compatibility
    description: "Archived evaluator identity and default DesignIrV0 behavior remain unchanged."
    requirement: default-design-ir-and-generator-compatibility
    verification:
      - kind: integration
        ref: "npm --prefix packages/design-understanding test; 71 passed; REPORT_SHA256 623227b2dc332bdeb06957c8c97bece72e262d670dfb82961257d0f49b308a9f"
        status: pass
    human_judgment: false
duration: 6min
completed: 2026-10-10
status: complete
---

# Phase 04 Plan 02: Provider-Neutral Visual Model Evaluation Core Summary

**Dependency-free TypeScript contracts now provide one-call immutable evidence capture, offline deterministic replay, and bounded Hero/Feature benchmark comparison without Design IR authority transfer.**

## Performance

- **Duration:** 6 minutes
- **Started:** 2026-10-10T07:12:06Z
- **Completed:** 2026-10-10T07:18:07Z
- **Tasks:** 3
- **Files written by this plan:** 2
- **Commits:** 0 — explicitly prohibited by the user

## Accomplishments

- Added provider-neutral schema-v0 contracts for manifests, observations, response references, execution results, and benchmark reports, plus dedicated field-oriented validation errors.
- Added exactly-one-call live orchestration with exclusive raw-response persistence, read-back SHA-256 verification, exact response-model identity, and normalization only after evidence verification.
- Added offline replay through the same observation validator, explicit non-success states, fixed-dimension Hero/Feature comparison, separate evidence categories, and bounded claim serialization.
- Preserved the existing Plan 04-01 RED test file unchanged and moved it from the single expected module-missing sentinel to GREEN.

## Task Results

1. **Task 1: Make one Hero replay path validate end to end** — GREEN; closed manifest/observation validation, safe paths, fixed dimension order, and inert adversarial strings verified.
2. **Task 2: Implement one-call live orchestration and immutable recorded-response replay** — GREEN; one adapter call, no retry/repair, persist-before-normalize, explicit failure states, and hash-gated replay verified.
3. **Task 3: Implement benchmark comparison and default compatibility** — GREEN; Hero/Feature comparison, evidence separation, deterministic serialization, archived evaluator hash, and exact default Design IR compatibility verified.

## Files Created/Modified

- `packages/design-understanding/src/visual-model-evaluation.ts` — Provider-neutral contracts, strict validators, one-call runner, immutable replay, comparison, and explicit serializers.
- `.planning/phases/04/04-02-SUMMARY.md` — Execution and verification evidence, including the required no-commit record.
- `packages/design-understanding/test/visual-model-evaluation.test.ts` — Consumed unchanged from Plan 04-01 as the unique RED sentinel and complete contract suite.

## Decisions Made

- Provider and model identifiers remain provenance only and cannot appear as semantic observation fields.
- Provider response bytes are never normalized at the adapter boundary; the selected normalizer is injected and runs only after immutable evidence verification.
- Missing credentials, provider failure, persistence failure, response-evidence failure, and observation-validation failure are terminal explicit results with no benchmark report or score.
- Model evidence remains `untrusted-sidecar-observation-only`; human truth, structure evidence, and default Design IR remain independently represented.

## TDD Evidence

- Initial focused run failed only with `PHASE04_PRODUCTION_MODULE_MISSING`, confirming the existing single RED sentinel before production code existed.
- Task 1 plan command: 13 tests passed, 0 failed.
- Task 2 plan command: 13 tests passed, 0 failed.
- Final focused suite: 13 tests passed, 0 failed.
- Full package suite: 71 tests passed, 0 failed.

## Verification Evidence

- `npm --prefix packages/design-understanding test`: 71 passed, 0 failed.
- Archived Phase 02 evaluator identity: `REPORT_SHA256 623227b2dc332bdeb06957c8c97bece72e262d670dfb82961257d0f49b308a9f`.
- `openspec validate evaluate-visual-model-against-multimodal-contract --strict`: valid.
- Secret scan over the implementation and RED suite: passed without credential-shaped repository content.
- Dependency/authority scan: no provider endpoint, AI framework/SDK, external package import, `DesignIrV0`, `createDesignIrV0`, or `project-generator` reference in the semantic module.
- Contract/one-call gate: all required versioned exports present; exactly one `adapter.execute` call site; persist/read-back/normalize ordering verified.
- Protected-path gate: no protected package or OpenSpec diff introduced.
- Baseline preservation gate: 35 immutable dirty/OpenSpec file records remained hash-identical; NUL-safe current-path authorization passed.
- `git diff --check`: passed.

## Deviations from Plan

None — the plan was implemented within the declared semantic-core and summary files. No JDCloud adapter, CLI, provider call, retry, tool/web/code surface, default IR authority, output change, baseline change, or OpenSpec edit was added.

## Issues Encountered

- The first final path-gate helper trimmed porcelain status whitespace and falsely reported `.planning/ROADMAP.md`; the NUL-delimited parser corrected the verifier and passed without modifying repository files.
- `test.sh` was not in the earlier Phase 04 baseline capture but was already untracked when this Plan 04-02 execution began; it remained untouched and was explicitly treated as pre-existing state.

## Known Stubs

None.

## User Setup Required

None for Plan 04-02. Provider credentials and selected transport belong exclusively to Plan 04-03.

## Scope and Claim Boundary

- Allowed: the selected configuration can be executed or replayed through the provider-neutral contract and evaluated on the governed fixtures.
- Forbidden: production multimodal inference, provider superiority, default Design IR improvement, generated-output improvement, stable visual mismatch reduction, baseline replacement, or generator promotion.
- Visual Diff Hard Gate: not applicable because this plan changes no generated output.

## State and Git Handling

- No Git commit was created.
- `.planning/STATE.md`, `.planning/ROADMAP.md`, OpenSpec artifacts, selection files, baselines, fixtures, package exports, and all other existing dirty files were not modified by this plan.

## Self-Check: PASSED

- `packages/design-understanding/src/visual-model-evaluation.ts` exists.
- `packages/design-understanding/test/visual-model-evaluation.test.ts` exists and remains the Plan 04-01 contract suite.
- `.planning/phases/04/04-02-SUMMARY.md` exists.
- Required test, compatibility, OpenSpec, secret, dependency, contract, path, and baseline gates have fresh passing evidence.
