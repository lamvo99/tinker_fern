# Performance budgets

## Core Web Vitals target (75th percentile field data)
- LCP <= 2.5 seconds
- INP <= 200 milliseconds
- CLS <= 0.1

## Initial budgets (enforced at build where possible)
- Initial JS transferred on content-only route: <= 80 KiB gzip.
- Initial JS transferred on tool route before tool-specific chunk: <= 120 KiB gzip.
- Tool-specific chunk: aim <= 150 KiB gzip; heavy library chunk must be lazy and justified.
- CSS initial: <= 50 KiB gzip.
- No required remote font; font display must not block.
- Images: responsive AVIF/WebP where appropriate, explicit width/height/aspect ratio, lazy-load below fold.
- Avoid third-party scripts by default; each addition needs budget and privacy review.

## Test matrix
- Low-end desktop: Windows 10/11, 4 GB RAM, Intel i3-class CPU (representative constraint).
- Android: mid-range device, Chrome current and previous stable where practical.
- Slow network: throttled 4G / 1.6 Mbps and 150ms latency for synthetic tests.
- Large file: max accepted file; measure memory and UI responsiveness.

## Performance acceptance
- Home and tool page usable before below-fold sections load.
- Heavy operations use Worker where they would block main thread >50ms repeatedly.
- Progress indicator for operations expected >500ms; cancel available where feasible.
- No visible layout shift from banners, cards, font swaps or tool output.
