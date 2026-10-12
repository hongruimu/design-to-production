# Issue Analysis: Phase 03 Ambiguity And Phase 04 Migration

Date: 2026-10-10

Problem: The user-approved Phase 03 bridge could not satisfy GSD planning discovery because the legacy directories `experiment-03-design-ir-source-consumption`, `experiment-03-multipage-generation-visual-evidence`, and `experiment-03-provider-source-preparation-workflow` were also parsed as Phase 03 candidates. During compatibility inspection, invoking `state begin-phase` without required arguments additionally projected null phase values into `.planning/STATE.md`.

Problem Type: Workflow Gap + Workflow State Projection Defect.

Affected Gate: Workflow Routing Gate, ROADMAP phase discovery, STATE consistency, and planning readiness.

Evidence Observed:
- `find-phase 03` returned four ambiguous matches: the intended `.planning/phases/03` directory plus three historical `experiment-03-*` directories.
- `init.plan-phase 03` therefore returned no phase directory or context even after the ROADMAP entry existed.
- `find-phase 04` returned no conflicting directory before migration.
- `agent-fabric handoff start --phase 04 --write` created a valid replacement bridge under `.planning/phases/04`.
- The exploratory `state begin-phase` invocation changed current phase/status fields to null/executing despite receiving no phase arguments; the fields were repaired from the approved OpenSpec and ROADMAP facts.

Root Cause: The installed GSD phase matcher interprets historical `experiment-03-*` names as project-code-prefixed Phase 03 directories and refuses ambiguous routing. Agent Fabric resolves only the explicit `.planning/phases/<phase-id>` path. The GSD state command also does not fail closed when required begin-phase arguments are omitted.

Adversarial Objections:
- Objection: Keep Phase 03 and let the planner choose the exact directory.
  Response: `init.plan-phase 03` fails before planning because phase discovery refuses all ambiguous candidates.
- Objection: Rename historical `experiment-03-*` directories.
  Response: They are execution history outside this requirement and renaming them would create broad traceability drift.
- Objection: Configure a project code or patch the GSD matcher.
  Response: Either option changes project-wide workflow semantics or vendor-managed runtime behavior for a local numbering collision.

Decision: With explicit user approval, migrate the active requirement from Phase 03 to conflict-free Phase 04. Keep `.planning/phases/04` as the single bridge directory, update ROADMAP and STATE to Phase 04, and remove the obsolete Phase 03 bridge artifacts. Preserve the OpenSpec change id unchanged.

Minimal Fix: Register Phase 04 in ROADMAP, synchronize STATE, validate GSD phase discovery and Agent Fabric bridge state, and remove `.planning/phases/03` after the replacement passes.

Durable Fix: Future numeric phase selection should run a GSD directory-ambiguity preflight before Agent Fabric handoff creation. Agent Fabric and GSD should eventually share phase-directory resolution and required-argument validation.

Verification Evidence:
- `find-phase 04` and `init.plan-phase 04` resolve `.planning/phases/04` with context and handoff artifacts.
- `roadmap.get-phase 04`, `roadmap validate`, and `state validate` pass.
- Agent Fabric doctor and all-runtime generation checks pass.
- `.planning/phases/03` no longer exists after migration.

Allowed Claims: Phase 04 is consistently registered in ROADMAP, STATE, and the Agent Fabric bridge and is ready for GSD planning.

Forbidden Claims: A GSD plan exists, implementation has started, the upstream matcher ambiguity is fixed, or GSD health is globally warning-free.

---

# Issue Analysis: Live Capture Cannot Reach Replay-Passed Evidence State

Date: 2026-10-10

Problem: The live CLI successfully captured both selected-provider responses and the replay CLI independently produced deterministic Hero and Feature reports, but the implementation has no path that appends those replay results to the live capture ledger and transitions the canonical evidence status from `fresh-live-captured` to `fresh-live-passed`.

Problem Type: Evidence Gap + Implementation Defect.

Affected Gate: Plan 04-03 Task 3 evidence gate, deterministic recorded-response replay gate, Plan 04-04 precondition, handoff readiness, and Archive Gate.

Evidence Observed:
- Hero and Feature live calls both returned the exact required response model and persisted immutable raw response hashes.
- Two credential-free replay runs per fixture produced byte-identical evidence files and identical observation/report hashes.
- `packages/design-understanding/test/fixtures/visual-model-evaluation/replay-evidence.json` remains `fresh-live-captured` and uses `records`, while the Plan 04-03 verifier requires `fresh-live-passed` with two `providerCalls`.
- `runReplay` currently rejects every existing evidence path, so it cannot enrich the canonical live ledger after capture.

First-Principles Impact: Successful external calls and deterministic temporary replay are insufficient durable proof unless the canonical evidence artifact binds the two provider calls to both replay identities and benchmark reports. Advancing without that binding would convert transient console evidence into an unsupported completion claim.

Root Cause: Live capture and replay were implemented as isolated write-once operations. The planned aggregation transition from two captured live records to a closed live-plus-replay evidence ledger was omitted.

Adversarial Objections:
- Objection: Mark `LIVE_REPLAY_EVIDENCE.md` as passed because the temporary replay commands succeeded.
  Response: The canonical JSON would still lack replay reports and would fail the Plan 04-03 structural verifier.
- Objection: Manually rename `records` to `providerCalls` and change the status.
  Response: That would not bind the canonical artifact to replay observation/report hashes and would be non-reproducible.
- Objection: Store only the replay hashes.
  Response: Plan 04 requires normalized observations and benchmark reports for both governed fixtures, not hash-only assertions.

Decision: Extend replay mode so an existing valid two-call live capture ledger may accept exactly one replay record per fixture. Preserve exclusive creation for standalone replay outputs. Finalize to `fresh-live-passed` only after both fixture replay records exist and their response hashes match their corresponding provider calls.

Minimal Fix: Add a strict canonical-ledger aggregation path, regression tests for partial/final transitions and duplicate rejection, then run replay for Hero and Feature into the canonical evidence path.

Durable Fix: Keep the transition encoded in the CLI with closed schema checks and atomic writes so future live evidence cannot rely on manual ledger editing.

Verification Evidence: Focused CLI tests, full package tests, two byte-identical offline replays per fixture, Plan 04-03 branch verifier, raw response hash checks, and secret scan must all pass.

Allowed Claims: After all gates pass, the exact selected Hero and Feature calls were captured and their immutable responses replay deterministically under the provider-neutral evaluation contract.

Forbidden Claims: Provider superiority, benchmark agreement, production readiness, default Design IR improvement, generated-output improvement, stable visual mismatch reduction, baseline replacement, or generator promotion.

---

# Issue Analysis: JDCloud Model Probe Parameter Failure

Date: 2026-10-10

Problem: The user-run `test.sh` model probe returned HTTP 400 with `Account invalid` and `参数解析失败` while attempting `GET https://modelservice.jdcloud.com/v1/models/GPT-5.6-sol` with a bearer token.

Problem Type: External Constraint + Provider Configuration Defect + Workflow Selection Evidence Gap.

Affected Gate: Phase 04 provider/model selection checkpoint, credential-gated execution gate, response identity evidence, and Workflow Routing Gate.

Evidence Observed:
- `/tmp/dtp-openai-model-check.json` contains `status: INVALID_ARGUMENT`, `code: 400`, `cause: Account invalid`, and `message: 参数解析失败`.
- The user confirmed the credential is a JoyBuilder general/pay-as-you-go API key, not a coding-plan key; the documented base URL family is therefore `/v1`, not `/coding/openai/v1`.
- `test.sh` calls `GET /v1/models/GPT-5.6-sol`, while the documented general model-service flow uses inference operations such as `POST /v1/chat/completions`; the current probe does not establish that the shared gateway supports OpenAI's model-metadata operation.
- The exact JoyBuilder model call value and account/model authorization for `GPT-5.6-sol` remain unverified.
- JDCloud documents additional account prerequisites for general API-key use, including an enabled key, account prerequisites, and sufficient balance; the current failed metadata request cannot distinguish those causes from the unsupported operation/model value.

First-Principles Impact: The failed request proves neither OpenAI model availability nor live visual-model capability. Treating it as an OpenAI-provider check would conflate an OpenAI-compatible JDCloud gateway, an unverified key type, an unverified service path, and an unverified model id.

Root Cause: The base URL family is consistent with the confirmed general/pay-as-you-go key, but the script uses an unverified OpenAI model-metadata operation and an unverified model call value instead of a documented JDCloud inference operation. Account/key/model authorization may be a second constraint, but it cannot be classified until a documented inference request is attempted. The immediate failure occurs before any model inference or response-identity check.

Adversarial Objections:
- Objection: The bearer token must simply be wrong.
  Response: A disabled or ineligible key remains possible, but the request also uses an unverified operation/model, so token replacement alone would not establish a valid probe.
- Objection: JDCloud is only a transparent OpenAI proxy.
  Response: The documented product uses JDCloud-specific base paths, plan-scoped keys, and a provider-controlled model list; it must be treated as a distinct provider adapter and evidence source.

Decision: Do not accept this response as provider/model selection evidence. Keep the general `/v1` base family, obtain the exact JoyBuilder model call value from the user's console/model page, then test it through the documented `POST /v1/chat/completions` inference operation. If JDCloud is intentionally selected, record it as a JDCloud OpenAI-compatible provider rather than direct OpenAI.

Minimal Fix: Replace `GET /v1/models/...` with a minimal `POST /v1/chat/completions` request using the exact model call value shown in JoyBuilder, then classify any remaining account/key error separately.

Durable Fix: The Phase 04 adapter and user-only probe must bind provider id, product/base URL, key type, model id, operation, and response identity in one immutable run manifest; OpenAI-compatible transport must not imply OpenAI provider identity.

Verification Evidence: A successful documented inference request must return HTTP 200, the selected provider/model identity, a raw response artifact and SHA-256, with no secret persisted. A metadata-only or failed gateway request is insufficient.

Allowed Claims: The current JDCloud probe failed during gateway account/parameter validation before inference.

Forbidden Claims: The OpenAI key is invalid, `GPT-5.6-sol` is unavailable everywhere, JDCloud supports the selected vision/structured-output contract, or fresh-live evidence exists.

Follow-up Evidence (2026-10-10):
- The user executed a documented-style `POST /v1/chat/completions` request with the general/pay-as-you-go JDCloud API key and received HTTP 200.
- The provider returned response id `chatcmpl-EXLOCkOX44fvuYqbbBf9igQt0tqMQ`, response model `gpt-5.6-sol-2026-07-09`, and content `OK`.
- This confirms the account/key can execute a text inference through the JDCloud OpenAI-compatible gateway and identifies the provider-returned model snapshot.
- It does not yet confirm image input, strict structured output, fixture transmission approval, raw-response retention approval, or Phase 04 fresh-live Hero/Feature evidence.

Updated Decision: Treat the original failure as an unsupported probe-operation defect rather than a rejected account. Continue provider selection as `jdcloud-openai-compatible` only after the exact configured model call value is confirmed and image-input plus structured-output capability probes pass for the returned model family.

Updated Allowed Claims: JDCloud general API-key text inference is available for the tested model route, and the response reported model snapshot `gpt-5.6-sol-2026-07-09`.

Updated Forbidden Claims: Vision capability, structured-output capability, deterministic visual observations, fresh-live fixture evidence, direct OpenAI provider identity, or production readiness.

Fresh-Live Attempt Evidence (2026-10-10):
- The user executed the generated Hero and Feature live CLI commands with the user-owned JDCloud key.
- Both calls returned CLI status `provider-failure`, reason `provider-http-400`, and exit code `1`.
- No manifest, raw response, or replay-evidence artifacts were created; the failure occurred before persistence and normalization.
- The existing adapter discarded the provider error body on non-2xx responses, so the observed evidence cannot yet distinguish image-input rejection, structured-output rejection, sampling-parameter rejection, schema rejection, or another request-field incompatibility.

Fresh-Live Attempt Decision: Preserve the failed-call evidence as an execution-time provider compatibility blocker. Add allow-listed, credential-redacted provider diagnostics without changing request semantics, then perform one Hero-only diagnostic retry. Do not run Feature again until the failed request field is classified and corrected.

Fresh-Live Attempt Allowed Claims: The JDCloud gateway rejected the current image-plus-strict-schema request with HTTP 400 before any evidence artifact was persisted.

Fresh-Live Attempt Forbidden Claims: The model lacks image support, the model lacks structured output, a specific request field is invalid, the adapter is fixed, or fresh-live evidence exists.

Hero Diagnostic Retry Evidence (2026-10-10):
- The user reran only the Hero command after safe provider diagnostics were added.
- JDCloud returned HTTP 400 with `status=FAILED_RESPONSE` and a nested provider error stating that `temperature=0.0` is unsupported for this model and only the default value `1` is supported.
- The request failed before raw-response persistence, manifest creation, observation normalization, or benchmark evaluation.

Hero Diagnostic Root Cause: The selected adapter explicitly sent `temperature: 0`, but the provider-routed `GPT-5.6-sol` model accepts only its default sampling value. This is a provider-compatibility implementation defect, not a credential, image, schema, or evidence-path failure.

Hero Diagnostic Decision: Remove the `temperature` field from the selected request so the provider applies its required default. Preserve determinism through fixed prompt/schema/image bytes, one call per fixture, immutable raw-response hashing, and deterministic replay rather than claiming deterministic live sampling.

Hero Diagnostic Verification Evidence: The request-shape test must fail while `temperature` is present, pass after it is omitted, and the full package regression must remain green before one Hero retry.

Hero Diagnostic Allowed Claims: The first concrete JDCloud incompatibility is identified as explicit `temperature=0`.

Hero Diagnostic Forbidden Claims: Image input or structured output is supported, the corrected live request succeeds, live output is deterministic, or fresh-live evidence exists.

Hero Schema Retry Evidence (2026-10-10):
- After omitting `temperature`, the user reran only Hero.
- JDCloud advanced to strict response-schema validation and rejected `response_format` because `properties.schemaVersion` used `const` without an explicit `type`.
- The failure remained pre-inference-evidence: no manifest, raw response, normalized observation, or benchmark artifact was created.

Hero Schema Root Cause: The repository schema is valid general JSON Schema, but the provider's strict structured-output subset requires every `const` node to declare its primitive `type`. The same pattern also existed in fixed dimension names and the `unknown` sentinel.

Hero Schema Decision: Add explicit `type: string` to every string-valued `const` node and enforce the provider subset with a recursive contract test. Do not relax the semantic schema or remove strict structured output.

Hero Schema Verification Evidence: The recursive schema test failed first at `properties.schemaVersion`; after the fix it must traverse the complete schema without finding an untyped `const`, and the full package suite must remain green.

Hero Schema Allowed Claims: The next concrete compatibility defect is identified and covered by a recursive schema test.

Hero Schema Forbidden Claims: All provider schema-subset constraints are satisfied, the live request succeeds, or fresh-live evidence exists.

Hero Schema-Subset Retry Evidence (2026-10-10):
- After adding explicit types to all `const` nodes, the user reran Hero.
- JDCloud advanced further into schema validation and rejected `oneOf` at `properties.dimensions.prefixItems[0].properties.value` because `oneOf` is not permitted by the provider's strict structured-output subset.
- This is the third sequential provider-compatibility finding after explicit `temperature=0` and untyped `const` nodes; no raw response, manifest, observation, or benchmark artifact has been created.

Problem Type: Architecture Drift + Provider Schema Dialect Gap + External Constraint.

Affected Gate: Credential-gated execution, strict observation-contract enforcement, replay evidence, Phase 04 completion, and Archive Gate.

First-Principles Impact: The semantic observation contract is currently reused directly as the provider wire schema. The provider accepts only a narrower schema dialect, so continuing keyword-by-keyword mutation risks weakening the semantic contract, consuming repeated paid calls, and coupling provider quirks into the provider-neutral contract.

Root Cause: Provider-neutral validation and provider transport constraints are not separated. The runtime validator may support `oneOf`, tuple `prefixItems`, and exact dimension-specific value schemas, while JDCloud's strict structured-output gateway rejects at least `oneOf` and may reject additional tuple/dialect keywords.

Adversarial Objections:
- Objection: Replace `oneOf` with `anyOf` and retry.
  Response: That addresses only the reported keyword and does not classify `prefixItems`, boolean schemas, or other subset restrictions; a fourth blind retry would repeat the same architectural failure mode.
- Objection: Remove strict structured output entirely.
  Response: That would weaken the selected contract and shift malformed-output risk into free-form parsing without evidence that such a downgrade is necessary.

Decision: Stop live retries. Introduce a distinct provider-wire JSON Schema that uses the provider-supported subset and maps into the unchanged provider-neutral observation validator. Keep the semantic contract authoritative; provider output must still pass the stricter local validator before benchmark evaluation. Resume live evidence only after fake-transport tests prove the wire schema contains no unsupported composition/tuple keywords and the mapping preserves all nine ordered dimensions.

Minimal Fix: Not authorized as another keyword-only patch; architecture approval is required before separating wire schema from semantic validation.

Durable Fix: Add an explicit schema projection layer: semantic observation contract -> provider-compatible wire schema -> strict local normalization/validation. Record provider dialect limitations as adapter evidence, not as semantic contract facts.

Verification Evidence Required: RED tests for forbidden provider-wire keywords, all required/typed fields, nine dimension identities, normalization into the unchanged semantic contract, malformed/duplicate/missing dimensions, and unchanged replay/report bytes; then full package regression before one further Hero attempt.

Allowed Claims: JDCloud rejects `oneOf` in strict `response_format`, and direct reuse of the semantic schema is not compatible with the selected provider dialect.

Forbidden Claims: Replacing `oneOf` alone will work, JDCloud lacks structured output, the semantic contract must be weakened, live evidence exists, or Phase 04 can proceed to completion.
