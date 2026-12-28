import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { cardShadow, colors, radii, spacing } from '../theme';

const insightRows = [
  {
    icon: 'apps-outline',
    title: 'App rhythms',
    description: 'Frequently opened apps and app switches',
  },
  {
    icon: 'git-compare-outline',
    title: 'Personal trends',
    description: 'Daily and weekly changes in context',
  },
  {
    icon: 'shield-checkmark-outline',
    title: 'Private by default',
    description: 'Only the data required for enabled features',
  },
] as const;

export function InsightsScreen() {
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
        <Text style={styles.heroTitle}>Your patterns, made clear</Text>
        <Text style={styles.heroText}>
          Screen-time insights will appear here after usage access is connected. Stage 1 does
          not collect screen-time data.
        </Text>
      </LinearGradient>

      <Text style={styles.sectionTitle}>What we’ll understand</Text>
      <View style={styles.list}>
        {insightRows.map((row) => (
          <View key={row.title} style={styles.row}>
            <View style={styles.rowIcon}>
              <Ionicons name={row.icon} size={22} color={colors.primary} />
            </View>
            <View style={styles.rowCopy}>
              <Text style={styles.rowTitle}>{row.title}</Text>
              <Text style={styles.rowText}>{row.description}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.note}>
        <Ionicons name="information-circle-outline" size={20} color={colors.primary} />
        <Text style={styles.noteText}>
          Android usage access is required for automatic tracking. Manual focus check-ins remain
          available meanwhile.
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
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  heroText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },
  list: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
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
    fontSize: 13,
    lineHeight: 18,
    marginTop: spacing.xs,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
