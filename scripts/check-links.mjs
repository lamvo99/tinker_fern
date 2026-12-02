/**
 * Static internal-link checker over dist/.
 * Verifies every internal href/src resolves to a built file and that every
 * indexable page has at least 3 internal inbound links.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { routeForFile } from './lib/site.mjs';

const DIST = 'dist';
const errors = [];
const inbound = new Map();

function walk(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
}

function isNoindex(html) {
  return /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
}

function resolveTarget(rawPath) {
  let path = rawPath.split('#')[0].split('?')[0];
  if (!path.startsWith('/')) return null;
  if (path === '/') return 'index.html';
  path = path.replace(/\/+$/, '');
  const candidates = [];
  if (/\.[a-z0-9]+$/i.test(path)) candidates.push(path.slice(1));
  candidates.push(`${path.slice(1)}/index.html`);
  candidates.push(`${path.slice(1)}.html`);
  return candidates.find((candidate) => existsSync(join(DIST, candidate))) ?? null;
}

function addInbound(route) {
  const normalized = route.replace(/\/+$/, '') || '/';
  inbound.set(normalized, (inbound.get(normalized) ?? 0) + 1);
}

const allFiles = walk(DIST);
const htmlFiles = allFiles.filter((file) => file.endsWith('.html'));

if (htmlFiles.length === 0) errors.push('No HTML files in dist/. Run npm run build.');

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
    const raw = match[1];
    if (!raw || raw.startsWith('#') || /^(mailto:|tel:|javascript:|data:|blob:)/i.test(raw)) continue;
    if (/^https?:\/\//i.test(raw)) continue;
    if (!raw.startsWith('/')) continue;

    const resolved = resolveTarget(raw);
    if (!resolved) {
      errors.push(`${routeForFile(relative(DIST, file))}: broken internal target ${raw}`);
      continue;
    }
    const targetRoute = raw.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    if (resolveTarget(raw) && !/\.(css|js|png|svg|webp|avif|ico|txt|xml|json|webmanifest)$/i.test(raw)) {
      addInbound(targetRoute);
    }
  }
}

for (const file of htmlFiles) {
  const route = routeForFile(relative(DIST, file));
  if (route === '/404.html') continue;
  const html = readFileSync(file, 'utf8');
  if (isNoindex(html)) continue;
  const count = inbound.get(route.replace(/\/+$/, '') || '/') ?? 0;
  if (count < 3) errors.push(`${route}: only ${count} internal inbound link(s), expected at least 3`);
}

if (errors.length) {
  console.error(`Link check failed with ${errors.length} error(s):`);
  for (const error of errors.slice(0, 100)) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `Link check passed: ${htmlFiles.length} HTML files, no broken internal links, minimum inbound links satisfied.`,
);
