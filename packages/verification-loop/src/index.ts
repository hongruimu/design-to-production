export { createPlaywrightCheckPlan } from './playwright-check-plan.ts';
export {
  createRegionResidualAttributionReport,
  writeRegionResidualAttributionReport,
} from './region-residual-attribution.ts';
export { comparePngScreenshots } from './visual-comparison.ts';
export { createVerificationReport, writeVerificationReport } from './verification-report.ts';
export type {
  BrowserEngine,
  CheckStatus,
  ComponentResidualAttributionEntry,
  ComparePngScreenshotsInput,
  CreatePlaywrightCheckPlanInput,
  EnvironmentReportLike,
  ImageDimensions,
  PlaywrightCheckPlan,
  RegionResidualAttributionEntry,
  RegionResidualAttributionInput,
  RegionResidualAttributionInputs,
  RegionResidualAttributionReport,
  RegionResidualBounds,
  RegionResidualCandidateCapability,
  RegionResidualCandidateHint,
  RegionResidualConfidence,
  RegionResidualUnclassifiedEntry,
  ScreenshotStatus,
  VerificationReport,
  VerificationEvidenceIdentity,
  VerificationReportInput,
  VisualDiffEvidence,
  VisualDiffStatus,
} from './types.ts';
