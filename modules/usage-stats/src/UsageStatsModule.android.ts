import { NativeModule, requireNativeModule } from 'expo';

import { AppUsage } from './UsageStats.types';

declare class UsageStatsModule extends NativeModule<Record<string, never>> {
  readonly isSupported: boolean;
  hasUsageAccess(): Promise<boolean>;
  openUsageAccessSettings(): Promise<boolean>;
  getTodayUsage(): Promise<AppUsage[]>;
}

export default requireNativeModule<UsageStatsModule>('UsageStats');
