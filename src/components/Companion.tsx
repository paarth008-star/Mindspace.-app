import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient as SvgLinearGradient,
  Path,
  Stop,
} from 'react-native-svg';

import { AccessoryId } from '../data/progression';

type CompanionProps = {
  size?: number;
  animate?: boolean;
  accessory?: AccessoryId;
};

export function Companion({ size = 160, animate = true, accessory = 'none' }: CompanionProps) {
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!animate) {
      float.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [animate, float]);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -8],
  });

  return (
    <Animated.View
      style={{
        width: size,
        height: size * 0.9,
        transform: [{ translateY }],
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 200 180">
        <Defs>
          <SvgLinearGradient id="pipBody" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#B7AAF8" />
            <Stop offset="1" stopColor="#7462D9" />
          </SvgLinearGradient>
        </Defs>
        <Ellipse cx="100" cy="158" rx="48" ry="10" fill="#5547B8" opacity={0.12} />
        <Path
          d="M100 24C58 24 38 55 40 101c2 43 27 65 60 65s58-22 60-65c2-46-18-77-60-77Z"
          fill="url(#pipBody)"
        />
        <Path d="M99 28c-4-17 7-26 24-24-1 15-10 24-24 24Z" fill="#8FD9C0" />
        <Path
          d="M101 27c7-11 15-14 25-13"
          stroke="#5FA98F"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Ellipse cx="100" cy="119" rx="34" ry="25" fill="#D9D2FF" opacity={0.65} />
        <Circle cx="76" cy="88" r="12" fill="#FFFFFF" />
        <Circle cx="124" cy="88" r="12" fill="#FFFFFF" />
        <Circle cx="78" cy="90" r="5" fill="#292638" />
        <Circle cx="122" cy="90" r="5" fill="#292638" />
        <Circle cx="80" cy="87" r="1.8" fill="#FFFFFF" />
        <Circle cx="124" cy="87" r="1.8" fill="#FFFFFF" />
        <Ellipse cx="61" cy="108" rx="9" ry="5" fill="#FFB87A" opacity={0.75} />
        <Ellipse cx="139" cy="108" rx="9" ry="5" fill="#FFB87A" opacity={0.75} />
        <Path
          d="M90 108c6 7 14 7 20 0"
          stroke="#292638"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M45 52l4-10 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"
          fill="#FFD98E"
        />
        <Circle cx="158" cy="48" r="5" fill="#8FD9C0" />
        {accessory === 'star' ? (
          <Path
            d="M151 62l4-10 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"
            fill="#FFD98E"
          />
        ) : null}
        {accessory === 'halo' ? (
          <Ellipse
            cx="100"
            cy="18"
            rx="30"
            ry="8"
            stroke="#FFD98E"
            strokeWidth="5"
            fill="none"
          />
        ) : null}
        {accessory === 'crown' ? (
          <Path
            d="M74 30l10-20 16 14 16-14 10 20Z"
            fill="#FFD98E"
            stroke="#F2A65A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        ) : null}
      </Svg>
    </Animated.View>
  );
}
