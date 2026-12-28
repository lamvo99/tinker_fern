/**
 * Cookieless, aggregate web analytics for the production site.
 *
 * The production domain loads Vercel Web Analytics from the same-origin
 * `/_vercel/insights/script.js` endpoint. It sets no cookies and receives only
 * aggregate page views and allowlisted event names with non-content properties.
 * Local, preview and test hosts do not load the script, and visitors with Do
 * Not Track or Global Privacy Control enabled are excluded.
 */
const PRODUCTION_HOST = 'www.tinkerfern.work';

type VaFunction = (...args: unknown[]) => void;
type AnalyticsWindow = Window & { va?: VaFunction; vaq?: unknown[] };

function optedOut(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  const win = typeof window !== 'undefined' ? (window as Window & { doNotTrack?: string | null }) : null;
  return nav.doNotTrack === '1' || win?.doNotTrack === '1' || nav.globalPrivacyControl === true;
}

function onProductionHost(): boolean {
  return typeof window !== 'undefined' && window.location.hostname === PRODUCTION_HOST;
}

function ensureQueue(): AnalyticsWindow | null {
  if (typeof window === 'undefined' || !onProductionHost() || optedOut()) return null;
  const win = window as AnalyticsWindow;
  win.va =
    win.va ||
    function queue(...args: unknown[]) {
      (win.vaq = win.vaq || []).push(args);
    };
  return win;
}

export function initWebAnalytics(): void {
  if (typeof document === 'undefined') return;
  const win = ensureQueue();
  if (!win) return;
  if (document.querySelector('script[data-tinkerfern-analytics]')) return;
  const script = document.createElement('script');
  script.defer = true;
  script.src = '/_vercel/insights/script.js';
  script.dataset.tinkerfernAnalytics = 'vercel';
  document.head.append(script);
}

export function trackWebEvent(name: string, data: Record<string, string | number | boolean> = {}): void {
  if (!name) return;
  const win = ensureQueue();
  if (!win || typeof win.va !== 'function') return;
  win.va('event', { name, data });
}
