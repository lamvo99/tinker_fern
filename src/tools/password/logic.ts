/** Cryptographically secure password generation. Never uses Math.random. */

export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous: boolean;
}

export type RandomInt = (maxExclusive: number) => number;

export const PASSWORD_SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/';
export const AMBIGUOUS_CHARACTERS = 'Il1O0o';

export const DEFAULT_PASSWORD_OPTIONS: PasswordOptions = {
  length: 20,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

export function isCryptoAvailable(): boolean {
  return typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.getRandomValues === 'function';
}

export function cryptoRandomInt(maxExclusive: number): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0) throw new Error('maxExclusive must be a positive integer');
  if (!isCryptoAvailable()) throw new Error('Cryptographic randomness is unavailable.');
  const limit = Math.floor(0x1_0000_0000 / maxExclusive) * maxExclusive;
  const buffer = new Uint32Array(1);
  let value = 0;
  do {
    globalThis.crypto.getRandomValues(buffer);
    value = buffer[0] ?? 0;
  } while (value >= limit);
  return value % maxExclusive;
}

function stripAmbiguous(characters: string, exclude: boolean): string {
  if (!exclude) return characters;
  return Array.from(characters)
    .filter((char) => !AMBIGUOUS_CHARACTERS.includes(char))
    .join('');
}

export function characterGroups(options: PasswordOptions): string[] {
  const groups: string[] = [];
  if (options.lowercase) groups.push(stripAmbiguous('abcdefghijklmnopqrstuvwxyz', options.excludeAmbiguous));
  if (options.uppercase) groups.push(stripAmbiguous('ABCDEFGHIJKLMNOPQRSTUVWXYZ', options.excludeAmbiguous));
  if (options.numbers) groups.push(stripAmbiguous('0123456789', options.excludeAmbiguous));
  if (options.symbols) groups.push(stripAmbiguous(PASSWORD_SYMBOLS, options.excludeAmbiguous));
  return groups.filter((group) => group.length > 0);
}

export function validatePasswordOptions(options: PasswordOptions): string | null {
  if (!Number.isInteger(options.length)) return 'Length must be a whole number.';
  if (options.length < 8) return 'Length must be at least 8 characters.';
  if (options.length > 128) return 'Length cannot exceed 128 characters.';
  if (characterGroups(options).length === 0) return 'Select at least one character group.';
  return null;
}

export function generatePassword(options: PasswordOptions, randomInt: RandomInt = cryptoRandomInt): string {
  const error = validatePasswordOptions(options);
  if (error) throw new Error(error);

  const groups = characterGroups(options);
  const pool = groups.join('');
  const characters: string[] = [];

  // Guarantee at least one character from every selected group.
  for (const group of groups) {
    characters.push(group[randomInt(group.length)] ?? group[0] ?? '');
  }

  while (characters.length < options.length) {
    characters.push(pool[randomInt(pool.length)] ?? pool[0] ?? '');
  }

  // Fisher-Yates shuffle with the same cryptographic source.
  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(index + 1);
    const current = characters[index];
    characters[index] = characters[swapIndex] ?? '';
    characters[swapIndex] = current ?? '';
  }

  return characters.slice(0, options.length).join('');
}

export function entropyBits(options: PasswordOptions): number {
  const pool = characterGroups(options).join('').length;
  if (pool <= 1) return 0;
  return Math.round(options.length * Math.log2(pool));
}

export function strengthLabel(bits: number): { label: string; tone: 'weak' | 'fair' | 'strong' | 'very-strong' } {
  if (bits < 50) return { label: 'Weak', tone: 'weak' };
  if (bits < 70) return { label: 'Fair', tone: 'fair' };
  if (bits < 100) return { label: 'Strong', tone: 'strong' };
  return { label: 'Very strong', tone: 'very-strong' };
}
