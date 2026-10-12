---
phase: "04"
plan: "03"
evidenceStatus: fresh-live-passed
evidenceMode: fresh-live
providerCallCount: 2
replayProviderCallCount: 0
verifiedAt: 2026-10-10T12:37:17Z
---

# Live And Replay Evidence

## Selected Configuration

- Provider: `jdcloud-openai-compatible`
- Configured model: `GPT-5.6-sol`
- Returned model: `gpt-5.6-sol-2026-07-09`
- Prompt: `visual-model-observation@1.0.0`
- Prompt SHA-256: `3eca82a301bf2887797f189f14f8f7ba58924412bc71985e907680114a47fe14`
- Observation schema: `design-understanding.visual-model-observation.v0`
- Claim boundary: `fresh-live-and-replay-covered-fixtures-only`
- Credential handling: runtime environment and authorization header only; no credential value is persisted in artifacts or logs.

## Provider Calls

| Fixture | Run ID | Started | Completed | Raw Persisted | Normalization Started | Tokens | Raw SHA-256 |
| --- | --- | --- | --- | --- | --- | ---: | --- |
| Hero | `visual-model-8d5c833a-8f67-43a8-9b35-46707ac06168` | `2026-10-10T12:26:49.742Z` | `2026-10-10T12:27:15.491Z` | `2026-10-10T12:27:15.492Z` | `2026-10-10T12:27:15.494Z` | 4175 | `daa3bbd27d3c65e02586fe74c62cd616bf3cd611bb6a91dd7b07cb6518c93582` |
| Feature | `visual-model-30f3ce67-f501-4401-87a9-3271a013cf10` | `2026-10-10T12:31:16.424Z` | `2026-10-10T12:31:42.435Z` | `2026-10-10T12:31:42.436Z` | `2026-10-10T12:31:42.436Z` | 4482 | `11f1aac7736f96e9c89c951f7292b9970222c248223e7bae21eaaf5206ea8ca3` |

Both records prove raw persistence occurred no later than normalization start. Each live fixture made exactly one provider call with no retry or fallback.

## Deterministic Replay

Replay ran with selected-provider and common model credential variables unset. Each fixture was replayed twice to separate temporary files; `cmp` and SHA-256 comparison were byte-identical.

| Fixture | Network | Response SHA-256 | Observation SHA-256 | Report SHA-256 | Evidence File SHA-256 |
| --- | --- | --- | --- | --- | --- |
| Hero | none | `daa3bbd27d3c65e02586fe74c62cd616bf3cd611bb6a91dd7b07cb6518c93582` | `696bdb6ceee64ab2b28f24952fc8579d0ec42952b68a7de215a10f02882fb5da` | `cbc0e5bb6d7909c18091f275578e9a195a2407a52593aff92a6443dfd142bf3f` | `bd6d9134d9cda15eb045b6495a94d22364a5869f60dbec45592a98d545c1ae61` |
| Feature | none | `11f1aac7736f96e9c89c951f7292b9970222c248223e7bae21eaaf5206ea8ca3` | `3e87cba39e0fc935a4978972137b047ed7d66e5de01af05aa99c23493027a895` | `3cdf5dbae4c4164f930e6ee4e2b8e427c8ad3c8016090776988ea8df60b97520` | `1ccb203f6e0896710ffb65454bde15742c8c43196aca4ddee73956956aa05606` |

The canonical combined ledger is `packages/design-understanding/test/fixtures/visual-model-evaluation/replay-evidence.json` with `evidenceStatus: fresh-live-passed`.

## Benchmark Results

| Fixture | Agreement | Incorrect | Missing | Ambiguous | Unsupported |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hero | 0 | 8 | 0 | 1 | 0 |
| Feature | 0 | 8 | 1 | 0 | 0 |

The execution and replay contract passed, but the exact comparator reports no dimension-level agreement with the human-authored truth for either fixture. The visual model produced semantically plausible observations, yet its values did not match the governed canonical labels closely enough to count as agreement. This evidence does not establish provider effectiveness or readiness for production integration.

## Artifact Hashes

- Manifests: `5685bbd8766e5f9f5ec52733fc907e4e276f07eaec851796e38293102b77491b`
- Hero raw response: `daa3bbd27d3c65e02586fe74c62cd616bf3cd611bb6a91dd7b07cb6518c93582`
- Feature raw response: `11f1aac7736f96e9c89c951f7292b9970222c248223e7bae21eaaf5206ea8ca3`
- Combined live/replay evidence: `c5679a9d511a64a0713dd8ff7aaf362a91767ba62fa02e9c8e5bf6a16086043e`

## Command Evidence

- Live Hero and Feature: `node --experimental-strip-types packages/design-understanding/scripts/run-visual-model-experiment.ts live ...`
- Canonical replay aggregation: `node --experimental-strip-types packages/design-understanding/scripts/run-visual-model-experiment.ts replay ...`
- Determinism: two replay runs per fixture followed by `cmp` and `shasum -a 256`.
- Provider calls during replay: zero.
- Network access during replay: none.

## Allowed Claims

- The exact selected Hero and Feature configuration executed successfully once per fixture.
- Raw provider responses were persisted and hashed before normalization.
- Both immutable responses replay deterministically through the same normalizer, validators, evaluator, and serializers.
- The governed benchmark exposes substantial semantic mismatch rather than hiding or repairing it.

## Forbidden Claims

- Provider superiority or model-quality sufficiency.
- Production multimodal inference readiness.
- Default Design IR improvement or integration.
- Generated-output improvement, visual-fidelity improvement, or stable mismatch reduction.
- Accepted baseline replacement, capability promotion, or generator readiness.

## Output Gates

- Generator work mode: `not-applicable` — this work is contained in `design-understanding`.
- Output-affecting: `no` — no generated project output, screenshot baseline, threshold, or deployment artifact changed.
- Visual Diff Hard Gate: `not-applicable` — no `project-generator` behavior or generated rendering changed.
