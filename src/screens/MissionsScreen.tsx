import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Header } from '../components/Header';
import { ProgressBar } from '../components/ProgressBar';
import { Screen } from '../components/Screen';
import { Mission, missions } from '../data/missions';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';

type MissionRowProps = {
  mission: Mission;
  completed: boolean;
  onToggle: () => void;
};

function MissionRow({ mission, completed, onToggle }: MissionRowProps) {
  return (
    <Pressable
      accessibilityLabel={`${completed ? 'Mark' : 'Mark'} ${mission.title} ${
        completed ? 'incomplete' : 'complete'
      }`}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: completed }}
      onPress={onToggle}
      style={[styles.missionRow, completed && styles.missionRowCompleted]}
    >
      <View style={[styles.missionIcon, completed && styles.missionIconCompleted]}>
        <Ionicons
          name={completed ? 'checkmark' : mission.icon}
          size={22}
          color={completed ? colors.white : colors.primary}
        />
      </View>
      <View style={styles.missionCopy}>
        <Text style={styles.missionTitle}>{mission.title}</Text>
        <Text style={styles.missionDescription}>{mission.description}</Text>
        <View style={styles.missionMeta}>
          <Text style={styles.missionDuration}>{mission.duration}</Text>
          <Text style={styles.missionReward}>
            +{mission.reward} sparks · +{mission.experience} XP
          </Text>
        </View>
      </View>
      <Ionicons
        name={completed ? 'checkmark-circle' : 'ellipse-outline'}
        size={24}
        color={completed ? colors.mint : colors.border}
      />
    </Pressable>
  );
}

export function MissionsScreen() {
  const { sparks, completedMissions, toggleMission, openFocus } = useAppState();
  const progress = completedMissions.length / missions.length;

  return (
    <Screen testID="missions-screen">
      <Header
        eyebrow="FOCUS MISSIONS"
        title="Small intentions"
        subtitle="Complete a mission to earn sparks for your universe."
      />

      <LinearGradient
        colors={[colors.primary, colors.primaryDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.progressCard}
      >
        <View style={styles.progressHeader}>
          <View>
            <Text style={styles.progressEyebrow}>TODAY’S PROGRESS</Text>
            <Text style={styles.progressTitle}>
              {completedMissions.length} of {missions.length} missions complete
            </Text>
          </View>
          <View style={styles.sparkBadge}>
            <Ionicons name="sparkles" size={15} color={colors.white} />
            <Text style={styles.sparkBadgeText}>{sparks}</Text>
          </View>
        </View>
        <ProgressBar value={progress} color={colors.mint} trackColor="rgba(255,255,255,0.22)" />
      </LinearGradient>

      <Pressable
        accessibilityRole="button"
        onPress={openFocus}
        style={styles.startFocusButton}
        testID="missions-start-focus"
      >
        <Ionicons name="timer-outline" size={20} color={colors.white} />
        <Text style={styles.startFocusText}>Start a focus session</Text>
      </Pressable>

      <View style={styles.list}>
        {missions.map((mission) => (
          <MissionRow
            key={mission.id}
            mission={mission}
            completed={completedMissions.includes(mission.id)}
            onToggle={() => toggleMission(mission.id)}
          />
        ))}
      </View>

      <View style={styles.note}>
        <Ionicons name="hand-left-outline" size={20} color={colors.primary} />
        <Text style={styles.noteText}>
          Focus sessions of 25 minutes or more complete First focus automatically. Other
          missions still use manual check-ins until native tracking arrives.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progressCard: {
    borderRadius: radii.xl,
    padding: spacing.xl,
    ...cardShadow,
  },
  startFocusButton: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    marginTop: spacing.lg,
  },
  startFocusText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  progressEyebrow: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: spacing.xs,
  },
  progressTitle: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '800',
    flexShrink: 1,
  },
  sparkBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: radii.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  sparkBadgeText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '800',
  },
  list: {
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  missionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.lg,
    padding: spacing.lg,
  },
  missionRowCompleted: {
    backgroundColor: colors.mintSoft,
    borderColor: colors.mint,
  },
  missionIcon: {
    width: 46,
    height: 46,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  missionIconCompleted: {
    backgroundColor: colors.mint,
  },
  missionCopy: {
    flex: 1,
  },
  missionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  missionDescription: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: spacing.xs,
  },
  missionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  missionDuration: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  missionReward: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginTop: spacing.xl,
    paddingHorizontal: spacing.sm,
  },
  noteText: {
    flex: 1,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
});
