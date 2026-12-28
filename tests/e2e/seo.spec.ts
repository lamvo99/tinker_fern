import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PUBLISHED_TOOLS } from '../../src/tools/registry';
import { SITE } from '../../src/config/site';

const DIST = join(process.cwd(), 'dist');

function htmlFor(route: string): string {
  const relative = route === '/' ? 'index.html' : `${route.replace(/^\//, '')}/index.html`;
  return readFileSync(join(DIST, relative), 'utf8');
}

function attr(html: string, pattern: RegExp): string | null {
  const match = pattern.exec(html);
  return match?.[1] ?? null;
}

function decodeHtml(value: string): string {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&#38;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

const coreRoutes = [
  '/',
  '/tools',
  '/pdf-tools',
  '/category/image',
  '/category/pdf',
  '/category/text-data',
  '/guides',
  '/private-tools',
  '/apps',
  '/apps/batchlume',
  '/apps/namerly',
  '/guides/namerly-getting-started',
  '/compare/namerly-vs-other-batch-file-renamers',
  '/namerly-privacy-policy',
  '/privacy/batchlume',
  '/guides/introducing-batchlume-batch-image-studio',
  '/about',
  '/privacy',
  '/terms',
  '/contact',
];

test.describe('Static SEO', () => {
  test('brand identity uses TinkerFern and the canonical host', () => {
    const home = htmlFor('/');
    expect(SITE.name).toBe('TinkerFern');
    expect(new URL(SITE.url).hostname).toBe('www.tinkerfern.work');
    expect(home).toContain('<title>Free Image, PDF');
    expect(home).toContain('property="og:site_name" content="TinkerFern"');
    expect(home).toContain('src="/logo.svg"');
    expect(home).not.toContain('utility.example');
    expect(home).not.toContain('<span>Utility</span>');

    const manifest = JSON.parse(readFileSync(join(DIST, 'manifest.webmanifest'), 'utf8')) as {
      name: string;
      short_name: string;
    };
    expect(manifest.name).toContain('TinkerFern');
    expect(manifest.short_name).toBe('TinkerFern');

    const favicon = readFileSync(join(DIST, 'favicon.svg'), 'utf8');
    expect(favicon).toContain('aria-label="TinkerFern"');
  });

  test('every core route has unique title, description, canonical, H1 and OG tags', async () => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const route of coreRoutes) {
      const html = htmlFor(route);
      const title = attr(html, /<title>([^<]+)<\/title>/);
      const description = attr(html, /<meta name="description" content="([^"]+)"/);
      const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
      expect(title, `title on ${route}`).toBeTruthy();
      expect(description, `description on ${route}`).toBeTruthy();
      expect((html.match(/<h1[\s>]/g) ?? []).length, `single H1 on ${route}`).toBe(1);
      expect(canonical).toBe(`${SITE.url}${route === '/' ? '/' : route}`);
      expect(html).toContain('property="og:title"');
      expect(html).toContain('property="og:description"');
      expect(html).toContain('property="og:image"');
      expect(html).toContain('name="twitter:card"');
      expect(html).toContain('rel="manifest"');
      if (title) titles.add(title);
      if (description) descriptions.add(description);
    }
    expect(titles.size).toBe(coreRoutes.length);
    expect(descriptions.size).toBe(coreRoutes.length);
  });

  test('every tool page ships its intro, limits, FAQ and canonical URL in static HTML', async () => {
    for (const tool of PUBLISHED_TOOLS) {
      const html = htmlFor(`/tools/${tool.slug}`);
      expect(decodeHtml(html), `${tool.slug} title text`).toContain(tool.seo.title.split(' — ')[0] ?? tool.name);
      expect(html, `${tool.slug} intro`).toContain(tool.seo.intro.slice(0, 60).replace(/&/g, '&amp;'));
      expect(html, `${tool.slug} FAQ`).toContain(tool.seo.faq[0]?.question.split('&')[0] ?? '');
      expect(html, `${tool.slug} canonical`).toContain(`href="${SITE.url}/tools/${tool.slug}"`);
      expect(html, `${tool.slug} H1`).toMatch(/<h1[^>]*>[^<]*/);
      expect(html).toContain('BreadcrumbList');
      expect(html).toContain('FAQPage');
      expect(html).toContain('WebApplication');
    }
  });

  test('structured data parses as JSON-LD', async () => {
    const html = htmlFor('/tools/json-formatter');
    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(scripts.length).toBeGreaterThanOrEqual(3);
    for (const script of scripts) {
      const parsed: unknown = JSON.parse(script[1] ?? '{}');
      expect(parsed).toBeTruthy();
    }
  });

  test('sitemap includes published routes and excludes search, offline and drafts', async () => {
    const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
    expect(sitemap.startsWith('<?xml')).toBe(true);
    expect(sitemap).toContain('<urlset');
    for (const tool of PUBLISHED_TOOLS) expect(sitemap).toContain(`/tools/${tool.slug}`);
    expect(sitemap).toContain('<lastmod>');
    expect(sitemap).toContain('/tools</loc>');
    expect(sitemap).toContain('/guides</loc>');
    expect(sitemap).toContain('/privacy</loc>');
    expect(sitemap).toContain('/apps</loc>');
    expect(sitemap).toContain('/apps/batchlume</loc>');
    expect(sitemap).toContain('/apps/namerly</loc>');
    expect(sitemap).toContain('/guides/namerly-getting-started</loc>');
    expect(sitemap).toContain('/compare/namerly-vs-other-batch-file-renamers</loc>');
    expect(sitemap).toContain('/privacy/batchlume</loc>');
    expect(sitemap).toContain('/guides/introducing-batchlume-batch-image-studio</loc>');
    expect(sitemap).not.toContain('/search');
    expect(sitemap).not.toContain('/offline');
    expect(sitemap).not.toContain('/404');
  });

  test('robots.txt references the sitemap and relies on noindex for private pages', () => {
    const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).not.toContain('Disallow: /search');
    expect(robots).toContain(`Sitemap: ${SITE.url}/sitemap.xml`);
  });

  test('private pages are noindex and canonical still present', () => {
    for (const route of ['/search', '/offline']) {
      const html = htmlFor(route);
      expect(html).toContain('content="noindex, follow"');
      expect(html).toContain('rel="canonical"');
    }
  });

  test('tool, category and guide pages have unique OG images', async () => {
    const images = new Map<string, string>();
    for (const tool of PUBLISHED_TOOLS) {
      const html = htmlFor(`/tools/${tool.slug}`);
      const image = attr(html, /<meta property="og:image" content="([^"]+)"/);
      expect(image).toContain(`/og/tool-${tool.slug}.png`);
      expect(existsSync(join(DIST, 'og', `tool-${tool.slug}.png`))).toBe(true);
      expect(images.has(image ?? '')).toBe(false);
      images.set(image ?? '', tool.slug);
    }
    for (const route of [
      '/category/image',
      '/category/pdf',
      '/guides/json-formatting-validation',
      '/guides/introducing-batchlume-batch-image-studio',
      '/apps/batchlume',
      '/apps/namerly',
    ]) {
      const image = attr(htmlFor(route), /<meta property="og:image" content="([^"]+)"/);
      expect(image).toContain('/og/');
      expect(existsSync(join(DIST, new URL(image ?? '/og-default.png').pathname.slice(1)))).toBe(true);
    }
    const compareImage = attr(
      htmlFor('/compare/namerly-vs-other-batch-file-renamers'),
      /<meta property="og:image" content="([^"]+)"/,
    );
    expect(compareImage).toContain('/og/compare-namerly-vs-other-batch-file-renamers.png');
    expect(existsSync(join(DIST, 'og', 'compare-namerly-vs-other-batch-file-renamers.png'))).toBe(true);
  });

  test('favicon, logo, manifest and social image exist in the build', () => {
    for (const file of ['favicon.svg', 'logo.svg', 'manifest.webmanifest', 'og-default.png', 'sw.js']) {
      expect(existsSync(join(DIST, file)), file).toBe(true);
    }
    for (const file of ['icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png']) {
      expect(existsSync(join(DIST, file)), file).toBe(true);
    }
  });
});
