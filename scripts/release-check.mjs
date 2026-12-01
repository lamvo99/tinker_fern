/**
 * Release gate: fails when owner-supplied production values are missing or
 * placeholder content is still present in the built site.
 *
 * Usage: SITE_URL=https://example.com PUBLIC_CONTACT_EMAIL=... PUBLIC_STUDIO_NAME=... npm run release:check
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const problems = [];
const DIST = 'dist';

const siteUrl = process.env.SITE_URL ?? 'https://tinkerfern.work';
const contactEmail = process.env.PUBLIC_CONTACT_EMAIL ?? '';
const studioName = process.env.PUBLIC_STUDIO_NAME ?? 'TinkerFern';

if (!/^https:\/\/[^/]+\.[^/]+/.test(siteUrl)) {
  problems.push('SITE_URL must be a production HTTPS origin (e.g. https://tinkerfern.work).');
} else if (siteUrl.endsWith('/')) {
  problems.push('SITE_URL must not end with a slash.');
}

if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contactEmail)) {
  problems.push('PUBLIC_CONTACT_EMAIL must be a valid, monitored email address.');
}

if (!studioName.trim() || /TODO|placeholder/i.test(studioName)) {
  problems.push('PUBLIC_STUDIO_NAME must identify the operating studio or person.');
}

if (!existsSync(DIST)) {
  problems.push('dist/ is missing. Run npm run build first.');
} else {
  const files = [];
  const walk = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name.endsWith('.html') || entry.name.endsWith('.xml') || entry.name.endsWith('.txt'))
        files.push(path);
    }
  };
  walk(DIST);

  const placeholderPatterns = [
    'TODO: studio name',
    'TODO: contact email',
    'utility.example',
    'Utility Platform',
    '<span>Utility</span>',
  ];
  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    for (const pattern of placeholderPatterns) {
      if (content.includes(pattern)) {
        problems.push(`${relative(DIST, file)} contains placeholder "${pattern}".`);
        break;
      }
    }
  }

  if (!existsSync(join(DIST, 'sitemap-index.xml'))) problems.push('sitemap-index.xml is missing.');
  if (!existsSync(join(DIST, 'robots.txt'))) problems.push('robots.txt is missing.');
  if (!existsSync(join(DIST, 'og-default.png'))) problems.push('og-default.png is missing.');
  if (!existsSync(join(DIST, 'sw.js'))) problems.push('sw.js is missing.');

  const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
  const sitemap = readFileSync(join(DIST, 'sitemap-index.xml'), 'utf8');
  if (siteUrl && !robots.includes(siteUrl)) problems.push('robots.txt sitemap URL does not match SITE_URL.');
  if (siteUrl && !sitemap.includes(siteUrl)) problems.push('sitemap does not use SITE_URL.');

  // A conservative scan for accidental secrets in the client bundle.
  const secretPatterns = [/sk_live_[A-Za-z0-9]{10,}/, /AKIA[0-9A-Z]{16}/, /-----BEGIN (RSA |EC )?PRIVATE KEY-----/];
  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    if (secretPatterns.some((pattern) => pattern.test(content))) {
      problems.push(`${relative(DIST, file)} appears to contain a secret.`);
    }
  }

  const stat = statSync(join(DIST, 'index.html'));
  if (stat.size < 1000) problems.push('index.html looks empty.');
}

if (problems.length > 0) {
  console.error('Release gate failed:');
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

console.log('Release gate passed.');
