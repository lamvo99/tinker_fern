import { describe, expect, it } from 'vitest';
import { createTracker, optedOut, sanitizeProperties, type AnalyticsConfig } from '../../src/lib/analytics';

const enabled: AnalyticsConfig = { enabled: true, endpoint: 'https://analytics.example/event' };

function harness(overrides: Partial<AnalyticsConfig> = {}) {
  const sent: string[] = [];
  const tracker = createTracker(
    { ...enabled, ...overrides },
    {
      send: (_endpoint, payload) => sent.push(payload),
      isOptedOut: () => false,
    },
  );
  return { tracker, sent };
}

describe('privacy analytics wrapper', () => {
  it('sends only allowlisted events with allowlisted properties', () => {
    const { tracker, sent } = harness();
    const ok = tracker.track('tool_success', {
      tool: 'json-formatter',
      format: 'json',
      mode: 'format',
      size_bucket: '1-10kb',
      text: 'SECRET CONTENT',
      filename: 'private.png',
      value: 42,
    });
    expect(ok).toBe(true);
    expect(sent).toHaveLength(1);
    const payload = JSON.parse(sent[0] ?? '{}') as { event: string; props: Record<string, unknown> };
    expect(payload.event).toBe('tool_success');
    expect(payload.props).toEqual({
      tool: 'json-formatter',
      format: 'json',
      mode: 'format',
      size_bucket: '1-10kb',
    });
    expect(JSON.stringify(payload)).not.toContain('SECRET');
    expect(JSON.stringify(payload)).not.toContain('private.png');
  });

  it('rejects unknown event names', () => {
    const { tracker, sent } = harness();
    expect(tracker.track('content_captured', { tool: 'json-formatter' })).toBe(false);
    expect(sent).toHaveLength(0);
  });

  it('does nothing when disabled or no endpoint', () => {
    expect(harness({ enabled: false }).tracker.track('tool_view', { tool: 'x' })).toBe(false);
    expect(harness({ endpoint: null }).tracker.track('tool_view', { tool: 'x' })).toBe(false);
    expect(harness({ enabled: false }).sent).toHaveLength(0);
  });

  it('does nothing when the visitor opts out', () => {
    const sent: string[] = [];
    const tracker = createTracker(enabled, {
      send: (_endpoint, payload) => sent.push(payload),
      isOptedOut: () => true,
    });
    expect(tracker.track('tool_view', { tool: 'x' })).toBe(false);
    expect(sent).toHaveLength(0);
  });

  it('detects DNT and Global Privacy Control', () => {
    expect(optedOut({ doNotTrack: '1' } as Navigator, {} as Window)).toBe(true);
    expect(optedOut({ doNotTrack: null, globalPrivacyControl: true } as unknown as Navigator, {} as Window)).toBe(true);
    expect(optedOut({ doNotTrack: '0' } as Navigator, { doNotTrack: null } as unknown as Window)).toBe(false);
  });

  it('sanitizes and truncates values without accepting objects', () => {
    const safe = sanitizeProperties({
      tool: 'a'.repeat(100),
      result_count: 12.6,
      app: { nested: 'object' } as unknown as string,
      text: 'nope',
    });
    expect(safe).toEqual({ tool: 'a'.repeat(64), result_count: 13 });
  });

  it('never throws when the transport fails', () => {
    const tracker = createTracker(enabled, {
      send: () => {
        throw new Error('network');
      },
      isOptedOut: () => false,
    });
    expect(tracker.track('tool_view', { tool: 'x' })).toBe(false);
  });
});
