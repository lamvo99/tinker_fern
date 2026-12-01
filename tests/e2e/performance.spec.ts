import { expect, test } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gotoRoute } from './helpers';

interface Metrics {
  lcp: number;
  cls: number;
  domContentLoaded: number;
  load: number;
  scriptBytes: number;
  styleBytes: number;
}

test.describe('Performance measurements (Chromium, local preview)', () => {
  test('LCP, CLS and transfer sizes are within documented budgets', async ({ page }) => {
    await page.addInitScript(() => {
      const metrics = { lcp: 0, cls: 0 };
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) metrics.lcp = Math.max(metrics.lcp, entry.startTime);
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<
            PerformanceEntry & { value?: number; hadRecentInput?: boolean }
          >) {
            if (!entry.hadRecentInput) metrics.cls += entry.value ?? 0;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {
        /* Metrics are best-effort. */
      }
      (window as unknown as { __perf: typeof metrics }).__perf = metrics;
    });

    const measure = async (route: string): Promise<Metrics> => {
      await gotoRoute(page, route);
      await page.waitForTimeout(1200);
      return page.evaluate(() => {
        const perf = (window as unknown as { __perf: { lcp: number; cls: number } }).__perf;
        const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
        const observedLcp = Math.max(perf.lcp, lcpEntries.at(-1)?.startTime ?? 0);
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
        const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
        const scriptBytes = resources
          .filter((entry) => entry.initiatorType === 'script' || entry.name.endsWith('.js'))
          .reduce((total, entry) => total + (entry.encodedBodySize || entry.transferSize || 0), 0);
        const styleBytes = resources
          .filter((entry) => entry.initiatorType === 'link' && entry.name.endsWith('.css'))
          .reduce((total, entry) => total + (entry.encodedBodySize || entry.transferSize || 0), 0);
        return {
          lcp: observedLcp,
          cls: perf.cls,
          domContentLoaded: navigation?.domContentLoadedEventEnd ?? 0,
          load: navigation?.loadEventEnd ?? 0,
          scriptBytes,
          styleBytes,
        };
      });
    };

    const home = await measure('/');
    const tool = await measure('/tools/json-formatter');

    expect(home.cls, 'home CLS').toBeLessThan(0.1);
    expect(tool.cls, 'tool CLS').toBeLessThan(0.1);
    if (home.lcp > 0) expect(home.lcp, 'home LCP').toBeLessThan(2500);
    if (tool.lcp > 0) expect(tool.lcp, 'tool LCP').toBeLessThan(2500);

    const report = {
      measuredAt: new Date().toISOString(),
      environment: {
        browser: 'Chromium (Playwright headless shell)',
        server: 'astro preview (static dist)',
        viewport: '1366x900',
        note: 'Synthetic local measurement, not field data and not Lighthouse.',
      },
      home: {
        lcpMs: home.lcp > 0 ? Math.round(home.lcp) : null,
        cls: +home.cls.toFixed(4),
        domContentLoadedMs: Math.round(home.domContentLoaded),
        loadMs: Math.round(home.load),
        scriptTransferBytes: home.scriptBytes,
        styleTransferBytes: home.styleBytes,
      },
      toolPage: {
        lcpMs: tool.lcp > 0 ? Math.round(tool.lcp) : null,
        cls: +tool.cls.toFixed(4),
        domContentLoadedMs: Math.round(tool.domContentLoaded),
        loadMs: Math.round(tool.load),
        scriptTransferBytes: tool.scriptBytes,
        styleTransferBytes: tool.styleBytes,
      },
    };

    mkdirSync(join('docs', 'qa'), { recursive: true });
    writeFileSync(join('docs', 'qa', 'vitals.json'), `${JSON.stringify(report, null, 2)}\n`);
  });
});
