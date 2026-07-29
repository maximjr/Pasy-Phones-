// Mock feature flags for Enterprise Phase
export const featureFlags = {
  enableRealtimeInventory: false,
  enableAdvancedAnalytics: true,
  enableMultiCurrency: false,
  enableB2BPortal: false,
  enableAIRecommendations: false,
};

export function isFeatureEnabled(flagName: keyof typeof featureFlags): boolean {
  return featureFlags[flagName] ?? false;
}
