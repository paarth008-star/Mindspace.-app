import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Companion } from '../components/Companion';
import { Header } from '../components/Header';
import { ProgressBar } from '../components/ProgressBar';
import { Screen } from '../components/Screen';
import { UniverseScene } from '../components/UniverseScene';
import { missions } from '../data/missions';
import { RootTabParamList } from '../navigation/types';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';

type HomeNavigation = BottomTabNavigationProp<RootTabParamList, 'Home'>;

export function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const {
    displayName,
    sparks,
    completedMissions,
    companionMessage,
    reducedMotion,
    interactWithCompanion,
  } = useAppState();

  return (
    <Screen testID="home-screen">
      <Header
        eyebrow="MINDSPACE"
        title={`Hello, ${displayName}`}
        subtitle="Small moments help your world grow."
        right={
          <Pressable
            accessibilityLabel="Open profile"
            accessibilityRole="button"
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons name="person-circle-outline" size={36} color={colors.primary} />
          </Pressable>
        }
      />

      <View style={styles.resourceRow}>
        <View style={styles.resourceChip}>
          <Ionicons name="sparkles" size={16} color={colors.primary} />
          <Text style={styles.resourceText}>{sparks} sparks</Text>
        </View>
        <View style={styles.resourceChip}>
          <Ionicons name="flower-outline" size={16} color={colors.primary} />
          <Text style={styles.resourceText}>Universe level 3</Text>
        </View>
      </View>

      <UniverseScene
        message={companionMessage}
        reducedMotion={reducedMotion}
        onInteract={interactWithCompanion}
      />

      <View style={styles.companionCard}>
        <View style={styles.companionCopy}>
          <Text style={styles.cardEyebrow}>YOUR COMPANION</Text>
          <Text style={styles.cardTitle}>Pip · Gentle explorer</Text>
          <Text style={styles.cardText}>Tap Pip anytime for a little encouragement.</Text>
        </View>
        <Companion size={76} animate={!reducedMotion} />
      </View>

      <View style={styles.actionRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Missions')}
          style={[styles.actionCard, styles.primaryAction]}
        >
          <Ionicons name="timer-outline" size={22} color={colors.white} />
          <Text style={styles.primaryActionText}>Focus mission</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Insights')}
          style={styles.actionCard}
        >
          <Ionicons name="stats-chart-outline" size={22} color={colors.primary} />
          <Text style={styles.actionText}>View insights</Text>
        </Pressable>
      </View>

      <View style={styles.missionCard}>
        <View style={styles.missionHeader}>
          <View>
            <Text style={styles.cardEyebrow}>TODAY</Text>
            <Text style={styles.cardTitle}>Mission progress</Text>
          </View>
          <Text style={styles.progressText}>
            {completedMissions.length}/{missions.length}
          </Text>
        </View>
        <ProgressBar value={completedMissions.length / missions.length} />
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('Missions')}
          style={styles.textButton}
        >
          <Text style={styles.textButtonLabel}>View all missions</Text>
          <Ionicons name="arrow-forward" size={16} color={colors.primary} />
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  resourceRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  resourceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.primarySoft,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  resourceText: {
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: '700',
  },
  companionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...cardShadow,
  },
  companionCopy: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  cardEyebrow: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: spacing.xs,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '800',
  },
  cardText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: spacing.xs,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  actionCard: {
    flex: 1,
    minHeight: 92,
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  primaryAction: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  actionText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  primaryActionText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  missionCard: {
    backgroundColor: colors.surface,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginTop: spacing.lg,
    ...cardShadow,
  },
  missionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  progressText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  textButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.lg,
    paddingVertical: spacing.xs,
  },
  textButtonLabel: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '800',
  },
});
