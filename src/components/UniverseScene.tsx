import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Ellipse,
  G,
  Path,
  Rect,
} from 'react-native-svg';

import { AccessoryId, DecorationId } from '../data/progression';
import { cardShadow, colors, radii, spacing } from '../theme';
import { Companion } from './Companion';

type UniverseSceneProps = {
  message: string;
  reducedMotion: boolean;
  accessory: AccessoryId;
  decoration: DecorationId;
  onInteract: () => void;
};

export function UniverseScene({
  message,
  reducedMotion,
  accessory,
  decoration,
  onInteract,
}: UniverseSceneProps) {
  return (
    <LinearGradient
      colors={['#E9EDFF', '#F7F0FF']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <Svg width="100%" height="100%" viewBox="0 0 320 250" style={styles.scene}>
        <Ellipse cx="62" cy="62" rx="34" ry="14" fill="#FFFFFF" opacity={0.8} />
        <Ellipse cx="88" cy="56" rx="26" ry="18" fill="#FFFFFF" opacity={0.8} />
        <Ellipse cx="254" cy="82" rx="30" ry="12" fill="#FFFFFF" opacity={0.75} />
        <Ellipse cx="274" cy="76" rx="22" ry="16" fill="#FFFFFF" opacity={0.75} />
        <Path d="M42 112l4-10 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#FFD98E" />
        <Circle cx="278" cy="126" r="5" fill="#8FD9C0" />
        <Circle cx="36" cy="142" r="4" fill="#B7AAF8" />
        <Ellipse cx="160" cy="194" rx="118" ry="34" fill="#8FCBB2" />
        <Path d="M48 184c20 48 204 48 224 0-28 22-196 22-224 0Z" fill="#6FA68E" />
        <Ellipse cx="160" cy="176" rx="112" ry="30" fill="#B9E6CF" />
        <Path d="M70 174c20-28 160-28 180 0" fill="#D8F2E4" />
        <Rect x="82" y="142" width="8" height="30" rx="4" fill="#9A6B4F" />
        <Circle cx="86" cy="132" r="24" fill="#74B99A" />
        <Circle cx="70" cy="140" r="16" fill="#8FD9C0" />
        <Rect x="202" y="126" width="48" height="42" rx="8" fill="#FFF4E8" />
        <Path d="M194 130l32-28 32 28Z" fill="#F2A65A" />
        <Rect x="220" y="146" width="14" height="22" rx="4" fill="#7163D9" />
        <Circle cx="230" cy="157" r="1.5" fill="#FFFFFF" />
        {decoration === 'flowers' ? (
          <G>
            <Circle cx="158" cy="174" r="5" fill="#FFB87A" />
            <Circle cx="158" cy="174" r="2" fill="#FFF4E8" />
            <Circle cx="178" cy="180" r="4" fill="#B7AAF8" />
          </G>
        ) : null}
        {decoration === 'lantern' ? (
          <G>
            <Circle cx="183" cy="154" r="14" fill="#FFD98E" opacity={0.25} />
            <Rect x="174" y="142" width="18" height="24" rx="6" fill="#FFD98E" />
            <Path d="M183 142v-12" stroke="#9A6B4F" strokeWidth="3" strokeLinecap="round" />
          </G>
        ) : null}
        {decoration === 'windmill' ? (
          <G>
            <Rect x="266" y="142" width="6" height="30" rx="3" fill="#9A6B4F" />
            <Path
              d="M269 138l-20-20M269 138l20-20M269 138l-20 20M269 138l20 20"
              stroke="#B7AAF8"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <Circle cx="269" cy="138" r="5" fill="#FFD98E" />
          </G>
        ) : null}
        {decoration === 'arch' ? (
          <Path
            d="M190 168v-38c0-28 64-28 64 0v38"
            stroke="#F2A65A"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
        ) : null}
      </Svg>
      <View style={styles.messageLayer} pointerEvents="none">
        <View style={styles.messageBubble}>
          <Text style={styles.messageText}>{message}</Text>
        </View>
      </View>
      <View style={styles.companionLayer} pointerEvents="box-none">
        <Pressable
          accessibilityLabel="Interact with Pip"
          accessibilityRole="button"
          onPress={onInteract}
          style={styles.companionButton}
        >
          <Companion size={150} animate={!reducedMotion} accessory={accessory} />
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 270,
    borderRadius: radii.xl,
    overflow: 'hidden',
    ...cardShadow,
  },
  scene: {
    ...StyleSheet.absoluteFillObject,
  },
  messageLayer: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
  },
  messageBubble: {
    maxWidth: 250,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  messageText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  companionLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 42,
  },
  companionButton: {
    padding: spacing.sm,
  },
});
