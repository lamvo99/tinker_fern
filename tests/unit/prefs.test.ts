// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { clearPreferences, getPreference, setPreference } from '../../src/lib/prefs';
import { clearLocalPreferences } from '../../src/lib/storage';

describe('tool preferences', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('stores and reads typed preferences per tool', () => {
    setPreference('json-formatter', 'indent', '4');
    setPreference('image-compressor', 'quality', 80);
    expect(getPreference('json-formatter', 'indent', '2')).toBe('4');
    expect(getPreference('image-compressor', 'quality', 90)).toBe(80);
    expect(getPreference('json-formatter', 'missing', 'fallback')).toBe('fallback');
  });

  it('falls back when the stored type does not match', () => {
    setPreference('qr-generator', 'size', 512);
    expect(getPreference('qr-generator', 'size', '256')).toBe('256');
  });

  it('clears preferences through the global clear action', () => {
    setPreference('json-formatter', 'indent', 'tab');
    clearLocalPreferences();
    expect(getPreference('json-formatter', 'indent', '2')).toBe('2');
  });

  it('exposes a direct clear and tolerates corrupt storage', () => {
    localStorage.setItem('tinkerfern.prefs.v1', '{broken');
    expect(getPreference('x', 'y', 1)).toBe(1);
    clearPreferences();
  });
});
