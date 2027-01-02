import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';
import {
  AHATROVE_HREFLANG,
  AHATROVE_LOCALE_LABELS,
  AHATROVE_LOCALE_ORDER,
  AHATROVE_POLICY_PATHS,
  AHATROVE_SECTION_COUNT,
  getAhatroveSections,
  getAhatroveUi,
  type AhatroveLocale,
} from '../../src/data/ahatrove-privacy';

const normalized = (value: string | null | undefined) => (value ?? '').replace(/\s+/g, ' ').trim();

for (const locale of AHATROVE_LOCALE_ORDER) {
  const path = AHATROVE_POLICY_PATHS[locale];
  const ui = getAhatroveUi(locale);
  const sections = getAhatroveSections(locale);
  const htmlLang = AHATROVE_HREFLANG[locale];

  test.describe(`AhaTrove privacy policy (${locale})`, () => {
    test('publishes localized route, SEO, hreflang and every policy section', async ({ page }) => {
      await gotoRoute(page, path);

      await expect(page.locator('html')).toHaveAttribute('lang', htmlLang);
      await expect(page.locator('h1')).toHaveText(ui.h1);
      await expect(page).toHaveTitle(`${ui.title} | TinkerFern`);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', ui.description);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.tinkerfern.work${path}`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index/);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        `https://www.tinkerfern.work${path}`,
      );
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(11);
      for (const code of AHATROVE_LOCALE_ORDER) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${AHATROVE_HREFLANG[code]}"]`)).toHaveAttribute(
          'href',
          `https://www.tinkerfern.work${AHATROVE_POLICY_PATHS[code]}`,
        );
      }
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
        'href',
        'https://www.tinkerfern.work/privacy/ahatrove',
      );

      const main = page.locator('main');
      await expect(main).toContainText('AhaTrove 2.3.0');
      await expect(main.locator('a[href="mailto:qingxun5201314@gmail.com"]').first()).toBeVisible();
      await expect(main.locator('a[href="/privacy"]').first()).toBeVisible();
      await expect(main.locator('a[href="/contact"]').first()).toBeVisible();
      await expect(main.locator('a[href="https://policies.google.com/privacy"]').first()).toBeVisible();

      const headings = await page
        .locator('main .policy-prose h2[id]')
        .evaluateAll((nodes) => nodes.map((node) => ({ id: node.id, text: node.textContent ?? '' })));
      expect(headings).toHaveLength(AHATROVE_SECTION_COUNT);
      expect(headings.map((h) => h.id)).toEqual(sections.map((section) => section.id));
      for (const [index, heading] of headings.entries()) {
        expect(normalized(heading.text)).toBe(`${index + 1}. ${sections[index]!.heading.replace(/^\d+\.\s*/, '')}`);
      }

      const tocLinks = page.locator('aside.policy-aside .toc a[href^="#"]');
      await expect(tocLinks).toHaveCount(AHATROVE_SECTION_COUNT);
      expect(await tocLinks.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')))).toEqual(
        sections.map((section) => `#${section.id}`),
      );
    });

    test('language switcher offers every localized policy and marks the current one', async ({ page }) => {
      await gotoRoute(page, path);
      const switcher = page.locator('nav.policy-lang-switch');
      await expect(switcher.locator('a')).toHaveCount(AHATROVE_LOCALE_ORDER.length);
      await expect(switcher.locator('a[aria-current="page"]')).toHaveText(AHATROVE_LOCALE_LABELS[locale]);
      for (const other of AHATROVE_LOCALE_ORDER) {
        const link = switcher.locator(`a[href="${AHATROVE_POLICY_PATHS[other]}"]`);
        await expect(link).toHaveText(AHATROVE_LOCALE_LABELS[other]);
        if (other !== locale) await expect(link).not.toHaveAttribute('aria-current', 'page');
      }
      const target: AhatroveLocale = locale === 'en' ? 'vi' : 'en';
      await switcher.locator(`a[href="${AHATROVE_POLICY_PATHS[target]}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${AHATROVE_POLICY_PATHS[target]}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', AHATROVE_HREFLANG[target]);
      await expect(page.locator('h1')).toHaveText(getAhatroveUi(target).h1);
    });
  });
}

test.describe('AhaTrove privacy policy discovery and responsiveness', () => {
  test('is linked from the English footer, website privacy page and sitemap', async ({ page }) => {
    await gotoRoute(page, '/');
    await expect(page.locator('footer a[href="/privacy/ahatrove"]')).toBeVisible();

    await gotoRoute(page, '/privacy');
    await expect(page.locator('main a[href="/privacy/ahatrove"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/vi/privacy/ahatrove"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/ko/privacy/ahatrove"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/fr/privacy/ahatrove"]').first()).toBeVisible();

    const response = await page.request.get('/sitemap.xml');
    expect(response.status()).toBe(200);
    const xml = await response.text();
    for (const locale of AHATROVE_LOCALE_ORDER) {
      expect(xml).toContain(`<loc>https://www.tinkerfern.work${AHATROVE_POLICY_PATHS[locale]}</loc>`);
    }
    expect(xml).toContain('hreflang="vi" href="https://www.tinkerfern.work/vi/privacy/ahatrove"');
    expect(xml).toContain('hreflang="x-default" href="https://www.tinkerfern.work/privacy/ahatrove"');
  });

  test('is responsive without horizontal overflow on mobile, tablet and desktop', async ({ page }) => {
    for (const locale of ['en', 'vi', 'ko', 'de', 'fr'] as const) {
      for (const viewport of [
        { width: 320, height: 640 },
        { width: 390, height: 844 },
        { width: 1366, height: 900 },
      ]) {
        await page.setViewportSize(viewport);
        await gotoRoute(page, AHATROVE_POLICY_PATHS[locale]);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${locale} overflow at ${viewport.width}px`).toBeLessThanOrEqual(1);
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('main .table-wrap').first()).toBeVisible();
      }
    }
  });

  test('structured data is a localized WebPage and BreadcrumbList without ratings', async ({ page }) => {
    await gotoRoute(page, '/ko/privacy/ahatrove');
    const items = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '{}') as Record<string, unknown>));
    const webPage = items.find((item) => item['@type'] === 'WebPage');
    expect(webPage?.['url']).toBe('https://www.tinkerfern.work/ko/privacy/ahatrove');
    expect(webPage?.['inLanguage']).toBe('ko');
    const about = webPage?.['about'] as Record<string, unknown>;
    expect(about['name']).toBe('AhaTrove');
    expect(about['softwareVersion']).toBe('2.3.0');
    expect(items.some((item) => item['@type'] === 'BreadcrumbList')).toBe(true);
    const html = await page.content();
    expect(html).not.toContain('aggregateRating');
    expect(html).not.toContain('reviewCount');
  });
});
