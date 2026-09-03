import path from 'node:path';

export interface FontFaceSource {
  family: string;
  weight: number;
  style?: 'normal' | 'italic';
  format?: 'woff2' | 'woff' | 'ttf' | 'otf';
  sourcePath: string;
}

export function cssFontStack(fontFamily: string, fallbackFamilies = ['Inter', 'system-ui', 'sans-serif']): string {
  const families = [fontFamily, ...fallbackFamilies]
    .map((family) => family.trim())
    .filter((family, index, allFamilies) => family.length > 0 && allFamilies.indexOf(family) === index);

  return families.join(', ');
}

export function renderFontFaceCss(fontAssets: FontFaceSource[]): string {
  if (fontAssets.length === 0) {
    return '';
  }

  const uniqueFonts = new Map<string, FontFaceSource>();
  for (const fontAsset of fontAssets) {
    uniqueFonts.set(`${fontAsset.family}:${fontAsset.weight}:${fontAsset.style ?? 'normal'}:${fontAsset.sourcePath}`, fontAsset);
  }

  return `${[...uniqueFonts.values()].map((fontAsset) => `@font-face {
  font-family: ${quoteStyleString(fontAsset.family)};
  font-style: ${fontAsset.style ?? 'normal'};
  font-weight: ${roundCssNumber(fontAsset.weight)};
  font-display: swap;
  src: url('/fonts/${escapeCssUrlPath(path.basename(fontAsset.sourcePath))}') format('${fontAsset.format ?? fontFormatFromPath(fontAsset.sourcePath)}');
}`).join('\n\n')}\n\n`;
}

export function quoteStyleString(value: string): string {
  return `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
}

export function roundCssNumber(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function fontFormatFromPath(sourcePath: string): string {
  const extension = path.extname(sourcePath).slice(1).toLowerCase();
  return extension === 'ttf' ? 'truetype' : extension || 'woff2';
}

function escapeCssUrlPath(value: string): string {
  return value.replaceAll('\\', '/').replaceAll("'", '%27').replaceAll(' ', '%20');
}
