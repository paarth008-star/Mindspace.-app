import UsageStats from '../../modules/usage-stats';
import type { AppUsage } from '../../modules/usage-stats';

export type { AppUsage } from '../../modules/usage-stats';

export const isScreenTimeSupported = UsageStats.isSupported;

export async function hasUsageAccess() {
  if (!isScreenTimeSupported) {
    return false;
  }
  return UsageStats.hasUsageAccess();
}

export async function openUsageAccessSettings() {
  if (!isScreenTimeSupported) {
    return false;
  }
  return UsageStats.openUsageAccessSettings();
}

export async function getTodayUsage(): Promise<AppUsage[]> {
  if (!isScreenTimeSupported) {
    return [];
  }
  return UsageStats.getTodayUsage();
}

export function formatScreenTime(durationMs: number) {
  const totalMinutes = Math.floor(durationMs / 60000);
  if (totalMinutes < 1) {
    return '<1 min';
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}
