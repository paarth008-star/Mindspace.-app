import { MissionId, missions } from '../data/missions';
import { getDatabase } from './db';

export type PersistedAppState = {
  sparks: number;
  completedMissions: MissionId[];
  messageIndex: number;
  reducedMotion: boolean;
};

type AppStateRow = {
  sparks: number;
  completed_missions: string;
  message_index: number;
  reduced_motion: number;
};

export async function initializeAppState(userId: string) {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT OR IGNORE INTO app_state
      (user_id, sparks, completed_missions, message_index, reduced_motion)
     VALUES (?, 120, '[]', 0, 0)`,
    userId,
  );
}

export async function loadAppState(userId: string): Promise<PersistedAppState | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<AppStateRow>(
    `SELECT sparks, completed_missions, message_index, reduced_motion
     FROM app_state WHERE user_id = ?`,
    userId,
  );
  if (!row) {
    return null;
  }

  let completedMissions: MissionId[] = [];
  try {
    const parsed: unknown = JSON.parse(row.completed_missions);
    if (Array.isArray(parsed)) {
      completedMissions = parsed.filter((id): id is MissionId =>
        missions.some((mission) => mission.id === id),
      );
    }
  } catch {
    completedMissions = [];
  }

  return {
    sparks: row.sparks,
    completedMissions,
    messageIndex: row.message_index,
    reducedMotion: row.reduced_motion === 1,
  };
}

export async function saveAppState(userId: string, state: PersistedAppState) {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO app_state
      (user_id, sparks, completed_missions, message_index, reduced_motion)
     VALUES (?, ?, ?, ?, ?)
     ON CONFLICT(user_id) DO UPDATE SET
       sparks = excluded.sparks,
       completed_missions = excluded.completed_missions,
       message_index = excluded.message_index,
       reduced_motion = excluded.reduced_motion`,
    userId,
    state.sparks,
    JSON.stringify(state.completedMissions),
    state.messageIndex,
    state.reducedMotion ? 1 : 0,
  );
}
