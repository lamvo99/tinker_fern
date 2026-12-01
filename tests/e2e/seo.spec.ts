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

const coreRoutes = ['/', '/tools', '/category/image', '/guides', '/apps', '/about', '/privacy', '/terms', '/contact'];

test.describe('Static SEO', () => {
  test('brand identity uses TinkerFern and the canonical host', () => {
    const home = htmlFor('/');
    expect(SITE.name).toBe('TinkerFern');
    expect(new URL(SITE.url).hostname).toBe('tinkerfern.work');
    expect(home).toContain('<title>TinkerFern');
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
      expect(html, tool.slug).toContain(tool.seo.title.split(' — ')[0] ?? tool.name);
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
    const index = readFileSync(join(DIST, 'sitemap-index.xml'), 'utf8');
    expect(index).toContain('.xml');
    const sitemapFile = [...index.matchAll(/<loc>[^<]*\/(sitemap-\d+\.xml)<\/loc>/g)][0]?.[1] ?? 'sitemap-0.xml';
    const sitemap = readFileSync(join(DIST, sitemapFile), 'utf8');
    for (const tool of PUBLISHED_TOOLS) expect(sitemap).toContain(`/tools/${tool.slug}`);
    expect(sitemap).toContain('/tools');
    expect(sitemap).toContain('/guides');
    expect(sitemap).toContain('/privacy');
    expect(sitemap).not.toContain('/search');
    expect(sitemap).not.toContain('/offline');
    expect(sitemap).not.toContain('/404');
  });

  test('robots.txt references the sitemap and disallows search/offline', () => {
    const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Disallow: /search');
    expect(robots).toContain('Disallow: /offline');
    expect(robots).toContain(`Sitemap: ${SITE.url}/sitemap-index.xml`);
  });

  test('private pages are noindex and canonical still present', () => {
    for (const route of ['/search', '/offline']) {
      const html = htmlFor(route);
      expect(html).toContain('content="noindex, follow"');
      expect(html).toContain('rel="canonical"');
    }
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
