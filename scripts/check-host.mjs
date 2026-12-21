/**
 * Fails when the built output references a host other than the canonical
 * SITE_URL host, or when robots/sitemap disagree with it.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { canonicalOrigin } from './lib/site.mjs';

const DIST = 'dist';
const ORIGIN = canonicalOrigin();
const HOST = new URL(ORIGIN).host;
const errors = [];

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (/\.(html|xml|txt|webmanifest)$/.test(entry.name)) files.push(path);
  }
  return files;
}

for (const file of walk(DIST)) {
  const content = readFileSync(file, 'utf8');
  const route = relative(DIST, file);
  for (const match of content.matchAll(/https?:\/\/(www\.)?tinkerfern\.work[^\s"'<>]*/gi)) {
    const url = new URL(match[0]);
    if (url.host !== HOST) errors.push(`${route}: non-canonical host ${url.host}`);
    if (url.protocol !== 'https:') errors.push(`${route}: insecure link ${url.href}`);
    if (url.pathname !== '/' && url.pathname.endsWith('/')) {
      errors.push(`${route}: trailing slash in absolute URL ${url.href}`);
    }
  }
}

const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) errors.push('robots.txt sitemap is not canonical');
if (!robots.includes('Allow: /')) errors.push('robots.txt should allow public pages');
if (robots.includes('Disallow: /search')) errors.push('do not Disallow /search; use noindex so crawlers can read it');
if (!/name="robots"[^>]*noindex/i.test(readFileSync(join(DIST, 'search', 'index.html'), 'utf8'))) {
  errors.push('/search must be noindex');
}
const appDetailDirs = readdirSync(join(DIST, 'apps'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(join(DIST, 'apps', entry.name, 'index.html')))
  .map((entry) => entry.name);
const appsIndexNoindex = /name="robots"[^>]*noindex/i.test(readFileSync(join(DIST, 'apps', 'index.html'), 'utf8'));
if (appDetailDirs.length === 0 && !appsIndexNoindex) {
  errors.push('/apps must be noindex while no app is verified');
}
if (appDetailDirs.length > 0 && appsIndexNoindex) {
  errors.push('/apps must be indexable when verified app pages exist');
}

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
if (!sitemap.includes(`${ORIGIN}/`)) errors.push('sitemap.xml does not use the canonical origin');

if (errors.length) {
  console.error(`Host check failed with ${errors.length} error(s):`);
  for (const error of errors.slice(0, 50)) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Host check passed: canonical host ${HOST}.`);
