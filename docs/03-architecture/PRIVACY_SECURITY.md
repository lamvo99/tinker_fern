# Privacy and security requirements

## Privacy promise
For core tools, user-selected content is processed in the browser. The site must not upload selected files, text input, generated passwords, JSON, image bytes, filenames or output. This promise must be verified through browser network inspection for every tool.

## Threat model
- Malformed or huge files can crash browser tab or exhaust memory.
- SVG/HTML/JSON content can contain active markup or injection payloads.
- Third-party dependencies may have vulnerabilities or unexpected network behavior.
- Object URLs and local storage can retain sensitive data longer than expected.
- Analytics can accidentally capture query text, file names or content.

## Controls
- Allowlist supported formats; validate size and type; inspect signatures where practical.
- Default max input file size 20 MiB for MVP image tools; max 10 files per batch only if batch feature is explicitly implemented. Provide clear message and config constant.
- For image tools, decode in browser and reject unsupported/corrupt files; don't embed SVG as active DOM. Rasterize only in isolated safe flow if SVG support is later approved.
- For JSON/text, render user content as text, never `innerHTML`.
- Use strict Content Security Policy at host; start with self-only scripts/styles where feasible, no `unsafe-eval`; document any required exceptions.
- Apply `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, frame-ancestors policy, HTTPS and HSTS through hosting configuration.
- No API keys/secrets in source, build variables or client bundle.
- Analytics event allowlist; event schema rejects arbitrary properties. No content capture.
- Storage keys versioned; provide “Clear local preferences” option. Store only favorite IDs, recent tool IDs, theme and non-sensitive settings.
- Service worker caches app assets only; no user file Blob URLs or input content.
- Third-party outbound links labeled; no hidden redirects.

## Privacy review gate
Before release: network audit for each tool, policy text checked against implementation, local storage inspected, analytics disabled/tested, dependency audit passed, and no unexpected requests found.

## Security disclaimer
Client-side processing reduces data transfer but does not make the site immune to malicious files or browser/library bugs. Do not claim “100% secure” or “military-grade privacy.”
