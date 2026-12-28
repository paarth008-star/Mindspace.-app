import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { formatFocusTime } from '../data/focus';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';
import { ProgressBar } from './ProgressBar';

const durationOptions = [5, 25, 45] as const;

type FocusModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function FocusModal({ visible, onClose }: FocusModalProps) {
  const { focus, startFocus, pauseFocus, resumeFocus, resetFocus } = useAppState();
  const [selectedDuration, setSelectedDuration] = useState<(typeof durationOptions)[number]>(25);

  if (!visible) {
    return null;
  }

  const isLongSession = focus.durationSeconds >= 25 * 60;
  const progress = focus.durationSeconds > 0 ? 1 - focus.remainingSeconds / focus.durationSeconds : 0;

  function finishSession() {
    resetFocus();
    onClose();
  }

  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent visible>
      <View style={styles.backdrop}>
        <View style={styles.sheet} testID="focus-modal">
          <View style={styles.header}>
            <View style={styles.headerCopy}>
              <Text style={styles.eyebrow}>FOCUS SESSION</Text>
              <Text style={styles.title}>
                {focus.status === 'idle'
                  ? 'Make time for what matters'
                  : focus.status === 'completed'
                    ? 'Session complete'
                    : 'Your focus space'}
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Close focus timer"
              accessibilityRole="button"
              onPress={onClose}
              testID="close-focus"
            >
              <Ionicons name="close-circle-outline" size={30} color={colors.muted} />
            </Pressable>
          </View>

          {focus.status === 'idle' ? (
            <>
              <Text style={styles.subtitle}>Choose a duration. Pip will keep you company.</Text>
              <View style={styles.durations}>
                {durationOptions.map((duration) => (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectedDuration === duration }}
                    key={duration}
                    onPress={() => setSelectedDuration(duration)}
                    style={[
                      styles.duration,
                      selectedDuration === duration && styles.durationSelected,
                    ]}
                    testID={`duration-${duration}`}
                  >
                    <Text
                      style={[
                        styles.durationText,
                        selectedDuration === duration && styles.durationTextSelected,
                      ]}
                    >
                      {duration} min
                    </Text>
                  </Pressable>
                ))}
              </View>
              <Pressable
                accessibilityRole="button"
                onPress={() => startFocus(selectedDuration)}
                style={styles.primaryButton}
                testID="start-focus"
              >
                <Ionicons name="play" size={20} color={colors.white} />
                <Text style={styles.primaryButtonText}>Start focus</Text>
              </Pressable>
            </>
          ) : null}

          {focus.status === 'running' || focus.status === 'paused' ? (
            <>
              <Text style={styles.timer}>{formatFocusTime(focus.remainingSeconds)}</Text>
              <Text style={styles.subtitle}>
                {focus.status === 'running'
                  ? 'Pip is cheering you on.'
                  : 'Paused — take your time.'}
              </Text>
              <ProgressBar value={progress} color={colors.mint} />
              <View style={styles.controls}>
                <Pressable
                  accessibilityRole="button"
                  onPress={focus.status === 'running' ? pauseFocus : resumeFocus}
                  style={styles.primaryButton}
                  testID={focus.status === 'running' ? 'pause-focus' : 'resume-focus'}
                >
                  <Ionicons
                    name={focus.status === 'running' ? 'pause' : 'play'}
                    size={20}
                    color={colors.white}
                  />
                  <Text style={styles.primaryButtonText}>
                    {focus.status === 'running' ? 'Pause' : 'Resume'}
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={finishSession}
                  style={styles.secondaryButton}
                  testID="end-focus"
                >
                  <Text style={styles.secondaryButtonText}>End session</Text>
                </Pressable>
              </View>
            </>
          ) : null}

          {focus.status === 'completed' ? (
            <>
              <View style={styles.completeIcon}>
                <Ionicons name="checkmark" size={34} color={colors.white} />
              </View>
              <Text style={styles.completeTitle}>
                {isLongSession ? 'First focus mission complete!' : 'Nice focused moment!'}
              </Text>
              <Text style={styles.subtitle}>
                {isLongSession
                  ? 'Your mission rewards have been added to your universe.'
                  : 'Sessions of 25 minutes or more complete the First focus mission.'}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={finishSession}
                style={styles.primaryButton}
                testID="done-focus"
              >
                <Text style={styles.primaryButtonText}>Done</Text>
              </Pressable>
            </>
          ) : null}

          <Text style={styles.note}>Closing this window keeps your timer running.</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(41, 38, 56, 0.35)',
    padding: spacing.xl,
  },
  sheet: {
    backgroundColor: colors.background,
    borderRadius: radii.xl,
    padding: spacing.xl,
    ...cardShadow,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerCopy: {
    flex: 1,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  durations: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  duration: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingVertical: spacing.lg,
  },
  durationSelected: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  durationText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '700',
  },
  durationTextSelected: {
    color: colors.primary,
  },
  primaryButton: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    paddingHorizontal: spacing.lg,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  timer: {
    color: colors.text,
    fontSize: 52,
    fontWeight: '800',
    letterSpacing: -1,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  controls: {
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  secondaryButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.md,
  },
  secondaryButtonText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  completeIcon: {
    width: 64,
    height: 64,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: colors.mint,
    marginBottom: spacing.lg,
  },
  completeTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  note: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
