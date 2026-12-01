# PWA and offline behavior

## Goal
Offer installability and useful offline access as a progressive enhancement, not as a dependency for the website to function.

## Requirements
- Valid web app manifest: TinkerFern name/short name, start_url, scope, display standalone, theme/background colors, icon sizes including maskable.
- Service worker caches static shell, CSS, fonts (if self-hosted), icons, and explicitly listed tool chunks.
- Cache versioning; activate new cache and remove obsolete caches safely.
- Navigation: network-first with static fallback or precache strategy appropriate to host; document chosen strategy.
- Tool page offline support marked `verified` only after a test with cold cache then offline.
- Offline page tells user which features may require uncached assets; includes retry.
- Do not cache external app store pages, analytics, dynamic third-party resources or user data.
- Update UX: notify user unobtrusively when a new version is available; don't interrupt processing.

## Offline acceptance
1. Visit tool while online and wait until dependencies loaded.
2. Switch browser offline.
3. Reload and perform representative operation.
4. Confirm output works and no uncached request blocks.
5. Confirm app update doesn't delete active tool assets during a task.
