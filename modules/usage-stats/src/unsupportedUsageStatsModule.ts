import { AppUsage, UsageStatsModuleType } from './UsageStats.types';

const unsupportedUsageStatsModule: UsageStatsModuleType = {
  isSupported: false,
  hasUsageAccess: async () => false,
  openUsageAccessSettings: async () => false,
  getTodayUsage: async (): Promise<AppUsage[]> => [],
};

export default unsupportedUsageStatsModule;
