import type { ExperimentCoverageGates } from './experiment-evidence-types.ts';

export interface ProjectExperimentCandidateGatesInput {
  deliveryReport: unknown;
  responsiveReport?: unknown;
  evaluationReport: unknown;
}

export function projectExperimentCandidateGates(
  input: ProjectExperimentCandidateGatesInput
): ExperimentCoverageGates {
  const coverage = nestedRecord(input.deliveryReport, 'designIr', 'coverage');
  const sections = projectSections(record(coverage?.sections));
  const text = projectText(record(coverage?.text));
  const assets = projectAssets(record(coverage?.assets));
  const ambiguities = projectAmbiguities(record(coverage?.ambiguities));
  const responsive = projectResponsive(input.responsiveReport);
  const maintainability = projectMaintainability(input.evaluationReport);
  const visual = projectVisual(input.deliveryReport);
  const acceptance = projectAcceptance(input.evaluationReport);

  return {
    ...(sections ? { sections } : {}),
    ...(text ? { text } : {}),
    ...(assets ? { assets } : {}),
    ...(ambiguities ? { ambiguities } : {}),
    ...(responsive ? { responsive } : {}),
    ...(maintainability ? { maintainability } : {}),
    ...(visual ? { visual } : {}),
    ...(acceptance ? { acceptance } : {}),
  };
}

function projectSections(value: Record<string, unknown> | undefined) {
  if (!value) {
    return undefined;
  }

  return {
    discovered: requiredNumber(value.discovered, 'sections.discovered'),
    classified: requiredNumber(value.classified, 'sections.classified'),
    ambiguous: requiredNumber(value.ambiguous, 'sections.ambiguous'),
    ...(stringArray(value.sourceBackedNodeIds)
      ? { sourceBackedNodeIds: stringArray(value.sourceBackedNodeIds)! }
      : {}),
  };
}

function projectText(value: Record<string, unknown> | undefined) {
  if (!value) {
    return undefined;
  }

  return {
    total: requiredNumber(value.total, 'text.total'),
    mapped: requiredNumber(value.mapped, 'text.mapped'),
    unmapped: requiredNumber(value.unmapped, 'text.unmapped'),
    ...(stringArray(value.unmappedNodeIds)
      ? { unmappedNodeIds: stringArray(value.unmappedNodeIds)! }
      : {}),
  };
}

function projectAssets(value: Record<string, unknown> | undefined) {
  if (!value) {
    return undefined;
  }

  return {
    candidates: requiredNumber(value.candidates, 'assets.candidates'),
    referenced: requiredNumber(value.referenced, 'assets.referenced'),
    exported: requiredNumber(value.exported, 'assets.exported'),
    failed: requiredNumber(value.failed, 'assets.failed'),
    deferred: requiredNumber(value.deferred, 'assets.deferred'),
  };
}

function projectAmbiguities(value: Record<string, unknown> | undefined) {
  if (!value) {
    return undefined;
  }

  return {
    count: requiredNumber(value.count, 'ambiguities.count'),
    nodeIds: requiredStringArray(value.nodeIds, 'ambiguities.nodeIds'),
    reasons: requiredStringArray(value.reasons, 'ambiguities.reasons'),
  };
}

function projectResponsive(value: unknown): ExperimentCoverageGates['responsive'] | undefined {
  const targets = record(value)?.targets;
  if (!Array.isArray(targets)) {
    return undefined;
  }

  return targets.map((target, index) => {
    const item = requiredRecord(target, `responsive.targets[${index}]`);
    return {
      id: requiredString(item.id, `responsive.targets[${index}].id`),
      role: requiredString(item.role, `responsive.targets[${index}].role`),
      width: requiredNumber(item.width, `responsive.targets[${index}].width`),
      height: requiredNumber(item.height, `responsive.targets[${index}].height`),
      horizontalOverflow: nullableBoolean(
        item.horizontalOverflow,
        `responsive.targets[${index}].horizontalOverflow`
      ),
      ...(optionalNumber(item.deviceScaleFactor, `responsive.targets[${index}].deviceScaleFactor`) !== undefined
        ? { deviceScaleFactor: item.deviceScaleFactor as number }
        : {}),
      ...(optionalString(item.renderStatus, `responsive.targets[${index}].renderStatus`) !== undefined
        ? { renderStatus: item.renderStatus as string }
        : {}),
      ...(optionalNumber(item.documentWidth, `responsive.targets[${index}].documentWidth`) !== undefined
        ? { documentWidth: item.documentWidth as number }
        : {}),
    };
  });
}

function projectMaintainability(value: unknown): ExperimentCoverageGates['maintainability'] | undefined {
  const maintainability = nestedRecord(value, 'maintainability');
  if (!maintainability) {
    return undefined;
  }

  return {
    fullPageScreenshotSubstitution: requiredBoolean(
      maintainability.fullPageScreenshotSubstitution,
      'maintainability.fullPageScreenshotSubstitution'
    ),
    handEditedGeneratedBusinessCode: requiredBoolean(
      maintainability.handEditedGeneratedBusinessCode,
      'maintainability.handEditedGeneratedBusinessCode'
    ),
    missingAssetPlaceholderCount: requiredNumber(
      maintainability.missingAssetPlaceholderCount,
      'maintainability.missingAssetPlaceholderCount'
    ),
    sourceArtifactsTraceable: requiredBoolean(
      maintainability.sourceArtifactsTraceable,
      'maintainability.sourceArtifactsTraceable'
    ),
  };
}

function projectVisual(value: unknown): ExperimentCoverageGates['visual'] | undefined {
  const visual = nestedRecord(value, 'visualReview');
  if (!visual) {
    return undefined;
  }

  return {
    status: requiredString(visual.status, 'visual.status'),
    mismatchRatio: requiredNumber(visual.mismatchRatio, 'visual.mismatchRatio'),
    maxMismatchRatio: requiredNumber(visual.maxMismatchRatio, 'visual.maxMismatchRatio'),
  };
}

function projectAcceptance(value: unknown): ExperimentCoverageGates['acceptance'] | undefined {
  const direct = record(value);
  const nested = nestedRecord(value, 'gateEvaluation');
  const acceptance = nested ?? direct;
  if (!acceptance) {
    return undefined;
  }

  const status = optionalString(acceptance.status, 'acceptance.status');
  const decision = optionalString(nestedValue(acceptance, 'decision', 'action'), 'acceptance.decision');
  const finalAcceptance = nested
    ? (acceptance.canAdvance === true ? 'eligible' : 'ineligible')
    : optionalString(acceptance.finalAcceptance, 'acceptance.finalAcceptance');

  if (!status || !decision || !finalAcceptance) {
    return undefined;
  }

  const ownerPhase = optionalString(acceptance.ownerPhase, 'acceptance.ownerPhase');
  return {
    status,
    finalAcceptance,
    decision,
    ...(ownerPhase ? { ownerPhase } : {}),
  };
}

function nestedRecord(value: unknown, ...keys: string[]): Record<string, unknown> | undefined {
  return record(nestedValue(value, ...keys));
}

function nestedValue(value: unknown, ...keys: string[]): unknown {
  let current = value;
  for (const key of keys) {
    current = record(current)?.[key];
  }
  return current;
}

function record(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
    ? value as Record<string, unknown>
    : undefined;
}

function requiredRecord(value: unknown, label: string): Record<string, unknown> {
  const result = record(value);
  if (!result) {
    throw new Error(`${label} must be an object.`);
  }
  return result;
}

function requiredString(value: unknown, label: string): string {
  const result = optionalString(value, label);
  if (result === undefined) {
    throw new Error(`${label} must be a non-empty string.`);
  }
  return result;
}

function optionalString(value: unknown, label: string): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${label} must be a non-empty string.`);
  }
  return value;
}

function requiredNumber(value: unknown, label: string): number {
  const result = optionalNumber(value, label);
  if (result === undefined) {
    throw new Error(`${label} must be a finite number.`);
  }
  return result;
}

function optionalNumber(value: unknown, label: string): number | undefined {
  if (value === undefined) {
    return undefined;
  }
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`${label} must be a finite number.`);
  }
  return value;
}

function requiredBoolean(value: unknown, label: string): boolean {
  if (typeof value !== 'boolean') {
    throw new Error(`${label} must be a boolean.`);
  }
  return value;
}

function nullableBoolean(value: unknown, label: string): boolean | null {
  if (value !== null && typeof value !== 'boolean') {
    throw new Error(`${label} must be a boolean or null.`);
  }
  return value;
}

function stringArray(value: unknown): string[] | undefined {
  if (value === undefined) {
    return undefined;
  }
  return requiredStringArray(value, 'string array');
}

function requiredStringArray(value: unknown, label: string): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    throw new Error(`${label} must be an array of strings.`);
  }
  return [...value];
}
