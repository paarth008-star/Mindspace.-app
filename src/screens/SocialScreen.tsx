import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';

import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { cardShadow, colors, radii, spacing } from '../theme';

const socialRows = [
  {
    icon: 'people-outline',
    title: 'Visit each other’s universes',
    description: 'Friends can explore each other’s growing spaces',
  },
  {
    icon: 'gift-outline',
    title: 'Send collectible gifts',
    description: 'Share rare decorations and little surprises',
  },
  {
    icon: 'flag-outline',
    title: 'Grow through collaboration',
    description: 'Weekly challenges focused on teamwork, never ranking',
  },
] as const;

export function SocialScreen() {
  return (
    <Screen testID="social-screen">
      <Header
        eyebrow="SOCIAL UNIVERSE"
        title="Grow together"
        subtitle="A kind space for friends and shared goals."
      />

      <LinearGradient
        colors={['#FFF0E2', '#E9E5FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <View style={styles.iconRow}>
          <View style={styles.islandIcon}>
            <Ionicons name="leaf-outline" size={26} color={colors.primary} />
          </View>
          <Ionicons name="link-outline" size={22} color={colors.muted} />
          <View style={styles.islandIcon}>
            <Ionicons name="sparkles-outline" size={26} color={colors.primary} />
          </View>
        </View>
        <Text style={styles.heroTitle}>Your universe is better shared</Text>
        <Text style={styles.heroText}>
          Social features will arrive in Stage 7. They will always be optional and designed
          around collaboration rather than competition.
        </Text>
      </LinearGradient>

      <Text style={styles.sectionTitle}>Coming to your universe</Text>
      <View style={styles.list}>
        {socialRows.map((row) => (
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
        <Ionicons name="shield-checkmark-outline" size={20} color={colors.primary} />
        <Text style={styles.noteText}>
          No public screen-time rankings. No pressure to compare productivity.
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
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  islandIcon: {
    width: 56,
    height: 56,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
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
    backgroundColor: colors.peachSoft,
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
