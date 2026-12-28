export const EXPERIENCE_PER_LEVEL = 100;

export const accessoryOptions = [
  { id: 'none', name: 'No accessory', level: 1 },
  { id: 'star', name: 'Star clip', level: 2 },
  { id: 'halo', name: 'Star halo', level: 3 },
  { id: 'crown', name: 'Bloom crown', level: 4 },
] as const;

export const decorationOptions = [
  { id: 'flowers', name: 'Wildflowers', level: 1 },
  { id: 'lantern', name: 'Glow lantern', level: 2 },
  { id: 'windmill', name: 'Mini windmill', level: 3 },
  { id: 'arch', name: 'Bloom arch', level: 5 },
] as const;

export type AccessoryId = (typeof accessoryOptions)[number]['id'];
export type DecorationId = (typeof decorationOptions)[number]['id'];

export type ProgressionState = {
  experience: number;
  blooms: number;
  selectedAccessory: AccessoryId;
  selectedDecoration: DecorationId;
};

export const initialProgression: ProgressionState = {
  experience: 0,
  blooms: 0,
  selectedAccessory: 'none',
  selectedDecoration: 'flowers',
};

export function getCompanionLevel(experience: number) {
  return Math.floor(experience / EXPERIENCE_PER_LEVEL) + 1;
}

export function getExperienceProgress(experience: number) {
  return (experience % EXPERIENCE_PER_LEVEL) / EXPERIENCE_PER_LEVEL;
}
