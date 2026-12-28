/**
 * Static SEO lint over the built HTML output.
 * Rules: one H1, title <= 60, description 110-160, exact canonical host,
 * required OG tags, unique title/description, parseable JSON-LD, image alt
 * attributes and no internal links to a non-canonical host.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { canonicalOrigin, decodeEntities, routeForFile } from './lib/site.mjs';

const DIST = 'dist';
const ORIGIN = canonicalOrigin();
const CANONICAL_HOST = new URL(ORIGIN).host;

const errors = [];
const warnings = [];
const titles = new Map();
const descriptions = new Map();

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(path));
    else if (entry.name.endsWith('.html')) files.push(path);
  }
  return files;
}

function matchOne(html, regex) {
  return regex.exec(html)?.[1] ?? null;
}

function isNoindex(html) {
  return /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
}

const files = walk(DIST);
if (files.length === 0) {
  errors.push('No HTML files found in dist/. Run npm run build first.');
}

for (const file of files) {
  const route = routeForFile(relative(DIST, file));
  const html = readFileSync(file, 'utf8');
  const add = (message) => errors.push(`${route}: ${message}`);

  // Astro static redirects are noindex meta-refresh bridge pages for legacy
  // URLs; they are not indexable content and must stay out of the sitemap.
  if (/<meta[^>]+http-equiv=["']refresh["'][^>]*>/i.test(html)) {
    if (!isNoindex(html)) add('redirect page is missing noindex');
    continue;
  }

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) add(`expected exactly 1 H1, found ${h1Count}`);

  const titleRaw = matchOne(html, /<title>([^<]*)<\/title>/i);
  const title = titleRaw ? decodeEntities(titleRaw).trim() : '';
  if (!title) add('missing <title>');
  else {
    if (title.length > 60) add(`title is ${title.length} chars (max 60): "${title}"`);
    if (titles.has(title)) add(`duplicate title with ${titles.get(title)}`);
    else titles.set(title, route);
  }

  const descriptionRaw = matchOne(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const description = descriptionRaw ? decodeEntities(descriptionRaw).trim() : '';
  if (!description) add('missing meta description');
  else {
    const localeSegment = /^\/([a-z]{2})(?:\/|$)/.exec(route)?.[1];
    const cjk = localeSegment === 'ja' || localeSegment === 'ko' || localeSegment === 'zh';
    const minDescription = cjk ? 50 : 110;
    if (description.length < minDescription || description.length > 160) {
      add(`description is ${description.length} chars (expected ${minDescription}-160): "${description}"`);
    }
    if (descriptions.has(description)) add(`duplicate description with ${descriptions.get(description)}`);
    else descriptions.set(description, route);
  }

  const canonical = matchOne(html, /<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonical) add('missing canonical');
  else {
    try {
      const url = new URL(canonical);
      if (url.host !== CANONICAL_HOST) add(`canonical host ${url.host} != ${CANONICAL_HOST}`);
      if (url.pathname !== '/' && url.pathname.endsWith('/')) add(`canonical has trailing slash: ${canonical}`);
      if (url.search || url.hash) add(`canonical contains query/hash: ${canonical}`);
      if (url.protocol !== 'https:') add(`canonical is not HTTPS: ${canonical}`);
      if (route === '/404.html') {
        if (url.href !== `${ORIGIN}/404` && url.href !== `${ORIGIN}/404.html`) {
          add(`canonical ${url.href} is not the 404 page URL`);
        }
      } else {
        const expected = route === '/' ? `${ORIGIN}/` : `${ORIGIN}${route.replace(/\/$/, '')}`;
        if (url.href !== expected) add(`canonical ${url.href} != expected ${expected}`);
      }
    } catch {
      add(`canonical is not a valid absolute URL: ${canonical}`);
    }
  }

  for (const property of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type']) {
    if (!new RegExp(`property="${property}"`, 'i').test(html)) add(`missing ${property}`);
  }
  if (!/<meta\s+property="og:image:alt"\s+content="[^"]+"/i.test(html)) add('missing og:image:alt');
  if (!/<meta\s+name="twitter:card"/i.test(html)) add('missing twitter:card');

  for (const match of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(match[1] ?? '');
    } catch {
      add('JSON-LD block is not valid JSON');
    }
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\balt\s*=/i.test(match[0])) add(`image without alt: ${match[0].slice(0, 100)}`);
  }

  for (const match of html.matchAll(/\b(?:href|src)="(https?:\/\/[^"]+)"/gi)) {
    try {
      const url = new URL(match[1]);
      if (url.host === 'tinkerfern.work' || url.host === 'www.tinkerfern.work') {
        if (url.host !== CANONICAL_HOST) add(`link to non-canonical host: ${url.href}`);
        if (url.protocol !== 'https:') add(`insecure absolute internal link: ${url.href}`);
      }
    } catch {
      add(`invalid absolute URL: ${match[1]}`);
    }
  }

  if (isNoindex(html)) warnings.push(`${route}: noindex page (must be excluded from sitemap)`);
}

if (warnings.length) {
  console.log(`SEO lint notes (${warnings.length}):`);
  for (const warning of warnings.slice(0, 20)) console.log(`  - ${warning}`);
}

if (errors.length) {
  console.error(`SEO lint failed with ${errors.length} error(s):`);
  for (const error of errors.slice(0, 200)) console.error(`  - ${error}`);
  if (errors.length > 200) console.error(`  ... ${errors.length - 200} more`);
  process.exit(1);
}

console.log(`SEO lint passed: ${files.length} pages, canonical host ${CANONICAL_HOST}.`);
