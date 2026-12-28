import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { RootTabParamList } from '../navigation/types';
import {
  AppUsage,
  formatScreenTime,
  getTodayUsage,
  hasUsageAccess,
  isScreenTimeSupported,
  openUsageAccessSettings,
} from '../services/screenTime';
import { cardShadow, colors, radii, spacing } from '../theme';

type InsightsNavigation = BottomTabNavigationProp<RootTabParamList, 'Insights'>;

export function InsightsScreen() {
  const navigation = useNavigation<InsightsNavigation>();
  const [hasAccess, setHasAccess] = useState(false);
  const [usage, setUsage] = useState<AppUsage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshUsage = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const allowed = await hasUsageAccess();
      setHasAccess(allowed);
      setUsage(allowed ? await getTodayUsage() : []);
    } catch {
      setError('Could not read screen-time data. Check usage access and try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshUsage();
    }, [refreshUsage]),
  );

  async function handleGrantAccess() {
    setError(null);
    const opened = await openUsageAccessSettings();
    if (!opened) {
      setError('Usage access settings are not available on this device.');
    }
  }

  const totalTime = usage.reduce((total, app) => total + app.totalTimeInMs, 0);

  return (
    <Screen testID="insights-screen">
      <Header
        eyebrow="SMART INSIGHTS"
        title="Your digital rhythms"
        subtitle="Understand patterns without judgment."
      />

      <LinearGradient
        colors={['#E9E5FF', '#E3F6EE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.heroIcon}>
          <Ionicons name="pulse-outline" size={30} color={colors.primary} />
        </View>
        {!isScreenTimeSupported ? (
          <>
            <Text style={styles.heroTitle}>Android screen-time insights</Text>
            <Text style={styles.heroText}>
              UsageStats is available on Android. iOS requires Apple’s Screen Time entitlement and
              a compliant extension.
            </Text>
          </>
        ) : !hasAccess ? (
          <>
            <Text style={styles.heroTitle}>Connect usage access</Text>
            <Text style={styles.heroText}>
              Grant Android usage access to see today’s app usage and launch counts on this device.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={handleGrantAccess}
              style={styles.heroButton}
              testID="grant-usage-access"
            >
              <Text style={styles.heroButtonText}>Grant usage access</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.heroTitle}>{formatScreenTime(totalTime)}</Text>
            <Text style={styles.heroText}>
              Today across {usage.length} {usage.length === 1 ? 'app' : 'apps'}
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={refreshUsage}
              style={styles.heroButton}
              testID="refresh-usage"
            >
              <Text style={styles.heroButtonText}>Refresh usage</Text>
            </Pressable>
          </>
        )}
      </LinearGradient>

      {error ? (
        <Text accessibilityRole="alert" style={styles.error}>
          {error}
        </Text>
      ) : null}

      {isLoading ? <ActivityIndicator color={colors.primary} style={styles.loader} /> : null}

      {hasAccess && !isLoading ? (
        usage.length === 0 ? (
          <Text style={styles.emptyText}>No app usage has been recorded yet today.</Text>
        ) : (
          <View style={styles.list}>
            {usage.map((app) => (
              <View key={app.packageName} style={styles.row}>
                <View style={styles.rowIcon}>
                  <Ionicons name="apps-outline" size={22} color={colors.primary} />
                </View>
                <View style={styles.rowCopy}>
                  <Text style={styles.rowTitle}>{app.label}</Text>
                  <Text style={styles.rowText}>
                    {app.launchCount} {app.launchCount === 1 ? 'open' : 'opens'} · {app.packageName}
                  </Text>
                </View>
                <Text style={styles.rowDuration}>{formatScreenTime(app.totalTimeInMs)}</Text>
              </View>
            ))}
          </View>
        )
      ) : null}

      {!hasAccess ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Missions')}
          style={styles.manualButton}
          testID="manual-checkins"
        >
          <Ionicons name="hand-left-outline" size={20} color={colors.primary} />
          <Text style={styles.manualButtonText}>Open manual check-ins</Text>
        </Pressable>
      ) : null}

      <View style={styles.note}>
        <Ionicons name="shield-checkmark-outline" size={20} color={colors.primary} />
        <Text style={styles.noteText}>
          Usage data stays on this device. No screen-time data is sent to a server.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: radii.xl,
    padding: spacing.xl,
    ...cardShadow,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    marginBottom: spacing.lg,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  heroText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.sm,
  },
  heroButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
  },
  heroButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  error: {
    color: '#B54856',
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.lg,
  },
  loader: {
    marginTop: spacing.xl,
  },
  emptyText: {
    color: colors.muted,
    fontSize: 14,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    ...cardShadow,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  rowCopy: {
    flex: 1,
  },
  rowTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  rowText: {
    color: colors.muted,
    fontSize: 12,
    marginTop: spacing.xs,
  },
  rowDuration: {
    color: colors.primaryDark,
    fontSize: 14,
    fontWeight: '800',
  },
  manualButton: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderColor: colors.primarySoft,
    borderWidth: 1,
    borderRadius: radii.md,
    marginTop: spacing.xl,
  },
  manualButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  note: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  noteText: {
    flex: 1,
    color: colors.primaryDark,
    fontSize: 13,
    lineHeight: 19,
  },
});
