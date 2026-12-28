import { StyleSheet, View } from 'react-native';

import { colors, radii } from '../theme';

type ProgressBarProps = {
  value: number;
  color?: string;
  trackColor?: string;
};

export function ProgressBar({
  value,
  color = colors.primary,
  trackColor = colors.primarySoft,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, value));
  const width = `${clamped * 100}%` as `${number}%`;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { backgroundColor: trackColor }]}
    >
      <View style={[styles.fill, { backgroundColor: color, width }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: 10,
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radii.pill,
  },
});
