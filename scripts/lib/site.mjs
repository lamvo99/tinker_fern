import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Canonical origin used by build checks. Mirrors SITE_URL/astro.config.mjs. */
export function canonicalOrigin() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  try {
    const source = readFileSync(join(process.cwd(), 'src', 'config', 'site.ts'), 'utf8');
    const fallback = /'https:\/\/[^']+'/.exec(source)?.[0]?.slice(1, -1);
    if (fallback) return fallback.replace(/\/$/, '');
  } catch {
    /* fall through */
  }
  return 'https://tinkerfern.work';
}

export function routeForFile(relativePath) {
  const posix = relativePath.replace(/\\/g, '/').replace(/^\.\//, '');
  if (posix === 'index.html') return '/';
  if (posix.endsWith('/index.html')) return `/${posix.slice(0, -'/index.html'.length)}`;
  if (posix === '404.html') return '/404.html';
  return `/${posix}`;
}

export function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)));
}
