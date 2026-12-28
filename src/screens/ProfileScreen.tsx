import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { Companion } from '../components/Companion';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';

export function ProfileScreen() {
  const { displayName, reducedMotion, setReducedMotion } = useAppState();

  return (
    <Screen testID="profile-screen">
      <Header eyebrow="PROFILE" title="Your space" subtitle="Personalise Pip and your experience." />

      <View style={styles.profileCard}>
        <Companion size={96} animate={!reducedMotion} />
        <View style={styles.profileCopy}>
          <Text style={styles.profileEyebrow}>LOCAL EXPLORER</Text>
          <Text style={styles.profileName}>{displayName}</Text>
          <View style={styles.companionBadge}>
            <Ionicons name="leaf-outline" size={14} color={colors.primaryDark} />
            <Text style={styles.companionBadgeText}>Pip · Gentle companion</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Settings</Text>
      <View style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <View style={styles.settingIcon}>
            <Ionicons name="leaf-outline" size={22} color={colors.primary} />
          </View>
          <View style={styles.settingCopy}>
            <Text style={styles.settingTitle}>Gentle motion</Text>
            <Text style={styles.settingText}>Minimize Pip’s floating animation</Text>
          </View>
          <Switch
            accessibilityLabel="Reduced motion"
            onValueChange={setReducedMotion}
            testID="reduced-motion-switch"
            thumbColor={colors.white}
            trackColor={{ false: colors.border, true: colors.primary }}
            value={reducedMotion}
          />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Privacy</Text>
      <View style={styles.privacyCard}>
        <Ionicons name="shield-checkmark-outline" size={26} color={colors.primary} />
        <View style={styles.privacyCopy}>
          <Text style={styles.privacyTitle}>Your data stays yours</Text>
          <Text style={styles.privacyText}>
            Stage 1 keeps interactions in memory only. Accounts, encrypted persistence, and
            optional cloud sync arrive in Stage 2.
          </Text>
        </View>
      </View>

      <Text style={styles.version}>MINDSPACE 1.0 · Stage 1</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing.xl,
    ...cardShadow,
  },
  profileCopy: {
    flex: 1,
    paddingLeft: spacing.md,
  },
  profileEyebrow: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  profileName: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  companionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.md,
  },
  companionBadgeText: {
    color: colors.primaryDark,
    fontSize: 11,
    fontWeight: '700',
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    marginTop: spacing.xxl,
    marginBottom: spacing.md,
  },
  settingsCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    ...cardShadow,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  settingIcon: {
    width: 44,
    height: 44,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  settingCopy: {
    flex: 1,
  },
  settingTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  settingText: {
    color: colors.muted,
    fontSize: 13,
    marginTop: spacing.xs,
  },
  privacyCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    backgroundColor: colors.mintSoft,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  privacyCopy: {
    flex: 1,
  },
  privacyTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  privacyText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.xs,
  },
  version: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
});
