import * as Crypto from 'expo-crypto';

const PASSWORD_ITERATIONS = 1000;

export async function createSalt() {
  const bytes = await Crypto.getRandomBytesAsync(16);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function hashPassword(password: string, salt: string) {
  let value = `${salt}:${password}`;
  for (let iteration = 0; iteration < PASSWORD_ITERATIONS; iteration += 1) {
    value = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, value);
  }
  return value;
}

export async function hashToken(token: string) {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, token);
}
