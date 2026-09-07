# Summary: add-font-metrics-only-baseline-candidate-replay-seam

## Result

- Status: ready-to-archive
- Work mode: `implementation-iteration`
- Implemented seam: explicit `font-metrics-baseline-candidate` project generation profile
- Default generator behavior: unchanged by default profile
- Candidate evidence: Experiment 01 `font-metrics-replay-exp01-v3`; Experiment 02 `font-metrics-replay-exp02-v2`
- Accepted artifact writes: none
- Promotion or stable mismatch-reduction claim: none

## Completed

- Added a focused `packages/project-generator/src/generation-profile.ts` module for project generation profiles.
- Wired `font-metrics-baseline-candidate` through `project-generator`, `delivery-runner`, and Experiment 01/02 workflow scripts.
- Kept default generation behavior unchanged and profile activation explicit through env configuration.
- Verified candidate replay excludes Responsive Constraints and Layout Stack output while retaining exact dependencies and Font Metrics fontsource behavior.
- Produced fresh Experiment 01/02 visual evidence for replay candidates.

## Evidence Summary

- Focused tests passed: `npm --prefix packages/project-generator test`.
- Delivery-runner tests passed: `npm run test:delivery-runner`.
- Experiment 01 candidate visual diff passed with mismatch `0.008882187661577817 <= 0.01`.
- Experiment 02 candidate visual diff passed with mismatch `0.009114063539587491 <= 0.01`.
- Candidate generated package manifests use exact dependencies.
- Candidate generated source contains no `section-layout-stack` output and no Responsive Constraints `@media (max-width: 900px)` CSS.

## Allowed Claims

- A bounded Font Metrics-only baseline candidate replay seam was implemented.
- The seam is off by default and explicitly invoked by `font-metrics-baseline-candidate` profile.
- Covered Experiment 01/02 replay candidates visually pass and are dependency-deterministic.
- No accepted artifacts were updated.

## Forbidden Claims

- Font Metrics baseline-sync is accepted.
- Font Metrics is promoted.
- Stable mismatch reduction is proven.
- Accepted baseline replacement occurred.
- The global generator is improved for all designs.

## Next Safe Action

Archive this change, then initialize a separate `baseline-sync` change to evaluate whether `font-metrics-replay-exp01-v3` and `font-metrics-replay-exp02-v2` can be accepted as Font Metrics baseline-sync candidates.
