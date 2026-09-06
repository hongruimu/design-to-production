# Tasks: <change-id>

## Change Guardrails

- [ ] Source-of-truth ownership is unchanged or explicitly updated.
- [ ] This change does not create a second interpretation of the same fact.
- [ ] Forbidden behavior has a test, or an explicit N/A reason is recorded.
- [ ] Affected templates, policies, docs, and current project replay were checked when relevant.
- [ ] Completion claims are backed by fresh verification evidence.
- [ ] Visual diff hard gate is classified as required or not-applicable; if required, skipped or follow-up visual diff evidence blocks completion.
- [ ] Issue analysis governance is applied when non-trivial issues affect claims, gates, architecture, baselines, promotion, workflow routing, or evidence sufficiency; otherwise record `N/A + reason`.

## Generator Capability Work Mode

- [ ] If this change modifies `packages/project-generator/**`, claims generator capability work, evaluates readiness, updates accepted baselines, or runs discovery probes, declare exactly one mode: `implementation-iteration`, `promotion-readiness`, `baseline-sync`, or `discovery-probe`; otherwise record `not-applicable + reason`.
- [ ] Record why this mode is appropriate and why the other modes are excluded from this change.
- [ ] Record mode-specific allowed actions, forbidden actions, required evidence gates, allowed claims, forbidden claims, output-affecting status, Visual Diff Hard Gate status, and stop/split conditions.
- [ ] Verify implementation completion, promotion readiness, accepted baseline replacement, and stable mismatch reduction are not collapsed into one claim.
- [ ] If the mode is ambiguous or mixed, stop before execution and split or clarify the change.

## Issue Analysis Governance

- [ ] Classify non-trivial issues with one or more problem types, or record that no trigger occurred.
- [ ] Map each non-trivial issue to affected gates, including safety, delta, capability effect, baseline sync, promotion, archive, or workflow routing when relevant.
- [ ] Record observed evidence, root cause or `Unclassified`, adversarial objections, decision, minimal fix, durable fix, and verification evidence.
- [ ] Record allowed claims and forbidden claims before marking the issue resolved.
- [ ] Route durable updates to the right owner: OpenSpec, GSD, Agent Fabric, architecture docs, or inline response.

## Decision Governance

- [ ] If this change modifies `packages/project-generator/**` or claims generator capability, visual-fidelity, or mismatch improvement, `proposal.md#decision-context` records the consumed decision context; otherwise it records `not-applicable` with a reason.
- [ ] The candidate capability maps to one of the thirteen generator problem-space categories or remains `unclassified` with a blocking or non-blocking rationale.
- [ ] Open high-impact `unclassified` findings block promotion claims until classified, explicitly scoped out, or resolved by evidence.
- [ ] Implementation success and capability promotion are evaluated separately.
- [ ] The change does not hard-code any prior decision change as a universal prerequisite.

## Characterize

- [ ] Record current behavior, baseline, or evidence and verify concrete source paths or skipped-evidence reasons are listed.
- [ ] Identify impacted project boundaries and required reads and verify protected scopes are not silently crossed.
- [ ] Record `unclassified` items or explain why none apply and verify high-impact unknowns have blocking rules.

## Select

- [ ] Confirm this is the smallest safe slice and verify broader work is explicitly deferred.
- [ ] Record alternatives rejected and why and verify selection evidence is cited.
- [ ] Confirm stop, split, or re-scope conditions and verify they are actionable.

## Contract

- [ ] Update facts and contracts and verify changed APIs, schemas, artifacts, or documentation contracts are explicit.
- [ ] Record compatibility, migration, unsupported, degraded, or legacy behavior and verify fallback expectations are documented.
- [ ] Update OpenSpec specs when behavior changes and verify `openspec validate <change-id> --strict` passes or the limitation is recorded.

## Implementation

- [ ] Update planning artifacts and verify proposal, design, specs, and tasks stay synchronized.
- [ ] Update runtime generation if needed and verify business-code scope is authorized by this change.
- [ ] Update documentation and verify docs match implemented behavior or accepted drift is recorded.

## Verification

- [ ] Run project checks and verify command output is captured or skipped with a reason.
- [ ] For output-affecting `packages/project-generator/**` changes, record generated project artifacts, browser render evidence, target and generated screenshots, and visual diff or mismatch report with threshold, viewport, command, timestamp, and artifact paths.
- [ ] Verify unit tests, OpenSpec validation, Agent Fabric doctor, and generated-runtime drift checks are not used as substitutes for required visual diff evidence.
- [ ] Verify generated artifacts have no drift and record the exact comparison or generation command used.
- [ ] Record evidence in planning verification and verify it is sufficient to support completion claims.

## Architecture Drift Check

- [ ] Confirm implementation still matches relevant architecture docs, or update the docs.
- [ ] Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`, or regenerate them.
- [ ] Confirm specs, docs, code, evidence, and baselines are synchronized, or record accepted drift with follow-up.
- [ ] Confirm effect drift is absent: output-affecting generator claims are backed by fresh visual diff evidence, or the change is explicitly non-output with a reason.
- [ ] Confirm skipped checks include a reason.
