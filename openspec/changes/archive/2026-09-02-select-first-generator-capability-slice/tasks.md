# Tasks: select-first-generator-capability-slice

## Change Guardrails

- [x] 0.1 Confirm source-of-truth ownership is unchanged or explicitly updated.
- [x] 0.2 Confirm this change does not create a second interpretation of the same fact.
- [x] 0.3 Confirm forbidden behavior has a test, or record an explicit N/A reason.
- [x] 0.4 Confirm affected templates, policies, docs, and current project replay were checked when relevant.
- [x] 0.5 Confirm completion claims are backed by fresh verification evidence.

## Characterize

- [x] 1.1 Create `openspec/changes/select-first-generator-capability-slice/evidence-characterization.md` with the current `project-generator` entrypoints, generation branches, emitted project shape, legacy fallback behavior, and current test coverage; verify concrete repo paths are referenced.
- [x] 1.2 Inventory available Experiment 01 and Experiment 02 accepted evidence, baseline manifests, regression reports, screenshots, source artifacts, Design IR reports, and delivery reports; verify each unavailable item is recorded as a confidence limitation instead of omitted.
- [x] 1.3 Identify impacted project boundaries and required reads from `AGENTS.md`; verify the change remains in OpenSpec/docs scope and does not silently cross protected `packages/**` scopes.
- [x] 1.4 Record `unclassified` items or explain why none apply; verify high-impact unknowns have blocking rules.

## Select

- [x] 2.1 Create `openspec/changes/select-first-generator-capability-slice/attribution-records.md` using the required fields `id`, `source`, `stage`, `category`, `candidateCapability`, `confidence`, `evidence`, `reason`, `impact`, and `status`; verify every included record has all fields.
- [x] 2.2 Attribute observed mismatches and generation gaps to the earliest responsible owner stage or `unknown`; verify non-generator-owned issues are not forced into generator capability categories.
- [x] 2.3 Create `openspec/changes/select-first-generator-capability-slice/candidate-scorecard.md` with the initial candidate pool from the requirement; verify each candidate maps to the generator problem-space categories.
- [x] 2.4 Score candidates using visual-fidelity impact 30%, recurrence 20%, cross-design relevance 20%, observability and testability 15%, semantic readiness 10%, and migration safety 5%; verify every score includes a short reason and evidence reference.
- [x] 2.5 Confirm stop, split, or re-scope conditions; verify no candidate is selected solely because it is familiar, foundational, convenient, or associated with Experiment 01 or Experiment 02 identity.

## Contract

- [x] 3.1 Create `openspec/changes/select-first-generator-capability-slice/selection-decision.md` with either `selected` or `no-selection`; verify the decision includes selected and rejected candidates, final score table, high-impact `unclassified` review, and rationale.
- [x] 3.2 If a capability is selected, document required Design IR facts, inferred intent, provenance, confidence, ambiguity, generator seam expectations, legacy fallback expectations, and verification evidence for the follow-up implementation change; verify the follow-up can be proposed without re-litigating the taxonomy.
- [x] 3.3 If no capability is selected, document blockers and required follow-up evidence; verify the decision prevents implementation work until blockers are resolved.
- [x] 3.4 Verify `openspec/changes/select-first-generator-capability-slice/specs/generator-capability-selection/spec.md` still matches the selection behavior and update it if the externally visible planning contract changes.

## Implementation

- [x] 4.1 Update only planning artifacts, docs, and non-invasive evidence characterization; verify no `packages/**` business code is modified.
- [x] 4.2 Keep runtime generation out of scope; verify no `project-generator` output behavior, runtime Design IR schema, visual thresholds, provider credential requirements, or accepted experiment baselines are modified.
- [x] 4.3 Update documentation if apply discovers a mismatch with architecture docs; verify any accepted drift has an explicit follow-up.

## Verification

- [x] 5.1 Run `openspec validate select-first-generator-capability-slice --strict` and verify it passes, or record any validation limitation with the exact command output.
- [x] 5.2 Run `openspec status --change select-first-generator-capability-slice` and verify all required artifacts are complete.
- [x] 5.3 Run `git diff --check -- openspec/changes/select-first-generator-capability-slice docs/requirements/select-first-generator-capability-slice.md openspec/schemas/spec-driven openspec/config.yaml` and verify there are no whitespace errors.
- [x] 5.4 Record verification evidence in the planning artifacts and verify it is sufficient to support completion claims.

## Architecture Drift Check

- [x] 6.1 Confirm implementation still matches `docs/architecture/project-generator.md`, `docs/architecture/design-ir.md`, `docs/architecture/design-understanding.md`, `docs/architecture/verification-loop.md`, and `docs/architecture/project-generator-capability-system-adversarial-review.md`, or update the docs.
- [x] 6.2 Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`, or regenerate them.
- [x] 6.3 Confirm specs, docs, code, evidence, and baselines are synchronized, or record accepted drift with follow-up.
- [x] 6.4 Confirm skipped checks include a reason.
