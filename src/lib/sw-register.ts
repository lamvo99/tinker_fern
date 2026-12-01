/**
 * Registers the service worker in production builds and surfaces update notices.
 * A missing service worker never blocks the site.
 */
export function registerServiceWorker(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((registration) => {
        const banner = document.querySelector<HTMLElement>('[data-update-banner]');
        if (!banner) return;

        const show = (): void => {
          banner.hidden = false;
        };
        const reload = banner.querySelector<HTMLButtonElement>('[data-update-reload]');
        const dismiss = banner.querySelector<HTMLButtonElement>('[data-update-dismiss]');

        reload?.addEventListener('click', () => window.location.reload());
        dismiss?.addEventListener('click', () => {
          banner.hidden = true;
        });

        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;
          worker?.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) show();
          });
        });

        if (registration.waiting && navigator.serviceWorker.controller) show();
      })
      .catch(() => {
        /* Offline support is progressive enhancement. */
      });
  });
}
