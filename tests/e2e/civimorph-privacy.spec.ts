import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';
import { EN_SECTIONS } from '../../src/data/civimorph-privacy-en';
import { VI_SECTIONS } from '../../src/data/civimorph-privacy-vi';

const EMAIL = 'qingxun5201314@gmail.com';
const SECTION_COUNT = EN_SECTIONS.length;

const locales = [
  {
    locale: 'en' as const,
    path: '/privacy/civimorph',
    otherPath: '/vi/privacy/civimorph',
    htmlLang: 'en',
    title: 'Civimorph Privacy Policy | TinkerFern',
    h1: 'Civimorph Privacy Policy',
    sections: EN_SECTIONS,
    tocTitle: 'On this page',
    langCurrent: 'English',
    langOther: 'Tiếng Việt',
    metaLine:
      /Effective date: December 30, 2026 · Version 1\.0 · Applies to Civimorph: Merge & Evolve 2\.0\.0 for Android/,
    sectionText: [
      'uses Google Play Games Services for saved games and achievements',
      'Erase all progress',
      '30 days',
      'not directed to children under 13',
      'Google UMP',
    ],
  },
  {
    locale: 'vi' as const,
    path: '/vi/privacy/civimorph',
    otherPath: '/privacy/civimorph',
    htmlLang: 'vi',
    title: 'Chính sách quyền riêng tư Civimorph | TinkerFern',
    h1: 'Chính sách quyền riêng tư Civimorph',
    sections: VI_SECTIONS,
    tocTitle: 'Trên trang này',
    langCurrent: 'Tiếng Việt',
    langOther: 'English',
    metaLine:
      /Ngày hiệu lực: 30 tháng 12 năm 2026 · Phiên bản 1\.0 · Áp dụng cho Civimorph: Merge & Evolve 2\.0\.0 cho Android/,
    sectionText: [
      'dùng Google Play Games Services cho bản lưu trò chơi và thành tựu',
      'Xóa toàn bộ tiến trình',
      '30 ngày',
      'không hướng đến trẻ em dưới 13 tuổi',
      'Google UMP',
    ],
  },
];

const normalized = (value: string | null | undefined) => (value ?? '').replace(/\s+/g, ' ').trim();

for (const locale of locales) {
  test.describe(`Civimorph privacy policy (${locale.locale})`, () => {
    test('publishes final route, SEO, hreflang and every policy section', async ({ page }) => {
      await gotoRoute(page, locale.path);

      await expect(page).toHaveTitle(locale.title);
      const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
      expect(description.length).toBeGreaterThanOrEqual(110);
      expect(description.length).toBeLessThanOrEqual(160);
      expect(description).not.toMatch(/draft|nháp/i);

      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://www.tinkerfern.work${locale.path}`,
      );
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /index/);
      await expect(page.locator('html')).toHaveAttribute('lang', locale.htmlLang);
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        `https://www.tinkerfern.work${locale.path}`,
      );
      const alternates = page.locator('link[rel="alternate"][hreflang]');
      await expect(alternates).toHaveCount(3);
      for (const [hreflang, href] of [
        ['en', 'https://www.tinkerfern.work/privacy/civimorph'],
        ['vi', 'https://www.tinkerfern.work/vi/privacy/civimorph'],
        ['x-default', 'https://www.tinkerfern.work/privacy/civimorph'],
      ] as const) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`)).toHaveAttribute('href', href);
      }

      await expect(page.locator('h1')).toHaveText(locale.h1);
      await expect(page.locator('main')).toContainText(locale.metaLine);
      await expect(page.locator('.draft-banner')).toHaveCount(0);

      const text = await page.locator('main').innerText();
      expect(text).not.toMatch(/DRAFT|NOT READY|NHÁP|Owner confirmation|Chủ dự án cần xác nhận/);
      expect(text).not.toMatch(/TODO|PLACEHOLDER|OWNER TO SUPPLY|example\.com|your-monitored-inbox/);
      expect(text).not.toContain('${flag');
      expect(text).toContain(EMAIL);
      await expect(page.locator(`main a[href="mailto:${EMAIL}"]`).first()).toBeVisible();
      await expect(page.locator('main a[href="/privacy"]').first()).toBeVisible();
      await expect(page.locator('main a[href="/contact"]').first()).toBeVisible();
      await expect(page.locator('main a[href="https://policies.google.com/privacy"]').first()).toBeVisible();
      for (const expected of locale.sectionText) {
        expect(text, expected).toContain(expected);
      }

      const headings = await page
        .locator('main .policy-prose h2[id]')
        .evaluateAll((nodes) => nodes.map((node) => ({ id: node.id, text: node.textContent ?? '' })));
      expect(headings).toHaveLength(SECTION_COUNT);
      expect(headings.map((heading) => `${heading.id}:${normalized(heading.text)}`)).toEqual(
        locale.sections.map((section, index) => `${section.id}:${index + 1}. ${section.title}`),
      );
    });

    test('table of contents resolves every anchor and no intrusive popup opens', async ({ page }) => {
      await gotoRoute(page, locale.path);
      const aside = page.locator('aside.policy-aside');
      await expect(aside).toHaveAttribute('aria-label', locale.tocTitle);
      const links = aside.locator('.toc a');
      await expect(links).toHaveCount(SECTION_COUNT);
      const hrefs = await links.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));
      expect(hrefs).toEqual(locale.sections.map((section) => `#${section.id}`));
      for (const target of ['#introduction', '#retention', '#document-status']) {
        await aside.locator(`a[href="${target}"]`).click();
        await expect(page).toHaveURL(new RegExp(`${target}$`));
        await expect(page.locator(`h2${target}`)).toBeVisible();
      }
      expect(await page.locator('dialog[open]').count()).toBe(0);
    });

    test('language switcher links to the equivalent policy and marks the current language', async ({ page }) => {
      await gotoRoute(page, locale.path);
      const switcher = page.locator('nav.policy-lang-switch');
      await expect(switcher.locator('a[aria-current="page"]')).toHaveText(locale.langCurrent);
      const other = switcher.locator('a:not([aria-current="page"])');
      await expect(other).toHaveText(locale.langOther);
      await other.click();
      await expect(page).toHaveURL(new RegExp(`${locale.otherPath}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', locale.locale === 'en' ? 'vi' : 'en');
      await expect(page.locator('h1')).toHaveText(locale.locale === 'en' ? locales[1]!.h1 : locales[0]!.h1);
    });

    test('structured data is published WebPage and BreadcrumbList without invented ratings', async ({ page }) => {
      await gotoRoute(page, locale.path);
      const items = await page
        .locator('script[type="application/ld+json"]')
        .evaluateAll((nodes) => nodes.map((node) => JSON.parse(node.textContent ?? '{}') as Record<string, unknown>));
      const types = items.map((item) => item['@type']);
      expect(types).toContain('WebPage');
      expect(types).toContain('BreadcrumbList');
      const webPage = items.find((item) => item['@type'] === 'WebPage');
      expect(webPage?.['url']).toBe(`https://www.tinkerfern.work${locale.path}`);
      expect(webPage?.['inLanguage']).toBe(locale.htmlLang);
      expect(webPage?.['creativeWorkStatus']).toBeUndefined();
      const html = await page.content();
      expect(html).not.toContain('aggregateRating');
      expect(html).not.toContain('reviewCount');
      expect(html).not.toContain('"@type":"Organization"');
    });

    test('print media hides navigation and keeps the policy visible', async ({ page }) => {
      await gotoRoute(page, locale.path);
      await page.emulateMedia({ media: 'print' });
      for (const selector of ['.site-header', '.site-footer', '.breadcrumbs', '.policy-toolbar', '.policy-aside']) {
        await expect(page.locator(selector).first()).toBeHidden();
      }
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('main .policy-prose')).toBeVisible();
      const layoutDisplay = await page.locator('.article-layout').evaluate((node) => getComputedStyle(node).display);
      expect(layoutDisplay).toBe('block');
      await page.emulateMedia({ media: 'screen' });
    });

    test('is responsive without horizontal overflow from 320px to 1920px', async ({ page }) => {
      for (const viewport of [
        { width: 320, height: 640 },
        { width: 390, height: 844 },
        { width: 768, height: 1024 },
        { width: 1366, height: 900 },
        { width: 1920, height: 1080 },
      ]) {
        await page.setViewportSize(viewport);
        await gotoRoute(page, locale.path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `overflow at ${viewport.width}px`).toBeLessThanOrEqual(1);
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('main .table-wrap').first()).toBeVisible();
        const toc = page.locator('aside.policy-aside');
        await expect(toc).toBeVisible();
        await expect(toc.locator('.toc a')).toHaveCount(SECTION_COUNT);
      }
    });
  });
}

test.describe('Civimorph privacy policy discovery', () => {
  test('is linked from the footer, website privacy page, VI footer and sitemap', async ({ page }) => {
    await gotoRoute(page, '/');
    await expect(page.locator('footer a[href="/privacy/civimorph"]')).toBeVisible();

    await gotoRoute(page, '/privacy');
    await expect(page.locator('main a[href="/privacy/civimorph"]').first()).toBeVisible();
    await expect(page.locator('main a[href="/vi/privacy/civimorph"]').first()).toBeVisible();

    await gotoRoute(page, '/vi');
    await expect(page.locator('footer a[href="/vi/privacy/civimorph"]')).toBeVisible();

    const response = await page.request.get('/sitemap.xml');
    expect(response.status()).toBe(200);
    const xml = await response.text();
    expect(xml).toContain('<loc>https://www.tinkerfern.work/privacy/civimorph</loc>');
    expect(xml).toContain('<loc>https://www.tinkerfern.work/vi/privacy/civimorph</loc>');
    expect(xml).toContain('hreflang="vi" href="https://www.tinkerfern.work/vi/privacy/civimorph"');
    expect(xml).toContain('hreflang="x-default" href="https://www.tinkerfern.work/privacy/civimorph"');
  });
});
