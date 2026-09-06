import { type LayoutStackReport } from './layout-stack.ts';

export function renderLayoutStackCss(report: LayoutStackReport): string {
  if (!report.applied) {
    return '';
  }

  return `
.section-layout-stack-content {
  align-items: stretch;
}

@media (max-width: 900px) {
  .section-layout-stack-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: stretch;
  }
}
`;
}
