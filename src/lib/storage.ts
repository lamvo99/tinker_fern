/**
 * Safe, versioned local storage helpers.
 * Only tool IDs and the theme preference are ever stored — never user content.
 */
import { STORAGE_KEYS } from '../config/site';

export const MAX_RECENT = 6;
export const MAX_FAVORITES = 24;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function storageAvailable(): boolean {
  try {
    const probe = `${STORAGE_KEYS.theme}.probe`;
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}

function sanitizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string' && /^[a-z0-9-]{1,64}$/.test(item));
}

export function getRecentIds(): string[] {
  return sanitizeIds(readJson<unknown>(STORAGE_KEYS.recent, [])).slice(0, MAX_RECENT);
}

export function recordRecent(id: string): void {
  const next = [id, ...getRecentIds().filter((entry) => entry !== id)].slice(0, MAX_RECENT);
  writeJson(STORAGE_KEYS.recent, next);
}

export function getFavoriteIds(): string[] {
  return sanitizeIds(readJson<unknown>(STORAGE_KEYS.favorites, [])).slice(0, MAX_FAVORITES);
}

export function isFavorite(id: string): boolean {
  return getFavoriteIds().includes(id);
}

export function toggleFavorite(id: string): boolean {
  const current = getFavoriteIds();
  const exists = current.includes(id);
  const next = exists ? current.filter((entry) => entry !== id) : [id, ...current];
  const saved = writeJson(STORAGE_KEYS.favorites, next);
  return saved ? !exists : exists;
}

export function clearLocalPreferences(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.theme);
    window.localStorage.removeItem(STORAGE_KEYS.favorites);
    window.localStorage.removeItem(STORAGE_KEYS.recent);
    window.localStorage.removeItem('tinkerfern.prefs.v1');
  } catch {
    /* Storage unavailable: nothing to clear. */
  }
}
