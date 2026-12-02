/**
 * Verifies sitemap.xml contains exactly the indexable built routes, each with
 * an absolute canonical URL, a lastmod, no noindex, and matching canonical.
 * If PREVIEW_URL is set, each URL is fetched and must return HTTP 200 without
 * redirecting.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { canonicalOrigin, routeForFile } from './lib/site.mjs';

const DIST = 'dist';
const ORIGIN = canonicalOrigin();
const SITEMAP = join(DIST, 'sitemap.xml');
const errors = [];

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(path));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

function htmlForRoute(route) {
  if (route === '/') return join(DIST, 'index.html');
  return join(DIST, `${route.replace(/^\//, '')}/index.html`);
}

if (!existsSync(SITEMAP)) {
  console.error('sitemap.xml is missing. Run npm run build and ensure the sitemap endpoint exists.');
  process.exit(1);
}

const xml = readFileSync(SITEMAP, 'utf8');

if (!/<urlset\b/.test(xml)) errors.push('sitemap.xml is not a <urlset> document');

const entries = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1] ?? '');
const urls = entries.map((entry) => /<loc>([^<]+)<\/loc>/.exec(entry)?.[1] ?? '').filter(Boolean);

if (urls.length === 0) errors.push('sitemap.xml has no <loc> entries');
if (new Set(urls).size !== urls.length) errors.push('sitemap.xml contains duplicate URLs');

for (const [index, entry] of entries.entries()) {
  const lastmod = /<lastmod>([^<]+)<\/lastmod>/.exec(entry)?.[1];
  if (!lastmod) errors.push(`entry ${index + 1} is missing <lastmod>`);
  else if (Number.isNaN(Date.parse(lastmod))) errors.push(`entry ${index + 1} has invalid lastmod ${lastmod}`);
}

const expected = new Set();
for (const file of walk(DIST)) {
  const route = routeForFile(relative(DIST, file));
  const html = readFileSync(file, 'utf8');
  if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) continue;
  expected.add(route);
}

for (const url of urls) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    errors.push(`invalid URL in sitemap: ${url}`);
    continue;
  }
  if (parsed.origin !== ORIGIN) errors.push(`${url}: wrong origin (expected ${ORIGIN})`);
  if (parsed.pathname !== '/' && parsed.pathname.endsWith('/')) errors.push(`${url}: trailing slash in sitemap`);
  if (parsed.search || parsed.hash) errors.push(`${url}: query/hash in sitemap`);

  const route = parsed.pathname;
  const htmlPath = htmlForRoute(route);
  if (!existsSync(htmlPath)) {
    errors.push(`${url}: no built HTML file`);
    continue;
  }
  const html = readFileSync(htmlPath, 'utf8');
  if (/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html)) errors.push(`${url}: page is noindex`);
  const canonical = /<link\s+rel="canonical"\s+href="([^"]+)"/i.exec(html)?.[1];
  if (canonical !== url) errors.push(`${url}: canonical is ${canonical ?? 'missing'}`);
}

for (const route of expected) {
  const url = route === '/' ? `${ORIGIN}/` : `${ORIGIN}${route}`;
  if (!urls.includes(url)) errors.push(`${route}: indexable route missing from sitemap`);
}

if (process.env.PREVIEW_URL) {
  const base = process.env.PREVIEW_URL.replace(/\/$/, '');
  for (const url of urls) {
    const target = `${base}${new URL(url).pathname}`;
    try {
      const response = await fetch(target, { redirect: 'manual' });
      if (response.status !== 200) errors.push(`${url}: preview returned ${response.status}`);
    } catch (error) {
      errors.push(`${url}: preview fetch failed (${error instanceof Error ? error.message : 'unknown'})`);
    }
  }
}

if (errors.length) {
  console.error(`Sitemap check failed with ${errors.length} error(s):`);
  for (const error of errors.slice(0, 100)) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Sitemap check passed: ${urls.length} indexable URLs, lastmod present, canonicals match.`);
