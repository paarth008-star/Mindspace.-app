import { UserRow, getDatabase } from './db';

export async function findUserByEmail(email: string) {
  const database = await getDatabase();
  return (
    (await database.getFirstAsync<UserRow>(
      'SELECT * FROM users WHERE email = ? COLLATE NOCASE LIMIT 1',
      email,
    )) ?? null
  );
}

export async function insertUser(user: UserRow) {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO users (id, email, display_name, password_hash, password_salt, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    user.id,
    user.email,
    user.display_name,
    user.password_hash,
    user.password_salt,
    user.created_at,
  );
}

export async function insertSession(tokenHash: string, userId: string, expiresAt: number) {
  const database = await getDatabase();
  await database.runAsync(
    'INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)',
    tokenHash,
    userId,
    expiresAt,
  );
}

export async function findUserForSession(tokenHash: string, now: number) {
  const database = await getDatabase();
  return (
    (await database.getFirstAsync<UserRow>(
      `SELECT u.* FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ?
       LIMIT 1`,
      tokenHash,
      now,
    )) ?? null
  );
}

export async function deleteSession(tokenHash: string) {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM sessions WHERE token_hash = ?', tokenHash);
}
