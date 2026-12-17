import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  AMBIGUOUS_CHARACTERS,
  DEFAULT_PASSPHRASE_OPTIONS,
  DEFAULT_PASSWORD_OPTIONS,
  PASSPHRASE_WORDS,
  characterGroups,
  cryptoRandomInt,
  entropyBits,
  generatePassphrase,
  generatePassword,
  isCryptoAvailable,
  passphraseEntropyBits,
  strengthLabel,
  validatePassphraseOptions,
  validatePasswordOptions,
  type PassphraseOptions,
  type PasswordOptions,
} from '../../src/tools/password/logic';

const baseOptions: PasswordOptions = {
  length: 24,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

describe('password generator', () => {
  it('detects Web Crypto availability', () => {
    expect(isCryptoAvailable()).toBe(true);
  });

  it('generates the exact requested length with every selected group', () => {
    for (const length of [8, 20, 64, 128]) {
      const password = generatePassword({ ...baseOptions, length });
      expect(password.length).toBe(length);
      expect(/[a-z]/.test(password)).toBe(true);
      expect(/[A-Z]/.test(password)).toBe(true);
      expect(/[0-9]/.test(password)).toBe(true);
      expect(/[!@#$%^&*()\-_=+[\]{};:,.?/]/.test(password)).toBe(true);
    }
  });

  it('respects a single selected group', () => {
    const password = generatePassword({
      length: 12,
      lowercase: true,
      uppercase: false,
      numbers: false,
      symbols: false,
      excludeAmbiguous: false,
    });
    expect(password).toMatch(/^[a-z]{12}$/);
  });

  it('honours ambiguous character exclusion', () => {
    const password = generatePassword({ ...baseOptions, length: 128, excludeAmbiguous: true });
    for (const char of AMBIGUOUS_CHARACTERS) expect(password.includes(char)).toBe(false);
  });

  it('produces different output on repeated generation', () => {
    const first = generatePassword(baseOptions);
    const second = generatePassword(baseOptions);
    expect(first).not.toBe(second);
  });

  it('generates 1,000 unique passwords', () => {
    const values = new Set(Array.from({ length: 1000 }, () => generatePassword(baseOptions)));
    expect(values.size).toBe(1000);
  });

  it('validates length and group selection', () => {
    expect(validatePasswordOptions({ ...baseOptions, length: 7 })).toContain('at least 8');
    expect(validatePasswordOptions({ ...baseOptions, length: 129 })).toContain('128');
    expect(validatePasswordOptions({ ...baseOptions, length: 8.5 })).toContain('whole number');
    expect(
      validatePasswordOptions({
        length: 20,
        lowercase: false,
        uppercase: false,
        numbers: false,
        symbols: false,
        excludeAmbiguous: false,
      }),
    ).toContain('at least one');
  });

  it('works with an injected deterministic random source', () => {
    let counter = 0;
    const randomInt = (max: number): number => {
      counter = (counter + 7) % max;
      return counter;
    };
    const password = generatePassword({ ...baseOptions, length: 16 }, randomInt);
    expect(password.length).toBe(16);
    expect(validatePasswordOptions(baseOptions)).toBeNull();
  });

  it('always returns a character inside each requested group', () => {
    const groups = characterGroups(baseOptions);
    expect(groups.length).toBe(4);
    const password = generatePassword(baseOptions, () => 0);
    for (const group of groups) {
      expect([...password].some((char) => group.includes(char))).toBe(true);
    }
  });

  it('uses cryptographic randomness for integers', () => {
    const values = new Set(Array.from({ length: 200 }, () => cryptoRandomInt(1000)));
    expect(values.size).toBeGreaterThan(50);
    for (const value of values) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1000);
    }
  });

  it('rejects invalid bounds in cryptoRandomInt', () => {
    expect(() => cryptoRandomInt(0)).toThrow();
    expect(() => cryptoRandomInt(-1)).toThrow();
  });

  it('estimates entropy from the pool size', () => {
    expect(entropyBits(DEFAULT_PASSWORD_OPTIONS)).toBeGreaterThan(100);
    expect(
      entropyBits({
        length: 8,
        lowercase: true,
        uppercase: false,
        numbers: false,
        symbols: false,
        excludeAmbiguous: false,
      }),
    ).toBe(Math.round(8 * Math.log2(26)));
  });

  it('labels strength consistently', () => {
    expect(strengthLabel(30).label).toBe('Weak');
    expect(strengthLabel(60).label).toBe('Fair');
    expect(strengthLabel(90).label).toBe('Strong');
    expect(strengthLabel(140).label).toBe('Very strong');
  });

  it('generates word-based passphrases with separator, capitalization and optional digit', () => {
    const options: PassphraseOptions = {
      words: 6,
      separator: '-',
      capitalize: true,
      addNumber: true,
    };
    const value = generatePassphrase(options, () => 0);
    const parts = value.split('-');
    expect(parts).toHaveLength(7);
    expect(/^[A-Z][a-z]+$/.test(parts[0] ?? '')).toBe(true);
    expect(
      parts.slice(0, 6).every((word) => (PASSPHRASE_WORDS as readonly string[]).includes(word.toLowerCase())),
    ).toBe(true);
    expect(/^\d$/.test(parts[6] ?? '')).toBe(true);
    expect(validatePassphraseOptions(DEFAULT_PASSPHRASE_OPTIONS)).toBeNull();
    expect(validatePassphraseOptions({ ...DEFAULT_PASSPHRASE_OPTIONS, words: 2 })).toContain('at least 4');
    expect(validatePassphraseOptions({ ...DEFAULT_PASSPHRASE_OPTIONS, separator: '---' })).toContain('2 characters');
    expect(validatePassphraseOptions({ ...DEFAULT_PASSPHRASE_OPTIONS, words: 21 })).toContain('no more than 20');
  });

  it('estimates passphrase entropy from word list size and optional digit', () => {
    const base = passphraseEntropyBits({ words: 10, separator: '-', capitalize: false, addNumber: false });
    expect(base).toBe(Math.round(10 * Math.log2(PASSPHRASE_WORDS.length)));
    expect(passphraseEntropyBits({ words: 10, separator: '-', capitalize: false, addNumber: true })).toBeGreaterThan(
      base,
    );
  });

  it('keeps passphrase generation free of Math.random', () => {
    const source = readFileSync(new URL('../../src/tools/password/logic.ts', import.meta.url), 'utf8');
    expect(source).not.toMatch(/Math\.random\s*\(/);
  });
});
