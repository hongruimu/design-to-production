export type ProjectGenerationProfileName = 'default' | 'font-metrics-baseline-candidate';

export interface ProjectGenerationProfile {
  name: ProjectGenerationProfileName;
  responsiveConstraints: boolean;
  layoutStack: boolean;
}

export function resolveProjectGenerationProfile(profileName?: string | null): ProjectGenerationProfile {
  const normalizedName = profileName?.trim() || 'default';

  switch (normalizedName) {
    case 'default':
      return {
        name: 'default',
        responsiveConstraints: true,
        layoutStack: true,
      };
    case 'font-metrics-baseline-candidate':
      return {
        name: 'font-metrics-baseline-candidate',
        responsiveConstraints: false,
        layoutStack: false,
      };
    default:
      throw new Error(`Unsupported project generation profile: ${normalizedName}`);
  }
}
