export const missions = [
  {
    id: 'first-focus',
    title: 'First focus',
    description: 'Complete a 25-minute focus session',
    duration: '25 min',
    reward: 20,
    experience: 40,
    blooms: 2,
    icon: 'timer-outline',
  },
  {
    id: 'mindful-pause',
    title: 'Mindful pause',
    description: 'Take an intentional 5-minute break',
    duration: '5 min',
    reward: 10,
    experience: 20,
    blooms: 1,
    icon: 'leaf-outline',
  },
  {
    id: 'daily-priorities',
    title: 'Clear the path',
    description: 'Complete three daily priorities',
    duration: 'Any time',
    reward: 30,
    experience: 60,
    blooms: 3,
    icon: 'checkbox-outline',
  },
  {
    id: 'digital-sunset',
    title: 'Digital sunset',
    description: 'Spend 30 minutes away from distracting apps',
    duration: '30 min',
    reward: 25,
    experience: 50,
    blooms: 2,
    icon: 'moon-outline',
  },
] as const;

export type MissionId = (typeof missions)[number]['id'];
export type Mission = (typeof missions)[number];
