export const colors = {
  background: '#F7F7FC',
  surface: '#FFFFFF',
  surfaceMuted: '#F0EEF8',
  primary: '#7163D9',
  primaryDark: '#5547B8',
  primarySoft: '#E9E5FF',
  mint: '#8FD9C0',
  mintSoft: '#E3F6EE',
  peach: '#FFB87A',
  peachSoft: '#FFF0E2',
  text: '#292638',
  muted: '#7C788D',
  border: '#ECE9F3',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const cardShadow = {
  shadowColor: '#3D345B',
  shadowOffset: { width: 0, height: 8 },
  shadowOpacity: 0.08,
  shadowRadius: 20,
  elevation: 4,
};
