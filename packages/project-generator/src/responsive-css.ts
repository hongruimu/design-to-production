import { type ResponsiveConstraintsReport } from './responsive-constraints.ts';

export function renderResponsiveConstraintsCss(report: ResponsiveConstraintsReport): string {
  if (!report.applied) {
    return '';
  }

  return `
@media (max-width: ${report.breakpointPx}px) {
  .page-shell-bounds {
    width: 100% !important;
    min-height: 100vh !important;
    overflow: visible;
  }

  .section-page-positioned {
    position: relative;
    left: auto !important;
    top: auto !important;
    width: 100% !important;
    min-height: 0 !important;
  }

  .section-content-bounds {
    padding: 48px 24px;
    gap: 20px;
    align-items: stretch;
  }

  .section-header .section-content-bounds {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    padding-top: 20px;
    padding-bottom: 20px;
  }

  .section-header .text-node-positioned:first-child {
    flex-basis: 100%;
    text-align: center !important;
  }

  .asset-visual-positioned,
  .text-node-positioned,
  .button-positioned {
    position: relative;
    left: auto !important;
    top: auto !important;
  }

  .asset-visual-positioned {
    width: min(100%, 720px) !important;
    height: auto !important;
  }

  .text-node-positioned,
  .button-positioned {
    width: auto !important;
    min-height: 0 !important;
  }

  .button-positioned {
    height: auto !important;
    min-height: 40px !important;
    padding: 10px 16px;
  }

  .section-hero h1.text-node-positioned {
    order: 1;
    width: 100% !important;
    font-size: clamp(2.5rem, 12vw, 3.75rem) !important;
    line-height: 1.05 !important;
  }

  .section-hero p.text-node-positioned {
    order: 2;
  }

  .section-hero .button-positioned {
    order: 3;
  }

  .section-hero .asset-visual-positioned {
    order: 4;
  }

  .section-decoration {
    display: none;
  }
}
`;
}
