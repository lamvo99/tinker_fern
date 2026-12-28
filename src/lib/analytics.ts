/**
 * Privacy-preserving analytics wrapper.
 *
 * Disabled unless an owner configures PUBLIC_ANALYTICS_ENABLED and a public
 * endpoint. Only allowlisted event names and non-content properties are sent.
 * User text, filenames, values and outputs are never accepted as properties.
 */

import { trackWebEvent } from './web-analytics';

const ALLOWED_EVENTS = new Set([
  'tool_view',
  'tool_start',
  'tool_success',
  'tool_completed',
  'tool_error',
  'result_copy',
  'result_download',
  'related_click',
  'search_used',
  'app_cta_view',
  'app_cta_click',
  'pwa_install_prompt',
  'pwa_installed',
]);

const ALLOWED_PROPERTIES = new Set([
  'tool',
  'category',
  'mode',
  'format',
  'size_bucket',
  'error_code',
  'placement',
  'app',
  'platform',
  'from',
  'to',
  'result_count',
]);

export type AnalyticsValue = string | number | boolean;
export type AnalyticsProps = Record<string, AnalyticsValue>;

export interface AnalyticsConfig {
  enabled: boolean;
  endpoint: string | null;
}

export interface AnalyticsDependencies {
  send: (endpoint: string, payload: string) => void;
  isOptedOut: () => boolean;
  now?: () => number;
}

let cachedConfig: AnalyticsConfig | null = null;

export function analyticsConfig(): AnalyticsConfig {
  if (cachedConfig) return cachedConfig;
  const env = ((import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {}) as Record<
    string,
    string | undefined
  >;
  const endpoint = env.PUBLIC_ANALYTICS_ENDPOINT?.trim() ?? '';
  const enabled = env.PUBLIC_ANALYTICS_ENABLED === 'true' && /^https?:\/\//.test(endpoint);
  cachedConfig = { enabled, endpoint: enabled ? endpoint : null };
  return cachedConfig;
}

export function optedOut(navigatorValue: Navigator = navigator, windowValue: Window = window): boolean {
  const nav = navigatorValue as Navigator & { globalPrivacyControl?: boolean };
  const win = windowValue as Window & { doNotTrack?: string | null };
  return nav.doNotTrack === '1' || win.doNotTrack === '1' || nav.globalPrivacyControl === true;
}

export function sanitizeProperties(props: AnalyticsProps = {}): AnalyticsProps {
  const safe: AnalyticsProps = {};
  for (const [key, value] of Object.entries(props)) {
    if (!ALLOWED_PROPERTIES.has(key)) continue;
    if (typeof value === 'string') {
      if (value.length === 0) continue;
      safe[key] = value.slice(0, 64);
    } else if (typeof value === 'number' && Number.isFinite(value)) {
      safe[key] = Math.round(value);
    } else if (typeof value === 'boolean') {
      safe[key] = value;
    }
  }
  return safe;
}

export function createTracker(config: AnalyticsConfig, dependencies: AnalyticsDependencies) {
  return {
    track(event: string, props: AnalyticsProps = {}): boolean {
      if (!config.enabled || !config.endpoint) return false;
      if (!ALLOWED_EVENTS.has(event)) return false;
      if (dependencies.isOptedOut()) return false;
      const payload = JSON.stringify({ event, props: sanitizeProperties(props) });
      try {
        dependencies.send(config.endpoint, payload);
        return true;
      } catch {
        return false;
      }
    },
  };
}

function browserSend(endpoint: string, payload: string): void {
  const body = new Blob([payload], { type: 'application/json' });
  if (typeof navigator.sendBeacon === 'function' && navigator.sendBeacon(endpoint, body)) return;
  void fetch(endpoint, {
    method: 'POST',
    body,
    keepalive: true,
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json' },
  }).catch(() => undefined);
}

const tracker = createTracker(analyticsConfig(), {
  send: browserSend,
  isOptedOut: () => optedOut(),
});

export function track(event: string, props: AnalyticsProps = {}): boolean {
  const sent = tracker.track(event, props);
  if (ALLOWED_EVENTS.has(event)) {
    try {
      trackWebEvent(event, sanitizeProperties(props));
    } catch {
      /* Measurement must never break a tool interaction. */
    }
  }
  return sent;
}

export function activeToolId(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  return document.body.dataset.toolId || undefined;
}

let lastStatus: string | null = null;

/** Emits one success/error event per state transition, never content. */
export function trackToolStatus(kind: 'success' | 'error' | 'info' | 'warning' | 'idle'): void {
  if (kind !== 'success' && kind !== 'error') {
    lastStatus = null;
    return;
  }
  const tool = activeToolId();
  if (!tool) return;
  if (lastStatus === kind) return;
  lastStatus = kind;
  track(kind === 'success' ? 'tool_completed' : 'tool_error', {
    tool,
    ...(kind === 'error' ? { error_code: 'tool_error' } : {}),
  });
}

export function resetToolStatusTracking(): void {
  lastStatus = null;
}

export function trackResult(action: 'copy' | 'download', format?: string): void {
  const tool = activeToolId();
  if (!tool) return;
  track(action === 'copy' ? 'result_copy' : 'result_download', {
    tool,
    ...(format ? { format } : {}),
  });
}

export function initToolAnalytics(): void {
  const tool = activeToolId();
  if (!tool) return;
  resetToolStatusTracking();
  track('tool_view', { tool });

  let started = false;
  const start = (): void => {
    if (started) return;
    started = true;
    track('tool_start', { tool });
  };
  const root = document.querySelector<HTMLElement>('[data-tool]');
  if (!root) return;
  root.addEventListener('input', start, { once: true, capture: true });
  root.addEventListener('change', start, { once: true, capture: true });
  root.addEventListener('drop', start, { once: true, capture: true });
}
