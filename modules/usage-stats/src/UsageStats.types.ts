export type AppUsage = {
  packageName: string;
  label: string;
  totalTimeInMs: number;
  lastTimeUsed: number;
  launchCount: number;
};

export type UsageStatsModuleType = {
  readonly isSupported: boolean;
  hasUsageAccess(): Promise<boolean>;
  openUsageAccessSettings(): Promise<boolean>;
  getTodayUsage(): Promise<AppUsage[]>;
};
