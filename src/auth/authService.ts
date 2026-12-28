import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

import { initializeAppState } from '../database/appState';
import { UserRow } from '../database/db';
import {
  deleteSession,
  findUserByEmail,
  findUserForSession,
  insertSession,
  insertUser,
} from '../database/users';
import { createSalt, hashPassword, hashToken } from './password';

const SESSION_KEY = 'mindspace.sessionToken';
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 30;

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type SignUpInput = SignInInput & {
  displayName: string;
};

function toAuthUser(row: UserRow): AuthUser {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
  };
}

async function startSession(user: UserRow): Promise<AuthUser> {
  const token = `${Crypto.randomUUID()}.${Crypto.randomUUID()}`;
  const tokenHash = await hashToken(token);
  await insertSession(tokenHash, user.id, Date.now() + SESSION_DURATION_MS);
  try {
    await SecureStore.setItemAsync(SESSION_KEY, token, {
      keychainAccessible: SecureStore.WHEN_UNLOCKED,
    });
  } catch (error) {
    await deleteSession(tokenHash);
    throw error;
  }
  return toAuthUser(user);
}

export async function restoreSession(): Promise<AuthUser | null> {
  const token = await SecureStore.getItemAsync(SESSION_KEY);
  if (!token) {
    return null;
  }

  const user = await findUserForSession(await hashToken(token), Date.now());
  if (!user) {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    return null;
  }
  return toAuthUser(user);
}

export async function signUp(input: SignUpInput): Promise<AuthUser> {
  const email = input.email.trim().toLowerCase();
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new Error('An account with this email already exists.');
  }

  const salt = await createSalt();
  const user: UserRow = {
    id: Crypto.randomUUID(),
    email,
    display_name: input.displayName.trim(),
    password_hash: await hashPassword(input.password, salt),
    password_salt: salt,
    created_at: new Date().toISOString(),
  };
  await insertUser(user);
  await initializeAppState(user.id);
  return startSession(user);
}

export async function signIn(input: SignInInput): Promise<AuthUser> {
  const user = await findUserByEmail(input.email.trim());
  if (!user) {
    throw new Error('Email or password is incorrect.');
  }

  const passwordHash = await hashPassword(input.password, user.password_salt);
  if (passwordHash !== user.password_hash) {
    throw new Error('Email or password is incorrect.');
  }
  return startSession(user);
}

export async function signOut() {
  const token = await SecureStore.getItemAsync(SESSION_KEY);
  try {
    if (token) {
      await deleteSession(await hashToken(token));
    }
  } finally {
    await SecureStore.deleteItemAsync(SESSION_KEY);
  }
}
