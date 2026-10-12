# Issue Analysis: Multimodal Phase ROADMAP Drift

Date: 2026-10-10

Problem: The active OpenSpec change initially used `add-multimodal-design-understanding-evaluation-contract` as the GSD phase id, but `.planning/ROADMAP.md` contained no phase entry that GSD could parse. The project could not honestly claim `ready-for-planning` while `roadmap.get-phase` rejected the active phase.

Problem Type: Workflow Gap + Architecture Drift.

Affected Gate: Workflow Routing Gate and planning readiness.

Evidence Observed:
- The initial `.planning/STATE.md` and handoff directory used the OpenSpec change id as the phase id.
- `roadmap.get-phase add-multimodal-design-understanding-evaluation-contract` returned `found: false`.
- `roadmap.validate` reported `V004`: no recognizable `### Phase N:` headings.
- `init.plan-phase add-multimodal-design-understanding-evaluation-contract` found the directory, but the plan workflow later required `roadmap.get-phase` to succeed.
- The repository historically records completed work as change-id checklist entries, while the installed GSD parser accepts numeric or letter-prefixed numeric phase ids such as `2` or `M1`, not arbitrary kebab-case ids.

First-Principles Impact: ROADMAP must provide the phase identity and goal used by GSD planning. A directory-only match is insufficient because planning validates the phase through `roadmap.get-phase`. Adding only another free-form checklist item would hide the drift without satisfying the planning gate.

Root Cause: Agent Fabric defaults `<phase-id>` to the OpenSpec change id, while the installed GSD roadmap parser requires a phase-detail heading whose id matches `[A-Za-z]?\d...`. This project retained a custom change-id checklist ROADMAP and therefore never supplied a canonical GSD phase entry for the new handoff.

Adversarial Objections:
- Objection: Add the change id as another checklist bullet.
  Response: That satisfies a text search but `roadmap.get-phase` still fails, so planning remains blocked.
- Objection: Run `$gsd-phase` and accept the generated integer directory.
  Response: The initial handoff already owned a change-id directory, and an uncoordinated add would create a second phase directory without updating Agent Fabric bridge identity.
- Objection: Modify the bundled GSD parser to accept arbitrary kebab-case ids.
  Response: Project-local provider capability code is generated/vendor-managed and must not be hand-patched for one workspace.

Decision: Register the change as canonical GSD phase `02` under a dedicated active phase queue, rerun Agent Fabric handoff with `--phase 02`, and remove the obsolete change-id and `M1` handoff directories after the new bridge passes validation.

Minimal Fix: Add `### Phase 02:` with goal, dependency, OpenSpec change mapping, status, and plan count; migrate the handoff bridge and STATE phase identity to `02`.

Durable Fix: Use GSD-compatible phase ids for future active phases while retaining OpenSpec change ids as explicit mappings inside each phase section. A future Agent Fabric/GSD integration change may automate this mapping, but provider runtime code is not modified here.

Verification Evidence:
- `roadmap.get-phase 02` returns `found: true` with the expected goal.
- `roadmap.validate` no longer reports `V004`.
- `init.plan-phase 02` resolves `.planning/phases/02` and its context.
- `.planning/STATE.md`, `.planning/phases/02/OPEN_SPEC_HANDOFF.md`, and ROADMAP agree on phase `02` and the same OpenSpec change.
- Agent Fabric doctor, runtime generation check, OpenSpec strict validation, and `git diff --check` pass.
- The obsolete change-id handoff directory was removed after the `M1` bridge passed validation.
- GSD health continues to emit `W005` because Agent Fabric requires the phase directory to equal the phase id (`.planning/phases/02`) while the GSD health convention prefers `NN-name`. This is accepted non-blocking integration drift: `roadmap.get-phase`, `roadmap.validate`, `init.plan-phase`, STATE projection, and Agent Fabric handoff checks all pass. Eliminating it requires a future Agent Fabric/GSD directory-resolution change rather than a workspace-specific alias or provider patch.

Allowed Claims: ROADMAP, STATE, and the handoff bridge consistently register the active requirement as GSD phase `02`; the change is ready for GSD planning. The remaining `W005` directory-style warning is documented and non-blocking for this phase.

Forbidden Claims: GSD health is globally warning-free, a GSD plan exists, implementation has started, multimodal evaluation is implemented, or the project-wide historical ROADMAP has been fully migrated to canonical GSD format.

---

# Issue Analysis: Canonical Multi-Plan Naming vs Agent Fabric Singular Plan Gate

Date: 2026-10-10

Problem: Phase 02 now has three canonical GSD plan files named `02-01-PLAN.md`, `02-02-PLAN.md`, and `02-03-PLAN.md`, while the local Agent Fabric `handoff ready` implementation requires `.planning/phases/02/PLAN.md` and does not inspect canonical numbered plans.

Problem Type: Workflow Gap + Dependency Conflict.

Affected Gate: Workflow Routing Gate and Agent Fabric pre-execute handoff-ready gate.

Evidence Observed:
- All three numbered plans pass `frontmatter.validate --schema plan` and `verify.plan-structure` with two tasks each and no warnings.
- `init.execute-phase 02` discovers the three canonical numbered plans.
- `./node_modules/.bin/agent-fabric handoff ready --target . --change add-multimodal-design-understanding-evaluation-contract --phase 02 --check` fails with `ERROR .planning/phases/02/PLAN.md is required`.
- Local Agent Fabric source hard-codes `${phasePath}/PLAN.md` in `src/core/handoff.ts`.
- Local GSD accepts bare `PLAN.md` as an executable plan in addition to numbered plans, so adding a bridge file would create a fourth schedulable plan with an empty/colliding plan id rather than a harmless manifest.

First-Principles Impact: The pre-execute bridge must understand the same canonical plan set that the executor schedules. Satisfying one tool by adding a duplicate executable artifact would make execution ambiguous and could duplicate or reorder work.

Root Cause: Agent Fabric currently implements the older singular-plan convention, while the installed GSD planner/executor uses canonical `{phase}-{plan}-PLAN.md` multi-plan artifacts.

Adversarial Objections:
- Objection: Add `.planning/phases/02/PLAN.md` as an index.
  Response: GSD treats bare `PLAN.md` as canonical executable input, so the index becomes an unintended fourth plan.
- Objection: Collapse all work into one singular plan.
  Response: That violates the requested canonical naming, 2-3 task/context-budget rules, tracer-first dependency split, and exact evidence-before-contract ordering.
- Objection: Patch Agent Fabric in `../agent-fabric`.
  Response: That is outside the selected project write scope and outside this phase contract.

Decision: Preserve the three canonical GSD plans, do not create a duplicate bare plan, and stop before execution until Agent Fabric accepts canonical numbered plans or an explicit non-executable plan index contract exists.

Minimal Fix: Update the Agent Fabric handoff-ready reader to accept the canonical numbered plan set under `.planning/phases/02/*-PLAN.md`, validate required metadata/OpenSpec Coverage for each plan, and evaluate the set as one phase bridge.

Durable Fix: Define a shared plan-discovery contract between Agent Fabric and GSD so bridge validation and execution use the same canonical enumerator and cannot drift between singular and multi-plan conventions.

Verification Evidence:
- GSD plan schema and structure validation: pass for all three files.
- ROADMAP validation and phase lookup: pass.
- Agent Fabric handoff-ready: blocked only by missing legacy singular path.
- `git diff --check`: pass.

Allowed Claims: Phase 02 has a complete, source-audited, canonical three-plan GSD plan set with explicit waves, dependencies, evidence gates, protected boundaries, and bounded claims.

Forbidden Claims: Agent Fabric handoff-ready passes, Phase 02 is safe to execute, implementation has started, or a legacy singular bridge file can be added without changing GSD execution behavior.

Resolution Update (2026-10-10): The linked Agent Fabric source at `../agent-fabric` now discovers either legacy `PLAN.md` or a canonical sorted `*-PLAN.md` set, rejects mixed formats, validates every plan, aggregates all plans for Visual Diff Hard Gate classification, and applies the same discovery contract to archived handoffs. `npm run verify` passes 78/78 tests in the Agent Fabric repository, and the real Phase 02 `agent-fabric handoff ready --target . --change add-multimodal-design-understanding-evaluation-contract --phase 02 --check` command now passes all three plans. This resolves the local pre-execute blocker because this workspace consumes Agent Fabric through `file:../agent-fabric`; the fix is not yet committed or published as a package release.

Resolved Allowed Claims: The locally linked Agent Fabric implementation and this workspace agree on the three canonical Phase 02 plans, and the handoff-ready gate passes locally.

Resolved Forbidden Claims: The Agent Fabric fix is committed, released to npm, or available to workspaces that do not consume the linked source; Phase 02 implementation has started.

---

# Issue Analysis: GSD Planned-Phase State Projection Drift

Date: 2026-10-10

Problem: After Phase 02 planning passed review, `state.planned-phase --plans 3` updated the `STATE.md` body to three plans but left frontmatter `total_plans_in_phase: 0`. A subsequent `state.sync` reported success with no changes, while `state.validate` continued to report plan-count mismatch `S005`.

Problem Type: Workflow State Projection Gap.

Affected Gate: Planning completion state consistency and future execution routing.

Evidence Observed:
- `.planning/STATE.md` Current Position records `Total Plans in Phase: 3`.
- `init.execute-phase 02` discovers exactly three canonical plans.
- `state-snapshot` continued to report `total_plans_in_phase: 0` because it reads frontmatter.
- `state.validate` reported `S005: Plan count mismatch: STATE.md says 0 plans, disk has 3`.
- `state.sync --verify` reported no changes, and `state.sync` reported `synced: true` without correcting the field.

Root Cause: The installed GSD state transition updated the body plan count but preserved stale frontmatter for this customized Agent Fabric state document; the sync path did not reconcile that field from the body or disk.

Decision: Apply the smallest workspace-local projection repair by setting frontmatter `total_plans_in_phase` to the verified count of three. Preserve the blocked handoff status and do not mark the phase ready to execute while Agent Fabric handoff-ready still fails.

Verification Evidence:
- `init.execute-phase 02` lists `02-01-PLAN.md`, `02-02-PLAN.md`, and `02-03-PLAN.md` only.
- `state-snapshot` must report `total_plans_in_phase: 3` after the repair.
- `state.validate` must no longer report `S005`.
- Agent Fabric handoff-ready remains a separate known blocker and is rerun independently.

Allowed Claims: `STATE.md` body, frontmatter, and GSD disk discovery agree that Phase 02 contains three plans; the planning artifacts passed plan review.

Forbidden Claims: Phase 02 is ready to execute, Agent Fabric handoff-ready passes, implementation has started, or the GSD state-sync defect is fixed upstream.

---

# Issue Analysis: Structure-First Evaluation and Evidence Sufficiency

Date: 2026-10-10

Problem: The evaluation compares structure-derived understanding with human-authored visual truth, but the selected current Hero and Feature structure sections are degraded, low-confidence, and missing internal semantic content. Without explicit evidence-sufficiency rules, the phase could mistake absent structure facts for proven incorrect facts, derive truth from benchmark labels, or overstate what a two-fixture comparison establishes.

Problem Type: Evidence Gap + Acceptance Gap + Architecture Drift Risk.

Affected Gate: Authoritative Design IR Contract, Evaluation Evidence Sufficiency Gate, Bounded Acceptance Claims Gate, and Architecture Drift Check.

Evidence Observed:
- `landing-desktop.json` section `14829:2998` is named Hero but its current semantic role is `unclassified`, confidence is `low`, source evidence is `still-unavailable`, and the visual fallback is degraded.
- `features-desktop.json` section `15256:14478` is a Feature section with the same degraded/low-confidence structure condition.
- Archived provider-depth summaries report Hero and Feature family readiness in aggregate, but those summaries are selection evidence and do not replace the exact fixture structure records.
- OpenSpec requires missing structure facts, disagreements, ambiguity, unsupported states, provenance, confidence, and bounded claims to remain distinguishable.
- `docs/architecture/source-adapters.md` keeps captured source artifacts under source-adapter ownership, while `docs/architecture/project-generator.md` forbids downstream reinterpretation of source identity as design intent.

First-Principles Impact: An evaluation is meaningful only if it separates what structure actually observed from what human visual inspection adds. Missing evidence cannot be promoted into an incorrect-fact claim, fixture identity cannot become a classifier, and human truth cannot silently become production Design IR authority.

Root Cause: The available Experiment 03 page-level Design IR fixtures preserve the exact structure-only weakness this phase is intended to measure, but the initial planning artifacts did not explicitly document the evidence-sufficiency classification rules and stage ownership reads needed to prevent over-interpretation.

Adversarial Objections:
- Objection: A section named Hero is enough to label the structure observation as Hero.
  Response: Names and node ids are provenance only; the current semantic record is explicitly `unclassified`, so role remains missing until source-backed structure facts support it.
- Objection: Provider-depth family readiness proves the exact fixture section has complete structure evidence.
  Response: Aggregate readiness supports fixture selection but does not replace the cited page artifact and section-level provenance used by the evaluator.
- Objection: Human-authored truth should override structure because the screenshot is visually obvious.
  Response: The report may identify missing or conflicting evidence, but default Design IR remains unchanged and no automatic merge is authorized.
- Objection: Two fixtures prove general multimodal superiority.
  Response: They prove only the covered offline contract and negative-control behavior; provider effectiveness and broader generalization remain unclassified.

Decision: Use the exact current section records as structure-only observations, preserve absent dimensions as `missing`, author visual truth only from the hash-locked screenshot crops, and require explicit truth metadata before emitting `structure-visual-conflict`. Keep provider-depth summaries as selection/provenance context only. Read `source-adapters.md` and `project-generator.md` in every plan to preserve stage ownership and downstream non-reinterpretation boundaries.

Minimal Fix: Lock the four fixture artifact identities and hashes before RED tests; require normalization to preserve missing, ambiguity, provenance, confidence, and unsupported states; add a Feature negative control; and prove default `createDesignIrV0` and generated output remain unchanged.

Durable Fix: Any later production multimodal integration must use a separate OpenSpec change that defines evidence merge authority, broader fixture/holdout coverage, provider evaluation, downstream Design IR compatibility, and generated-output acceptance evidence.

Verification Evidence:
- Plan 01 aborts before RED execution on any fixture path/hash failure.
- Focused tests distinguish missing, incorrect, expected conflict, ambiguous, and unsupported outcomes.
- Fixture tests reject classification by experiment id, file key, page name, node id, provider, model, or prompt fields.
- Plan 03 compares the exact `createDesignIrV0` function with the execution base, rejects OpenSpec drift, enforces protected/output path guards, and records structured verification evidence.
- Architecture docs are updated within the authorized scope; source-adapters and project-generator remain read-only required references.

Allowed Claims: The covered Hero and Feature fixtures can be evaluated deterministically as structure-only observations against human-authored visual truth, with evidence insufficiency and conflict states preserved explicitly.

Forbidden Claims: Structure-only understanding is generally inadequate, the current fixture labels prove semantic correctness, a Vision LLM improves production Design IR, generated output or visual mismatch improves, human truth overrides default Design IR, or the covered fixtures establish broad multimodal superiority.

---

# Issue Analysis: Missing Phase-Level Summary At Handoff Completion

Date: 2026-10-10

Problem: Phase 02 completed all three canonical plans and produced `02-01-SUMMARY.md`, `02-02-SUMMARY.md`, and `02-03-SUMMARY.md`, but `agent-fabric handoff complete --check` failed because `.planning/phases/02/SUMMARY.md` was absent.

Problem Type: Workflow Gap + Evidence Gap.

Affected Gate: Workflow Routing Gate, handoff completion gate, and Archive Gate.

Evidence Observed:
- `.codex/gsd-core/bin/gsd-tools.cjs query init.execute-phase 02` reports three plans, three summaries, no incomplete plans, and `runnable_count: 0`.
- `./node_modules/.bin/agent-fabric handoff complete --target . --change add-multimodal-design-understanding-evaluation-contract --phase 02 --check` fails with `ERROR .planning/phases/02/SUMMARY.md is required`.
- `../agent-fabric/src/core/handoff.ts` explicitly requires both `VERIFICATION.md` and phase-level `SUMMARY.md` before checking OpenSpec tasks and completion evidence.
- Agent Fabric planning documentation and `.planning/phases/_template/SUMMARY.md` define `SUMMARY.md` as the GSD-owned phase execution summary and handoff note.
- Existing multi-plan summaries record plan-local results but do not satisfy the phase-level completion contract.

First-Principles Impact: A completion bridge needs one canonical phase-level artifact that aggregates delivered behavior, verification, issue decisions, claim boundaries, and the next safe action. Per-plan summaries are execution history, but they do not provide a stable single handoff surface for completion and archive checks.

Root Cause: Inline execution preserved the three plan-specific `*-SUMMARY.md` outputs but did not run the normal GSD phase-finalization step that writes `.planning/phases/<phase>/SUMMARY.md`. The user-required no-commit execution path bypassed the native executor/finalizer that would ordinarily materialize the aggregate phase summary.

Adversarial Objections:
- Objection: Rename one plan summary to `SUMMARY.md`.
  Response: A single plan summary would omit the other waves and would weaken phase-level evidence.
- Objection: Change Agent Fabric to accept any `*-SUMMARY.md` set.
  Response: Agent Fabric deliberately defines one aggregate summary as the completion surface; weakening that contract would make archive evidence fragmented.
- Objection: Treat `VERIFICATION.md` as the summary.
  Response: Verification records proof, while the summary records delivered scope, decisions, issue outcomes, claims, and follow-up routing.

Decision: Preserve all three plan summaries and add one canonical `.planning/phases/02/SUMMARY.md` that aggregates the phase outcome, changed files, decisions, issue-analysis summary, verification identity, claim boundaries, commit policy, and next safe action without redefining OpenSpec facts.

Minimal Fix: Create the aggregate phase summary from existing plan summaries and `VERIFICATION.md`, then rerun `handoff complete --check` to expose any remaining completion gate rather than claiming completion from file presence alone.

Durable Fix: Multi-plan inline or no-commit execution workflows must always include an explicit phase-finalization step that creates `SUMMARY.md` after all `*-SUMMARY.md` files and `VERIFICATION.md` are complete.

Verification Evidence:
- The new `SUMMARY.md` contains the template sections required for phase handoff and cites all three plan summaries.
- `agent-fabric handoff complete --check` is rerun after creation.
- Any subsequent failure is treated as a separate gate and not hidden by the summary fix.

Allowed Claims: Phase 02 has one canonical aggregate execution summary in addition to its three plan-level summaries, and the missing-summary prerequisite is resolved.

Forbidden Claims: Handoff completion passes, the OpenSpec change is ready to archive, OpenSpec tasks are complete, or `.planning/STATE.md` is synchronized until the completion check proves those gates separately.

---

# Issue Analysis: Verification Command Table Column Contract

Date: 2026-10-10

Problem: `VERIFICATION.md` records fresh passing commands, but `agent-fabric handoff complete --check` rejects every row because the table places `Timestamp` first and `Command` second while Agent Fabric interprets the second column as command status.

Problem Type: Evidence Gap + Workflow Gap.

Affected Gate: Verification Evidence Gate and handoff completion gate.

Evidence Observed:
- Completion check reports `command result statuses must be passed, ok, or success` and lists the command strings as invalid statuses.
- `commandResultStatuses(...)` in `../agent-fabric/src/core/handoff.ts` reads the first two Markdown cells and treats cell two as status.
- All recorded commands actually exited zero; the defect is evidence shape, not command failure.

Root Cause: The phase verification table was designed as `Timestamp | Command | Exit | Result`, but the deterministic Agent Fabric contract requires `Command | Status | ...`.

Decision: Reformat the table to `Command | Status | Timestamp (UTC) | Exit | Evidence`, preserving every command, timestamp, exit code, and concise result.

Verification Evidence: Rerun `handoff complete --check`; command evidence must be accepted before any completion claim.

Allowed Claims: The command evidence table conforms to Agent Fabric's deterministic status parser and retains the same underlying proof.

Forbidden Claims: Tests or gates were rerun by the formatting change, or handoff completion passes before the check is rerun.

---

# Issue Analysis: OpenSpec Task Progress Finalization

Date: 2026-10-10

Problem: Implementation, architecture, and verification work satisfy the 57 OpenSpec tasks, but every checkbox remains open because Plan 03 prohibited task mutation during its evidence run. Agent Fabric therefore blocks handoff completion.

Problem Type: Workflow Gap + Evidence State Drift.

Affected Gate: OpenSpec apply completion, handoff completion, Workflow Routing Gate, and Archive Gate.

Evidence Observed:
- `openspec instructions apply --change add-multimodal-design-understanding-evaluation-contract --json` reports `0/57` despite completed code, fixtures, docs, summaries, and passing verification.
- `agent-fabric handoff complete --check` reports `57 unchecked tasks`.
- Focused tests pass 11/11, package tests pass 58/58, strict OpenSpec passes, deterministic report identity is recorded, protected paths pass, architecture docs are synchronized, and Agent Fabric doctor/generation/handoff-ready checks pass.
- The OpenSpec apply skill requires each completed task to be marked immediately once its specified behavior is fully implemented.

First-Principles Impact: OpenSpec tasks are the durable completion ledger. Leaving completed items unchecked makes execution state contradict implementation evidence and prevents safe routing to archive readiness.

Root Cause: The phase separated immutable contract verification from final progress synchronization. Plan 03 correctly proved that OpenSpec requirement text had not drifted, but the finalization step that changes checkbox state after proof was omitted.

Decision: Audit all 57 tasks against current artifacts and evidence, then mark each task complete. Preserve requirement text exactly; only checkbox state may change. Replace the earlier "no OpenSpec diff" final-state assertion with a normalized-content guard proving that, after removing checkbox markers, the task text is byte-equivalent to the base commit.

Minimal Fix: Change all 57 verified task markers from `[ ]` to `[x]`, re-run OpenSpec instructions/status, strict validation, normalized task-text comparison, and handoff completion.

Durable Fix: Future no-commit multi-plan execution must distinguish contract immutability during implementation from OpenSpec task-state synchronization during phase finalization.

Verification Evidence:
- `openspec instructions apply ... --json` reports `57/57` and `all_done`.
- A normalized base/current comparison proves only checkbox state changed in `tasks.md`.
- `agent-fabric handoff complete --check` passes all OpenSpec task checks.

Allowed Claims: All OpenSpec tasks whose behavior is evidenced by the current implementation and verification are synchronized as complete without changing their requirement text.

Forbidden Claims: The change is archived, `.planning/STATE.md` is synchronized, or the task text changed beyond checkbox state until the final guards prove otherwise.

---

# Issue Analysis: Verification Status Literal Compatibility

Date: 2026-10-10

Problem: Agent Fabric handoff completion passes with `VERIFICATION.md` frontmatter `status: pass`, but GSD `phase complete 02` reports that no verification report exists and refuses ROADMAP completion.

Problem Type: Workflow Gap + Evidence State Drift.

Affected Gate: GSD phase completion, ROADMAP completion, STATE projection, and ready-to-archive routing.

Evidence Observed:
- `agent-fabric handoff complete --check` accepts the current report because its command evidence is passing.
- `gsd-tools phase complete 02` fails with `No verification report found — the verify step never completed`.
- Existing completed GSD verification artifacts use frontmatter `status: passed`.
- Phase 02 is the only inspected report using `status: pass`.

Root Cause: The Plan 03 structural assertion used the shorter `pass` literal, while GSD lifecycle discovery recognizes the canonical `passed` status. Agent Fabric does not depend on that frontmatter literal, so the mismatch remained hidden until ROADMAP completion.

Decision: Change only the verification frontmatter literal from `pass` to `passed`. The existing Plan 03 fixed-string check for `status: pass` remains backward-compatible because it matches the prefix of `status: passed`.

Verification Evidence:
- `gsd-tools phase complete 02` succeeds.
- `gsd-tools state complete-phase --phase 02` advances phase progress after ROADMAP completion.
- Agent Fabric handoff completion continues to pass.

Allowed Claims: GSD and Agent Fabric recognize the same verification artifact as passing.

Forbidden Claims: The phase is archived or ready-to-archive until ROADMAP, STATE, OpenSpec, and handoff checks all pass after the literal change.

---

# Issue Analysis: Canonical GSD Verification Name vs Agent Fabric Bridge Name

Date: 2026-10-10

Problem: GSD `verification status 02` and `phase complete 02` do not discover `.planning/phases/02/VERIFICATION.md`, while Agent Fabric handoff completion requires that exact bare path.

Problem Type: Workflow Gap + Evidence Artifact Naming Drift.

Affected Gate: GSD verification discovery, ROADMAP phase completion, STATE projection, Agent Fabric handoff completion, and Archive Gate.

Evidence Observed:
- `gsd-tools verification status 02` reports `missing` and `verification resolve-file 02` returns an empty path.
- GSD `readVerificationStatus` resolves phase-scoped `*-VERIFICATION.md` files without enabling the bare-name fallback.
- Agent Fabric `collectHandoffCompleteReport` hard-codes `.planning/phases/<phase>/VERIFICATION.md`.
- The bare report already passes Agent Fabric and contains all required evidence.

First-Principles Impact: Both runtimes must consume the same proof content. Renaming the report would break Agent Fabric; leaving only the bare name blocks GSD completion and keeps ROADMAP/STATE stale.

Root Cause: Agent Fabric and GSD use different canonical naming contracts for phase verification artifacts. Unlike plan files, verification artifacts are not executable, so a synchronized compatibility copy does not create duplicate execution.

Decision: Preserve `VERIFICATION.md` for Agent Fabric and add `02-VERIFICATION.md` with byte-identical content for GSD phase lifecycle discovery. Generate the canonical copy only after phase summaries and final command evidence are complete, then verify byte equality.

Minimal Fix: Materialize the synchronized `02-VERIFICATION.md`, run GSD verification status, complete ROADMAP phase 02, run state completion, and re-check Agent Fabric against the bare bridge file.

Durable Fix: Agent Fabric and GSD should share a verification-artifact discovery contract, analogous to the resolved multi-plan discovery contract, so one file can satisfy both runtimes.

Verification Evidence:
- `cmp .planning/phases/02/VERIFICATION.md .planning/phases/02/02-VERIFICATION.md` passes.
- `gsd-tools verification status 02` reports `passed`.
- `gsd-tools phase complete 02` and `state complete-phase --phase 02` succeed.
- Agent Fabric handoff completion remains passing.

Allowed Claims: Both local workflow runtimes consume byte-identical Phase 02 verification evidence and their completion gates pass.

Forbidden Claims: The naming drift is fixed upstream, the Agent Fabric sibling change includes this fix, or other workspaces do not need the compatibility artifact.

---

# Issue Analysis: Completion Projection Distortion From Dual Bridge Artifacts

Date: 2026-10-10

Problem: GSD phase completion succeeds after adding the Agent Fabric/GSD compatibility artifacts, but ROADMAP displays `4/3 plans complete` because it counts the required aggregate `SUMMARY.md` as a fourth plan summary, and `state sync` rewrites the readable progress line to 2% using the repository's historical phase inventory while frontmatter correctly records the active phase as 1/1 and 3/3 at 100%.

Problem Type: Workflow State Projection Gap.

Affected Gate: ROADMAP completion readability, STATE consistency, workflow routing, and ready-to-archive handoff.

Evidence Observed:
- `gsd-tools phase complete 02` succeeds and marks all three plan rows complete.
- The same command reports `plans_executed: 4/3` because bare `SUMMARY.md` is an Agent Fabric-required aggregate artifact and an orphan summary under GSD counting rules.
- STATE frontmatter records `completed_phases: 1`, `completed_plans: 3`, and `percent: 100`.
- `state sync` changes only the body progress line to 2%, derived from the repository's broad historical ROADMAP checklist rather than the active one-phase projection.
- `state validate` remains valid with no structural warnings.

Root Cause: The workspace bridges two lifecycle systems with different summary semantics, and its ROADMAP mixes the active canonical numeric phase with historical non-phase checklist entries. Generic GSD projection derives display counts from that mixed inventory.

Decision: Preserve the successful official GSD completion transition and frontmatter values, then apply a workspace-local display repair: set Phase 02 ROADMAP status to completed/ready-to-archive, set plan progress to 3/3, and align the readable STATE progress/session fields with the already-correct frontmatter. Do not delete either required summary artifact.

Verification Evidence:
- ROADMAP phase 02 shows all three plan rows checked and `3/3 plans complete`.
- STATE frontmatter and body both show completed state and 100% active-phase progress.
- `state validate`, `roadmap validate`, OpenSpec strict validation, and Agent Fabric handoff completion pass after repair.

Allowed Claims: Phase 02 completion is consistently projected across ROADMAP, STATE, OpenSpec, GSD evidence, and Agent Fabric handoff state; the next safe point is ready-to-archive.

Forbidden Claims: The underlying cross-runtime counting behavior is fixed upstream, historical ROADMAP inventory has been fully migrated, or the OpenSpec change has already been archived.

---

# Issue Analysis: Post-Archive Global Strict Validation Debt

Date: 2026-10-10

Problem: The required post-archive `openspec validate --all --strict` check exits non-zero because four unrelated main specs contain pre-existing requirement-length warnings.

Problem Type: Evidence Gap + pre-existing specification quality debt.

Affected Gate: Archive Gate final repository-wide strict validation.

Evidence Observed: The archived change and the synchronized `multimodal-design-understanding-evaluation` main spec validate strictly; non-strict all-spec validation passes 25/25; the four strict-failing specs are unchanged in the working tree.

Decision: Preserve the completed archive and do not expand this change into unrelated specification rewrites. Report the repository-wide strict-validation exception explicitly as follow-up debt.

Verification Evidence: `openspec validate multimodal-design-understanding-evaluation --type spec --strict` passes; `openspec validate --all` passes 25/25; Agent Fabric doctor and generated-runtime checks pass; `git diff --check` passes.

Allowed Claims: The selected change is archived, its delta is synchronized to a strictly valid main spec, and Agent Fabric archive state is recorded.

Forbidden Claims: `openspec validate --all --strict` passes or the repository is globally free of OpenSpec warnings.
