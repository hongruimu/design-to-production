import { type ResponsiveConstraintsReport } from './responsive-constraints.ts';

export function renderResponsiveConstraintsCss(report: ResponsiveConstraintsReport): string {
  if (!report.applied) {
    return '';
  }

  return `
@media (max-width: ${report.breakpointPx}px) {
  .page-responsive-constraints.page-shell-bounds {
    width: 100% !important;
    min-height: 100vh !important;
    overflow: visible;
  }

  .page-responsive-constraints .section-page-positioned {
    position: relative;
    left: auto !important;
    top: auto !important;
    width: 100% !important;
    min-height: 0 !important;
  }

  .page-responsive-constraints .section-content-bounds {
    padding: 48px 24px;
    gap: 20px;
    align-items: stretch;
  }

  .page-responsive-constraints .section-visual-region-fallback .section-content-bounds {
    padding: 0;
    gap: 0;
    align-items: stretch;
  }

  .page-responsive-constraints .section-visual-region-fallback .visual-region-fallback {
    max-width: none;
  }

  .page-responsive-constraints .section-header .section-content-bounds {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    padding-top: 20px;
    padding-bottom: 20px;
  }

  .page-responsive-constraints .section-header .text-node-positioned:first-child {
    flex-basis: 100%;
    text-align: center !important;
  }

  .page-responsive-constraints .asset-visual-positioned,
  .page-responsive-constraints .text-node-positioned,
  .page-responsive-constraints .button-positioned {
    position: relative;
    left: auto !important;
    top: auto !important;
  }

  .page-responsive-constraints .asset-visual-positioned {
    width: min(100%, 720px) !important;
    height: auto !important;
  }

  .page-responsive-constraints .text-node-positioned,
  .page-responsive-constraints .button-positioned {
    width: auto !important;
    min-height: 0 !important;
  }

  .page-responsive-constraints .button-positioned {
    height: auto !important;
    min-height: 40px !important;
    padding: 10px 16px;
  }

  .page-responsive-constraints .section-hero h1.text-node-positioned {
    order: 1;
    width: 100% !important;
    font-size: clamp(2.5rem, 12vw, 3.75rem) !important;
    line-height: 1.05 !important;
  }

  .page-responsive-constraints .section-hero p.text-node-positioned {
    order: 2;
  }

  .page-responsive-constraints .section-hero .button-positioned {
    order: 3;
  }

  .page-responsive-constraints .section-hero .asset-visual-positioned {
    order: 4;
  }

  .page-responsive-constraints .section-decoration {
    display: none;
  }
}
`;
}
