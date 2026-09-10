export interface BoundsLike {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export interface FigmaNestedContentNodeLike {
  id?: string;
  name?: string;
  type?: string;
  characters?: string;
  style?: {
    fontFamily?: string;
    fontSize?: number;
    lineHeightPx?: number;
    lineHeight?: number;
    fontWeight?: number;
    letterSpacing?: number;
    textAlignHorizontal?: string;
  };
  absoluteBoundingBox?: BoundsLike;
  componentProperties?: Record<string, {
    type?: string;
    value?: unknown;
  }>;
  children?: FigmaNestedContentNodeLike[];
}

export interface DesignIrNestedContentNode {
  id: string;
  kind: 'text' | 'button-like';
  text: string;
  role: 'heading' | 'body' | 'caption' | 'label' | 'other';
  sourceBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  relativeBounds?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  typography?: {
    fontFamily?: string;
    fontSize: number;
    lineHeight: number;
    fontWeight: number;
    letterSpacing?: number;
    textAlign?: 'left' | 'center' | 'right' | 'justify';
  };
  visualStyle?: {
    color?: string;
  };
  provenance: {
    sourceNodeId?: string;
    sourceNodeType?: string;
    extractionStrategy: 'descendant-text' | 'component-property-text';
    componentPropertyName?: string;
    ancestorPath?: string[];
  };
  confidence: 'high' | 'medium' | 'low';
}

export interface CollectNestedContentOptions {
  sectionBounds?: BoundsLike;
  suppressedNodeIds?: Set<string>;
  existingTexts?: string[];
  existingButtonLabels?: string[];
  normalizeNodeId?: (nodeId: string) => string;
}

export function collectNestedContentCandidates(
  node: FigmaNestedContentNodeLike,
  options: CollectNestedContentOptions = {}
): DesignIrNestedContentNode[] {
  const nestedContent: DesignIrNestedContentNode[] = [];
  const representedText = new Set([
    ...(options.existingTexts ?? []),
    ...(options.existingButtonLabels ?? []),
  ].map(normalizeTextValue));
  const seen = new Set<string>();

  visitNestedNode(node, [], (child, ancestorPath) => {
    if (isSuppressed(child, options)) {
      return;
    }

    if (child.type === 'TEXT' && child.characters?.trim()) {
      addCandidate({
        nestedContent,
        seen,
        representedText,
        candidate: {
          id: child.id ?? `nested-text-${nestedContent.length + 1}`,
          kind: inferNestedKind(child, ancestorPath),
          text: child.characters,
          role: inferTextRole(child),
          ...(child.absoluteBoundingBox ? {
            sourceBounds: normalizedBounds(child.absoluteBoundingBox, options.sectionBounds),
            relativeBounds: normalizedBounds(child.absoluteBoundingBox, options.sectionBounds),
          } : {}),
          ...(child.style ? { typography: typographyFromFigmaText(child) } : {}),
          provenance: {
            sourceNodeId: child.id,
            sourceNodeType: child.type,
            extractionStrategy: 'descendant-text',
            ancestorPath,
          },
          confidence: 'high',
        },
      });
    }

    for (const [propertyName, property] of sortedComponentTextProperties(child.componentProperties)) {
      const value = typeof property.value === 'string' ? property.value.trim() : '';
      if (!value) {
        continue;
      }

      addCandidate({
        nestedContent,
        seen,
        representedText,
        candidate: {
          id: `${child.id ?? 'component'}:component-property:${safeId(propertyName)}`,
          kind: inferComponentPropertyKind(child, propertyName, value, ancestorPath),
          text: value,
          role: inferComponentPropertyRole(child, propertyName, value),
          ...(child.absoluteBoundingBox ? {
            sourceBounds: normalizedBounds(child.absoluteBoundingBox, options.sectionBounds),
            relativeBounds: normalizedBounds(child.absoluteBoundingBox, options.sectionBounds),
          } : {}),
          provenance: {
            sourceNodeId: child.id,
            sourceNodeType: child.type,
            extractionStrategy: 'component-property-text',
            componentPropertyName: propertyName,
            ancestorPath,
          },
          confidence: 'medium',
        },
      });
    }
  });

  return nestedContent;
}

function addCandidate(input: {
  nestedContent: DesignIrNestedContentNode[];
  seen: Set<string>;
  representedText: Set<string>;
  candidate: DesignIrNestedContentNode;
}): void {
  const normalizedText = normalizeTextValue(input.candidate.text);
  if (!normalizedText || input.representedText.has(normalizedText)) {
    return;
  }

  const key = `${normalizedText}:${input.candidate.provenance.sourceNodeId ?? input.candidate.id}`;
  if (input.seen.has(key)) {
    return;
  }

  input.seen.add(key);
  input.nestedContent.push(input.candidate);
}

function sortedComponentTextProperties(componentProperties?: FigmaNestedContentNodeLike['componentProperties']): Array<[string, { type?: string; value?: unknown }]> {
  return Object.entries(componentProperties ?? {})
    .filter(([, property]) => property.type === 'TEXT' && typeof property.value === 'string')
    .sort(([left], [right]) => left.localeCompare(right));
}

function visitNestedNode(
  node: FigmaNestedContentNodeLike,
  ancestorPath: string[],
  visitor: (node: FigmaNestedContentNodeLike, ancestorPath: string[]) => void
): void {
  visitor(node, ancestorPath);

  const nextPath = [...ancestorPath, node.name ?? node.id ?? node.type ?? 'unknown'];
  for (const child of node.children ?? []) {
    visitNestedNode(child, nextPath, visitor);
  }
}

function isSuppressed(node: FigmaNestedContentNodeLike, options: CollectNestedContentOptions): boolean {
  if (!node.id || !options.suppressedNodeIds) {
    return false;
  }

  const normalized = options.normalizeNodeId ? options.normalizeNodeId(node.id) : node.id;
  return options.suppressedNodeIds.has(normalized);
}

function inferNestedKind(node: FigmaNestedContentNodeLike, ancestorPath: string[]): DesignIrNestedContentNode['kind'] {
  return isButtonLike(`${node.name ?? ''} ${node.characters ?? ''} ${ancestorPath.join(' ')}`) ? 'button-like' : 'text';
}

function inferComponentPropertyKind(
  node: FigmaNestedContentNodeLike,
  propertyName: string,
  value: string,
  ancestorPath: string[]
): DesignIrNestedContentNode['kind'] {
  return isButtonLike(`${node.name ?? ''} ${propertyName} ${value} ${ancestorPath.join(' ')}`) ? 'button-like' : 'text';
}

function inferTextRole(node: FigmaNestedContentNodeLike): DesignIrNestedContentNode['role'] {
  const value = `${node.name ?? ''} ${node.characters ?? ''}`.toLowerCase();
  if (/title|headline|heading/.test(value)) return 'heading';
  if (isButtonLike(value)) return 'label';
  if ((node.style?.fontSize ?? 0) >= 32 && (node.style?.fontWeight ?? 400) >= 600) return 'heading';
  return 'body';
}

function inferComponentPropertyRole(
  node: FigmaNestedContentNodeLike,
  propertyName: string,
  value: string
): DesignIrNestedContentNode['role'] {
  const text = `${node.name ?? ''} ${propertyName} ${value}`.toLowerCase();
  if (/title|headline|heading/.test(text)) return 'heading';
  if (isButtonLike(text)) return 'label';
  return 'body';
}

function isButtonLike(value: string): boolean {
  return /button|cta|sign up|log in|login|get started|start free|book demo|contact sales|learn more|try/.test(value.toLowerCase());
}

function typographyFromFigmaText(node: FigmaNestedContentNodeLike): NonNullable<DesignIrNestedContentNode['typography']> {
  return {
    ...(node.style?.fontFamily ? { fontFamily: node.style.fontFamily } : {}),
    fontSize: node.style?.fontSize ?? 16,
    lineHeight: node.style?.lineHeightPx ?? node.style?.lineHeight ?? Math.round((node.style?.fontSize ?? 16) * 1.2),
    fontWeight: node.style?.fontWeight ?? 400,
    ...(typeof node.style?.letterSpacing === 'number' ? { letterSpacing: node.style.letterSpacing } : {}),
    ...(textAlignFromFigmaText(node.style?.textAlignHorizontal) ? { textAlign: textAlignFromFigmaText(node.style?.textAlignHorizontal) } : {}),
  };
}

function textAlignFromFigmaText(value?: string): 'left' | 'center' | 'right' | 'justify' | undefined {
  if (value === 'LEFT') return 'left';
  if (value === 'CENTER') return 'center';
  if (value === 'RIGHT') return 'right';
  if (value === 'JUSTIFIED') return 'justify';
  return undefined;
}

function normalizedBounds(bounds: BoundsLike, rootBounds?: BoundsLike): NonNullable<DesignIrNestedContentNode['sourceBounds']> {
  return {
    x: (bounds.x ?? 0) - (rootBounds?.x ?? 0),
    y: (bounds.y ?? 0) - (rootBounds?.y ?? 0),
    width: bounds.width ?? 0,
    height: bounds.height ?? 0,
  };
}

function safeId(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'text';
}

function normalizeTextValue(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLowerCase();
}
