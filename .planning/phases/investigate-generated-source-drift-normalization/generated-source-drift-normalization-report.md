# Generated-Source Drift Normalization Report

## Scope

- Change: `investigate-generated-source-drift-normalization`.
- Phase: `investigate-generated-source-drift-normalization`.
- Scope class: planning/evidence investigation.
- Source decision: `.planning/phases/assess-residual-mismatch-baseline-readiness/residual-readiness-report.md` ended with `split-investigation` and `no-selection`.
- Compared roots:
  - Experiment 01 accepted: `examples/experiment-01-cruip-simple-light/generated/cruip-simple-light`.
  - Experiment 01 Font Metrics candidate: `examples/experiment-01-cruip-simple-light/artifacts/candidates/font-metrics-gate-exp01/generated/cruip-simple-light`.
  - Experiment 02 accepted: `examples/experiment-02-generalization-challenge/generated/app`.
  - Experiment 02 Font Metrics candidate: `examples/experiment-02-generalization-challenge/artifacts/candidates/font-metrics-gate-exp02/generated/app`.
- Excluded from source tree comparison: `.git`, `.next`, and `node_modules`, matching the accepted manifest tree hash exclusion policy because these are VCS/build/install outputs rather than generated source inputs.

## Baseline Hash Evidence

| Experiment | Accepted Hash | Candidate Hash | File Count | Baseline Comparison |
| --- | --- | --- | ---: | --- |
| Experiment 01 | `325c5a6930c5f8a44914f0b5f9a03d9c7a4c2c852d2b8a293606404a8ba15424` | `ecddbdf37d1affd1bf950c8314d920f0c23f7353f0f31635d88fc782c649146d` | 22 | failed at `generated-source` |
| Experiment 02 | `94433a7e599242c326685eba05bfe44fd63747425c06f69234f2fc471882a282` | `b29de6cb3293b33974b4fc3be6587602f38efbda758c1dbf0aca8215b7e2e51a` | 50 | failed at `generated-source` |

The candidate visual gates had passed in the source reports, but visual pass/fail is not source baseline acceptance. Generated-source drift must remain separately classified before baseline replacement or the next output-affecting generator capability selection.

## Inventory

| Experiment | Changed Files | Added Files | Removed Files | Unchanged Source Shape |
| --- | --- | --- | --- | --- |
| Experiment 01 | `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `package.json`, `package-lock.json` | none | none | same 22 tracked files after exclusions |
| Experiment 02 | `app/page.tsx`, `package-lock.json` | none | none | same 50 tracked files after exclusions |

## Drift Classification

| Experiment | File | Observed Drift | Class | Owner Stage | Problem-Space Category | Policy Decision |
| --- | --- | --- | --- | --- | --- | --- |
| Experiment 01 | `app/page.tsx` source metadata block | `rawPath`, `metadataPath`, `nodeTreePath`, `baselineImagePath`, and font `sourcePath` point at accepted evidence or candidate run locations instead of legacy artifact locations. | `metadata-path-drift` | `source-adapters` / `delivery-runner` provenance serialization | Source provenance / framework adapter metadata emission | `normalize` in future comparator only after proving fields are non-rendering. |
| Experiment 01 | `app/layout.tsx`, `package.json`, `package-lock.json` | `@next/font` is replaced by `@fontsource/inter`; layout imports Inter weights. | `expected-capability-drift` | `project-generator` | Typography and text layout / framework adapter emission | `accept` only inside a Font Metrics baseline update decision with visual evidence; not accepted by this investigation. |
| Experiment 01 | `package-lock.json` | Next, SWC, Sharp, caniuse-lite, type package, and transitive package versions drift under permissive semver ranges. | `dependency-lock-drift` | `agent-environment` / generated runtime dependency policy | Generated runtime determinism | `split-investigation`; requires dependency pin or lock normalization policy before baseline sync. |
| Experiment 01 | `app/page.tsx` JSX order and styles | Header moves after the hero; text `transform: translateX(-3px)` is removed; source-visual header block is reordered. | `semantic-unrelated-drift` | `project-generator` | Layout primitives, ordering, typography positioning | `reject` for baseline replacement; split owner investigation before output capability selection. |
| Experiment 01 | `app/globals.css` | New decoration classes, button variants, source-visual exclusion changes, and responsive `@media` layout rules are added. | `semantic-unrelated-drift` | `project-generator` | Responsive behavior, layout primitives, decorative/vector handling | `reject` for baseline replacement; not covered by Font Metrics claim. |
| Experiment 02 | `app/page.tsx` source metadata block | `rawPath`, `metadataPath`, `nodeTreePath`, and `baselineImagePath` point at accepted evidence or candidate run locations instead of legacy artifact locations. | `metadata-path-drift` | `source-adapters` / `delivery-runner` provenance serialization | Source provenance / framework adapter metadata emission | `normalize` in future comparator only after proving fields are non-rendering. |
| Experiment 02 | `package-lock.json` | Next and SWC transitive package versions drift from `15.5.24` to `15.5.25`; declared `package.json` dependencies are unchanged. | `dependency-lock-drift` | `agent-environment` / generated runtime dependency policy | Generated runtime determinism | `split-investigation`; requires lock determinism evidence before acceptance. |

## Policy Decisions

| Drift Class | Default Policy | Acceptance Requirement | Baseline-Sync Effect |
| --- | --- | --- | --- |
| `metadata-path-drift` | `normalize` candidate | Comparator must strip or canonicalize only non-rendering provenance fields and record exact field names. | Does not block forever, but cannot be ignored by raw hash until tooling exists. |
| `dependency-lock-drift` | `split-investigation` | Prove declared dependencies, package manager, Node version, registry resolution, and lockfile policy are deterministic or intentionally pinned. | Blocks generated-source baseline replacement until dependency determinism is handled. |
| `expected-capability-drift` | `accept` candidate | Must be tied to active capability contract and supported by visual/source evidence. | Acceptable only in an explicit Font Metrics baseline update; not accepted here. |
| `semantic-unrelated-drift` | `reject` | Must be explained as expected output, reverted, or split into a separate output-affecting change with visual evidence. | Blocks baseline replacement and output capability selection. |
| `unclassified` | `split-investigation` | Must be assigned owner, risk, and recovery evidence before completion claims. | Blocks baseline replacement, promotion, and capability selection. |

## Baseline-Sync Decision

- Decision: `split-investigation`.
- Baseline replacement: not accepted.
- Reason: Experiment 02 is mostly metadata/dependency drift, but Experiment 01 contains semantic unrelated drift in JSX ordering, text positioning, decorations, responsive CSS, and lockfile churn beyond the Font Metrics claim.
- Update eligibility from existing candidate comparison remains only a visual/runtime eligibility signal; it is not generated-source baseline acceptance.

## Capability-Selection Decision

- Decision: `no-output-capability-selected`.
- Capability selection cannot safely resume yet because future visual deltas would be mixed with unresolved Experiment 01 semantic source drift and dependency nondeterminism.
- Next output-capability selection may resume only after generated-source comparison can separate normalized metadata, dependency determinism, expected Font Metrics output, and semantic generator output changes.

## Next Safe Action

Create a follow-up non-output or narrowly scoped tooling change before selecting Layout Stack, Responsive Constraints, Typography stabilization, Asset and Vector Handling, or Token and Theme Emission:

1. Define generated-source comparator normalization for known non-rendering metadata/path fields.
2. Define dependency lock determinism policy for generated projects, including whether package versions must be pinned or lockfile changes must be normalized separately from source semantics.
3. Split Experiment 01 semantic generated-source drift into explicit owner buckets: expected Font Metrics output versus unrelated project-generator layout/responsive/decorative changes.

Only after those are resolved can accepted generated-source baseline replacement or next output capability selection preserve attribution.

## Issue Analysis Record

```text
Problem: Font Metrics candidates pass visual gates but generated-source hashes fail, and source drift mixes metadata, dependency, expected capability, and semantic changes.
Problem Type: Baseline Sync Gate + Evidence Sufficiency + Capability Effect Attribution + Owner Boundary Ambiguity.
Affected Gates: Baseline Sync Gate, Delta Gate, Capability Effect Gate, Promotion Gate, Archive Gate, future Visual Diff Hard Gate.
Observed Evidence: Experiment 01 changes page, layout, global CSS, package.json, and package-lock; Experiment 02 changes page metadata and package-lock only; both fail generated-source hash while visual gates pass.
Root Cause: Generated-source hash compares all tracked source bytes but current decision policy does not normalize non-rendering provenance, does not pin or separate dependency lock churn, and does not isolate unrelated semantic generator changes from Font Metrics output.
Adversarial Objections: One could accept baselines because visual gates passed; rejected because semantic source drift can hide future regressions. One could normalize all page metadata and lockfiles immediately; rejected because lockfile changes may alter runtime behavior and page source may contain rendering code. One could select Typography next because Font Metrics improved Experiment 01; rejected because Experiment 01 still has unrelated layout/responsive/decorative drift.
Decision: split investigation remains required; no generated-source baseline replacement and no output capability selection.
Minimal Fix: Keep metadata/path drift, dependency lock drift, expected capability drift, and semantic unrelated drift separate in this report.
Durable Fix: Implement a governed source comparator/normalizer and dependency determinism policy, then isolate or resolve Experiment 01 semantic source drift before baseline replacement.
Verification Evidence: read-only manifest inspection, `diff -rq` with `.next`/`node_modules`/`.git` exclusions, file-level `diff -u`, OpenSpec validation, Agent Fabric checks, generated runtime drift check, whitespace check, and packages/examples clean status.
Allowed Claims: this phase classified generated-source drift and defined baseline-sync routing.
Forbidden Claims: do not claim visual mismatch reduction, baseline replacement, Font Metrics promotion, dependency determinism, comparator implementation, or readiness to implement the next output-affecting generator capability.
```

## Allowed Claims

- Generated-source drift has been inventoried for Experiment 01 and Experiment 02.
- Metadata/path drift, dependency lock drift, expected Font Metrics drift, and semantic unrelated drift are now separated for the observed evidence.
- Baseline sync remains blocked as `split-investigation`.
- The next safe work is normalization/determinism/semantic-drift resolution before output capability selection.

## Forbidden Claims

- Do not claim this phase changed generated output.
- Do not claim visual mismatch improved or regressed.
- Do not claim accepted generated-source baselines should be replaced.
- Do not claim Font Metrics is promoted.
- Do not claim Layout Stack, Responsive Constraints, Typography stabilization, Asset and Vector Handling, or Token and Theme Emission is selected for implementation.
