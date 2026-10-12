# Phase 02 Fixture Characterization

Date: 2026-10-10

plan_execution_base_commit: 9f8e9ec6108002b7f304486ee071a3a690d53d1c

## Boundary

- Work mode: not-applicable; this is upstream `design-understanding` evaluation work, not generator capability work.
- Visual Diff Hard Gate: not-applicable while generated output paths remain unchanged.
- Evidence authority: read-only screenshots and existing Design IR artifacts support human-authored offline truth only.
- No provider, prompt, model, credential, token, source acquisition, default Design IR, or generator behavior is introduced.

## Evidence Gate

Command:

```bash
printf '%s  %s\n%s  %s\n%s  %s\n%s  %s\n' \
  '27829e4ba85fc7a5d14058a567d8869d8aebe035f9ddc1cca6173bb07dc5c269' 'examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14791-1722.png' \
  '0ff5b86e59ee73bb859e140f10f456b71c1de8a0f4806b731eae1273702b3d52' 'examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json' \
  '221d6ecb48e1523ba9c57af2704aba2f36bd8c6ff9e6c5c8fc9b1b33d3639e4f' 'examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14913-1566.png' \
  '96feb1fb8e6bdf200eaaa55c1667c414678528f9edd962bb42ef401c008ca03c' 'examples/experiment-03-synkra/artifacts/design-ir/pages/features-desktop.json' \
  | shasum -a 256 -c -
```

Result: pass at `2026-10-10T12:36:08+08:00`; all four hashes matched.

## Hero Positive Fixture

- Fixture id: `experiment-03-landing-desktop-hero`
- Screenshot: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14791-1722.png`
- Screenshot SHA-256: `27829e4ba85fc7a5d14058a567d8869d8aebe035f9ddc1cca6173bb07dc5c269`
- Structure: `examples/experiment-03-synkra/artifacts/design-ir/pages/landing-desktop.json`
- Structure SHA-256: `0ff5b86e59ee73bb859e140f10f456b71c1de8a0f4806b731eae1273702b3d52`
- Section id: `14829:2998`
- Design bounds: `{x:0,y:148,width:1280,height:674}`
- Screenshot dimensions: `640x2980`; render scale is `0.5` relative to the `1280`-wide design canvas.
- Pixel crop inspected: `{x:0,y:74,width:640,height:337}`
- Structure-only facts: role `unclassified`, layout `centered-stack`, no text, action, image, asset, or component facts, confidence `low`, source status `empty-container` / `still-unavailable`.
- Human-authored visual truth: a Hero with a left content column and right dominant visual asset; hierarchy is eyebrow → display heading → supporting body → two actions → supporting note, with a performance image/status composition as the primary visual.
- Expected conflict: screenshot layout is a horizontal split Hero, while structure-only layout is a centered vertical stack.
- Ambiguity: the visual asset is clearly primary, but its exact product-domain semantic label is not source-backed.

## Feature Negative Control

- Fixture id: `experiment-03-features-desktop-feature-grid`
- Screenshot: `examples/experiment-03-synkra/artifacts/experiment-03-provider-source-preparation/source/renders/14913-1566.png`
- Screenshot SHA-256: `221d6ecb48e1523ba9c57af2704aba2f36bd8c6ff9e6c5c8fc9b1b33d3639e4f`
- Structure: `examples/experiment-03-synkra/artifacts/design-ir/pages/features-desktop.json`
- Structure SHA-256: `96feb1fb8e6bdf200eaaa55c1667c414678528f9edd962bb42ef401c008ca03c`
- Section id: `15256:14478`
- Design bounds: `{x:0,y:1422,width:1280,height:1545}`
- Screenshot dimensions: `640x2187`; render scale is `0.5` relative to the `1280`-wide design canvas.
- Pixel crop inspected: `{x:0,y:711,width:640,height:773}`
- Structure-only facts: role `unclassified`, layout `feature-grid`, no text, action, image, asset, or component facts, confidence `low`, source status `empty-container` / `still-unavailable`.
- Human-authored visual truth: a non-Hero feature section with a heading/explanation pair and an asymmetric grid of peer feature cards and content images.
- Negative-control rationale: it has strong visual hierarchy and rich assets but no single Hero proposition, dominant Hero asset, or Hero-level action cluster.
- Ambiguity: multiple feature visuals are peers; no single asset should be promoted to a Hero asset.

## Claims

Allowed:

- The selected Hero and Feature artifacts are present, hash-verified, and sufficient to author bounded offline evaluation fixtures.
- The Hero fixture records screenshot-visible semantics missing from current structure-only evidence.
- The Feature fixture is a valid non-Hero control for an always-Hero failure mode.

Forbidden:

- An online visual model is integrated or selected.
- Production Design IR improved or changed.
- Generated output changed or visual mismatch decreased.
- Multimodal design understanding is generally superior.
- These fixtures are accepted generated-output baselines or Visual Diff Hard Gate evidence.
