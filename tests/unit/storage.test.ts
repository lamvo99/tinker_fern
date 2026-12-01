// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  MAX_RECENT,
  clearLocalPreferences,
  getFavoriteIds,
  getRecentIds,
  isFavorite,
  recordRecent,
  storageAvailable,
  toggleFavorite,
} from '../../src/lib/storage';
import { STORAGE_KEYS } from '../../src/config/site';

describe('local storage helpers', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('reports storage availability', () => {
    expect(storageAvailable()).toBe(true);
  });

  it('records recent tools without duplicates and caps the list', () => {
    for (const id of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'a']) recordRecent(id);
    const recent = getRecentIds();
    expect(recent).toHaveLength(MAX_RECENT);
    expect(recent[0]).toBe('a');
    expect(new Set(recent).size).toBe(recent.length);
  });

  it('toggles favorites on and off', () => {
    expect(isFavorite('json-formatter')).toBe(false);
    expect(toggleFavorite('json-formatter')).toBe(true);
    expect(isFavorite('json-formatter')).toBe(true);
    expect(toggleFavorite('json-formatter')).toBe(false);
    expect(isFavorite('json-formatter')).toBe(false);
  });

  it('ignores malformed or hostile stored values', () => {
    window.localStorage.setItem(STORAGE_KEYS.favorites, '{"not":"an array"}');
    expect(getFavoriteIds()).toEqual([]);
    window.localStorage.setItem(STORAGE_KEYS.recent, '["ok-id","bad id","<script>","UPPER"]');
    expect(getRecentIds()).toEqual(['ok-id']);
  });

  it('survives corrupt JSON', () => {
    window.localStorage.setItem(STORAGE_KEYS.recent, '{broken');
    expect(getRecentIds()).toEqual([]);
  });

  it('clears all local preferences', () => {
    recordRecent('json-formatter');
    toggleFavorite('base64');
    clearLocalPreferences();
    expect(getRecentIds()).toEqual([]);
    expect(getFavoriteIds()).toEqual([]);
    expect(window.localStorage.getItem(STORAGE_KEYS.theme)).toBeNull();
  });
});
