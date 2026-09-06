export const generatedRuntimeDependencyVersions = {
  fontsourceInter: '5.3.0',
  next: '15.5.25',
  playwright: '1.63.0',
  react: '19.2.8',
  reactDom: '19.2.8',
  typesNode: '22.20.1',
  typesReact: '19.2.18',
  typesReactDom: '19.2.5',
  typescript: '5.9.3',
} as const;

export interface GeneratedRuntimeDependencyOptions {
  includeBundledInter: boolean;
}

export interface GeneratedRuntimeDependencies {
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
}

export function createGeneratedRuntimeDependencies(
  options: GeneratedRuntimeDependencyOptions
): GeneratedRuntimeDependencies {
  return {
    dependencies: {
      ...(options.includeBundledInter ? { '@fontsource/inter': generatedRuntimeDependencyVersions.fontsourceInter } : {}),
      next: generatedRuntimeDependencyVersions.next,
      react: generatedRuntimeDependencyVersions.react,
      'react-dom': generatedRuntimeDependencyVersions.reactDom,
    },
    devDependencies: {
      '@types/node': generatedRuntimeDependencyVersions.typesNode,
      '@types/react': generatedRuntimeDependencyVersions.typesReact,
      '@types/react-dom': generatedRuntimeDependencyVersions.typesReactDom,
      playwright: generatedRuntimeDependencyVersions.playwright,
      typescript: generatedRuntimeDependencyVersions.typescript,
    },
  };
}
