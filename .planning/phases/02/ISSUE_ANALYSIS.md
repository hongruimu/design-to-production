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
