import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { useAuth } from '../auth/AuthContext';
import { Companion } from '../components/Companion';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';

export function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { displayName, reducedMotion, setReducedMotion, persistenceError } = useAppState();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  async function handleSignOut() {
    setIsSigningOut(true);
    setSignOutError(null);
    try {
      await signOut();
    } catch {
      setSignOutError('Could not sign out cleanly. Please try again.');
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <Screen testID="profile-screen">
      <Header eyebrow="PROFILE" title="Your space" subtitle="Personalise Pip and your experience." />

      <View style={styles.profileCard}>
        <Companion size={96} animate={!reducedMotion} />
        <View style={styles.profileCopy}>
          <Text style={styles.profileEyebrow}>DEVICE ACCOUNT</Text>
          <Text style={styles.profileName}>{displayName}</Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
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
      {persistenceError ? (
        <Text accessibilityRole="alert" style={styles.persistenceError}>
          Changes could not be saved to this device. Please try again.
        </Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        disabled={isSigningOut}
        onPress={handleSignOut}
        style={[styles.signOutButton, isSigningOut && styles.disabled]}
        testID="sign-out-button"
      >
        {isSigningOut ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <>
            <Ionicons name="log-out-outline" size={20} color={colors.primary} />
            <Text style={styles.signOutText}>Sign out</Text>
          </>
        )}
      </Pressable>
      {signOutError ? <Text style={styles.signOutError}>{signOutError}</Text> : null}

      <Text style={styles.sectionTitle}>Privacy</Text>
      <View style={styles.privacyCard}>
        <Ionicons name="shield-checkmark-outline" size={26} color={colors.primary} />
        <View style={styles.privacyCopy}>
          <Text style={styles.privacyTitle}>Your data stays on this device</Text>
          <Text style={styles.privacyText}>
            Your account and progress are stored in SQLite. Session tokens are kept in SecureStore.
            Cloud sync is not configured.
          </Text>
        </View>
      </View>

      <Text style={styles.version}>MINDSPACE 1.0 · Stage 2</Text>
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
  profileEmail: {
    color: colors.muted,
    fontSize: 13,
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
  persistenceError: {
    color: '#B54856',
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.md,
  },
  signOutButton: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderColor: colors.primarySoft,
    borderWidth: 1,
    borderRadius: radii.md,
    marginTop: spacing.lg,
  },
  disabled: {
    opacity: 0.6,
  },
  signOutText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  signOutError: {
    color: '#B54856',
    fontSize: 13,
    textAlign: 'center',
    marginTop: spacing.sm,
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
