import type { VisualRefinementDecision, VisualRefinementPhase } from './visual-refinement-loop.ts';

export function ownerPackageForVisualRefinementPhase(phase: VisualRefinementPhase): string {
  switch (phase) {
    case 'source-completeness':
      return 'packages/source-adapters';
    case 'structure-coverage':
    case 'text-typography':
      return 'packages/design-understanding';
    case 'asset-coverage':
    case 'layout-geometry':
      return 'packages/project-generator';
    case 'runtime-viewport':
      return 'packages/verification-loop';
    case 'workflow-readiness':
    case 'polish-stop':
      return 'packages/delivery-runner';
  }
}

export function recommendVisualRefinementNextStep(input: {
  ownerPhase: VisualRefinementPhase;
  ownerPackage: string;
  decision: VisualRefinementDecision;
}): string {
  switch (input.decision.action) {
    case 'continue-same-phase':
      return `Continue ${input.ownerPhase} in ${input.ownerPackage}: ${input.decision.reason}`;
    case 'advance-phase': {
      const nextOwnerPackage = ownerPackageForVisualRefinementPhase(input.decision.nextPhase);
      return `Advance to ${input.decision.nextPhase} in ${nextOwnerPackage}: ${input.decision.reason}`;
    }
    case 'rollback-change':
      return `Rollback or disable the latest output-affecting change in ${input.ownerPackage}: ${input.decision.reason}`;
    case 'request-human-review':
      return `Request human review before code changes: ${input.decision.reason ?? input.decision.question}`;
    case 'open-new-change':
      return `Open a new OpenSpec change for ${input.decision.proposedScope}: ${input.decision.reason}`;
    case 'stop-and-archive':
      return `Run final validation and archive the active change: ${input.decision.reason}`;
  }
}
