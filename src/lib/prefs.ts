/** Versioned, non-sensitive tool preferences (indent, quality, size…). */
const KEY = 'tinkerfern.prefs.v1';

interface PrefStore {
  [tool: string]: Record<string, string | number | boolean>;
}

function read(): PrefStore {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as PrefStore) : {};
  } catch {
    return {};
  }
}

function write(store: PrefStore): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* Preferences are optional. */
  }
}

export function getPreference<T extends string | number | boolean>(tool: string, key: string, fallback: T): T {
  const value = read()[tool]?.[key];
  return (typeof value === typeof fallback ? (value as T) : fallback) as T;
}

export function setPreference(tool: string, key: string, value: string | number | boolean): void {
  const store = read();
  store[tool] = { ...(store[tool] ?? {}), [key]: value };
  write(store);
}

export function clearPreferences(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
