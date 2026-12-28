import {
  AccessoryId,
  DecorationId,
  ProgressionState,
  accessoryOptions,
  decorationOptions,
} from '../data/progression';
import { getDatabase } from './db';

type ProgressionRow = {
  experience: number;
  blooms: number;
  selected_accessory: string;
  selected_decoration: string;
};

function isAccessoryId(value: string): value is AccessoryId {
  return accessoryOptions.some((option) => option.id === value);
}

function isDecorationId(value: string): value is DecorationId {
  return decorationOptions.some((option) => option.id === value);
}

export async function initializeProgression(userId: string) {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT OR IGNORE INTO progression
      (user_id, experience, blooms, selected_accessory, selected_decoration)
     VALUES (?, 0, 0, 'none', 'flowers')`,
    userId,
  );
}

export async function loadProgression(userId: string): Promise<ProgressionState | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<ProgressionRow>(
    `SELECT experience, blooms, selected_accessory, selected_decoration
     FROM progression WHERE user_id = ?`,
    userId,
  );
  if (!row) {
    return null;
  }

  return {
    experience: row.experience,
    blooms: row.blooms,
    selectedAccessory: isAccessoryId(row.selected_accessory) ? row.selected_accessory : 'none',
    selectedDecoration: isDecorationId(row.selected_decoration)
      ? row.selected_decoration
      : 'flowers',
  };
}

export async function saveProgression(userId: string, state: ProgressionState) {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO progression
      (user_id, experience, blooms, selected_accessory, selected_decoration)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       experience = excluded.experience,
       blooms = excluded.blooms,
       selected_accessory = excluded.selected_accessory,
       selected_decoration = excluded.selected_decoration`,
    userId,
    state.experience,
    state.blooms,
    state.selectedAccessory,
    state.selectedDecoration,
  );
}
