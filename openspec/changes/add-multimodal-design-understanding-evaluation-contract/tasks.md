# Tasks: add-multimodal-design-understanding-evaluation-contract

## Change Guardrails

- [ ] Confirm `design-understanding` remains the owner of inferred semantic/layout evidence and verify no duplicate authoritative Design IR path is introduced.
- [ ] Confirm multimodal truth and evaluation reports remain sidecar evidence and verify `createDesignIrV0` output is unchanged for identical inputs.
- [ ] Add hard guards or tests proving the change does not call online models, read provider credentials, mutate source acquisition, or route generated output.
- [ ] Review `docs/architecture/design-understanding.md`, `docs/architecture/design-ir.md`, `docs/architecture/source-adapters.md`, and `docs/architecture/project-generator.md` before implementation and record any accepted drift.
- [ ] Capture fresh verification evidence before claiming the offline evaluation capability complete.
- [ ] Record the Visual Diff Hard Gate as `not-applicable` because generated output cannot change; if implementation crosses that boundary, stop and split the change.
- [ ] Apply issue-analysis governance to architecture or evidence-sufficiency findings and record problem type, affected gate, decision, verification, allowed claims, and forbidden claims.

## Generator Capability Work Mode

- [ ] Record work mode as `not-applicable` because the authorized write scope is `packages/design-understanding/**` and no generator capability or output behavior is changed.
- [ ] Record that implementation-iteration, promotion-readiness, baseline-sync, and discovery-probe are excluded because no `packages/project-generator/**` behavior, readiness decision, accepted baseline, or generated-output probe is in scope.
- [ ] Preserve allowed actions, forbidden actions, evidence gates, claim boundaries, non-output status, Visual Diff Hard Gate status, and stop/split conditions from `proposal.md` and `design.md` in execution evidence.
- [ ] Verify offline evaluation completion is not represented as provider integration, Design IR integration, generator promotion, accepted baseline replacement, or stable mismatch reduction.
- [ ] Stop execution if online model calls, default Design IR mutation, source-adapter changes, project-generator changes, or generated-output evidence becomes necessary.

## Issue Analysis Governance

- [ ] Characterize the structure-first architecture assumption as an architecture/evidence-sufficiency issue and cite current semantic, provider-depth, and screenshot evidence paths.
- [ ] Map findings to the authoritative Design IR and design-understanding evidence gates; record why generator safety, delta, baseline-sync, and promotion gates are not affected in this slice.
- [ ] Record observed evidence, remaining `Unclassified` provider/model questions, adversarial objections to human-authored truth, selected minimum slice, and durable follow-up boundaries.
- [ ] Record allowed claims and forbidden claims in the phase verification evidence before marking the issue resolved.
- [ ] Route durable behavior to OpenSpec, implementation evidence to GSD, architecture boundaries to docs, and structural workflow checks to Agent Fabric only when mechanically enforceable.

## Decision Governance

- [ ] Confirm `proposal.md#decision-context` records generator capability governance as `not-applicable` and verify no generator capability, visual-fidelity, or mismatch-improvement claim is introduced.
- [ ] Classify the problem as upstream design understanding / visual hierarchy / semantic section interpretation rather than one of the generator implementation categories.
- [ ] Keep future Vision LLM performance, provider selection, responsive inference, and Design IR merge policy `Unclassified` and blocked from production claims.
- [ ] Evaluate contract implementation success separately from any later decision to adopt a multimodal provider or modify default Design IR.
- [ ] Verify fixture identity is used only for evidence lookup and never as a classification selector.

## Characterize

- [ ] Record the existing Experiment 03 Hero structure-only role, layout, text/action, asset, confidence, provenance, and ambiguity facts with concrete source paths.
- [ ] Select and record one existing Experiment 03 Hero screenshot/source evidence set and one Feature negative-control screenshot/source evidence set without modifying `packages/source-adapters/**`.
- [ ] Record current screenshot usage as degraded visual-region evidence and confirm no current model-independent visual truth comparison contract exists.
- [ ] Document unresolved questions about future model accuracy, prompt behavior, provider choice, responsive inference, and production merge policy as non-blocking `Unclassified` follow-ups.

## Select

- [ ] Confirm the implementation slice is limited to provider-neutral contracts, human-authored fixtures, deterministic comparison, sidecar reporting, focused tests, and architecture docs.
- [ ] Record why direct Vision LLM integration, default Design IR merging, broad Experiment 03 coverage, cross-experiment evaluation, and traditional CV/OCR are deferred.
- [ ] Verify selection evidence cites existing Experiment 03 screenshot, structure, provider-depth, and semantic evidence rather than assumptions about Figma official AI behavior.
- [ ] Confirm actionable split conditions for online provider integration, source acquisition changes, Design IR integration, or generated-output validation.

## Contract

- [ ] Define versioned JSON-compatible contracts for human-authored visual truth, normalized structure observation, dimension outcomes, and sidecar evaluation reports in a focused `design-understanding` module.
- [ ] Define stable enums and validation for role, hierarchy, layout, text/action roles, asset roles, confidence, ambiguity, provenance, conflict, and unsupported states.
- [ ] Define deterministic dimension comparison rules for `agreement`, `missing-structure-fact`, `incorrect-structure-fact`, `structure-visual-conflict`, `ambiguous`, and `unsupported`.
- [ ] Define portable fixture identity and evidence validation, including workspace-relative paths and optional hashes; verify missing or mismatched evidence fails before scoring.
- [ ] Define compatibility rules proving the evaluator is additive, sidecar-only, and does not change `createDesignIrV0` or downstream generator input.
- [ ] Verify `openspec validate add-multimodal-design-understanding-evaluation-contract --strict` passes before implementation completion.

## Implementation

- [ ] Add failing tests for the Hero positive fixture, Feature negative control, deterministic repeat evaluation, missing evidence, provider-specific field rejection, conflict reporting, and unchanged default Design IR.
- [ ] Implement the pure multimodal evaluation contracts and evaluator under `packages/design-understanding/src/` without filesystem writes, network calls, environment variables, provider SDKs, or prompt logic.
- [ ] Export the additive evaluator API through `packages/design-understanding/src/index.ts` without changing existing exports or behavior.
- [ ] Add human-authored Hero and Feature fixtures under `packages/design-understanding/test/fixtures/multimodal-design-understanding/` with traceable read-only evidence references.
- [ ] Add a focused test file under `packages/design-understanding/test/` that validates per-dimension results, summary counts, negative-control behavior, stable ordering, claim boundaries, and fixture validation.
- [ ] Update `docs/architecture/design-understanding.md` and `docs/architecture/design-ir.md` to describe sidecar multimodal evidence, human-authored truth, and deferred default IR integration.
- [ ] Keep proposal, delta spec, design, and tasks synchronized with any implementation-time contract adjustment before continuing.

## Verification

- [ ] Run `node --test --experimental-strip-types packages/design-understanding/test/multimodal-evaluation.test.ts` and capture the result in phase verification evidence.
- [ ] Run `npm test --prefix packages/design-understanding` and capture the full package regression result.
- [ ] Run deterministic repeat evaluation or snapshot comparison and record the exact command and report identity proving stable ordered output.
- [ ] Run `openspec validate add-multimodal-design-understanding-evaluation-contract --strict` and record the result.
- [ ] Run `git diff --check` and a protected-path guard confirming no changes under `packages/source-adapters/**`, `packages/project-generator/**`, generated apps, screenshots, accepted baselines, or visual thresholds.
- [ ] Run `agent-fabric doctor --target .` and `agent-fabric generate --target . --runtime all --check`; if the CLI is unavailable, stop handoff completion and report the exact provisioning requirement instead of treating the checks as passed.
- [ ] Record Visual Diff Hard Gate as `not-applicable` with evidence that generated output paths are unchanged; do not substitute unit tests or OpenSpec validation for visual evidence if that condition becomes false.
- [ ] Record all verification artifacts and exact allowed/forbidden claims in GSD `VERIFICATION.md` before handoff completion.

## Architecture Drift Check

- [ ] Confirm implementation matches `docs/architecture/design-understanding.md` and `docs/architecture/design-ir.md`, or update those docs in the same change.
- [ ] Confirm `source-adapters` remains the owner of captured screenshot/source facts and `project-generator` remains the owner of code emission decisions.
- [ ] Confirm `AGENTS.md` required reads still match `agent-workflow/agents.json`; regenerate runtime instructions only if registry facts changed.
- [ ] Confirm OpenSpec spec, architecture docs, package exports, fixtures, tests, and GSD evidence describe the same sidecar-only contract.
- [ ] Confirm no accepted visual baseline, screenshot, generated source, or threshold changed and record the protected-path comparison command.
- [ ] Confirm skipped checks include explicit reasons and that unavailable Agent Fabric or fixture evidence blocks completion rather than becoming follow-up evidence.
