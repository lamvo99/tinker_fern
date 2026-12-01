# Research synthesis and decisions

## Why static rendering
Google recommends crawlable links, descriptive URLs, sitemaps and useful content. JavaScript sites can be indexed, but rendering is a separate processing stage and pre-rendering improves speed and crawler reliability. Therefore tool pages must ship meaningful HTML at build time.

## Why not mass-create SEO pages
Google's spam policies identify scaled content abuse when many unoriginal pages are produced primarily to manipulate rankings. Tool variants must be genuinely distinct and useful; no keyword swapping templates.

## Why client-side workers
Web Workers run scripts on background threads and prevent heavy processing from blocking the UI. Use them for large text diff/image tasks where benchmarks show main-thread blocking.

## Why explicit file lifecycle
Blob object URLs retain resources until revoked; release URLs when the preview/download is no longer accessible. File handling must validate types/limits and consider malformed file/parser risks.

## Performance target
Core Web Vitals “good” targets: LCP <=2.5s, INP <=200ms, CLS <=0.1 at 75th percentile. These are user experience targets, not a guarantee of search ranking.

## References
See `SOURCE_REGISTER.md` for official links. Competitor patterns are listed in `MARKET_AND_REFERENCE_RESEARCH.md`.
