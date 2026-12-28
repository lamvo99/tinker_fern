import { expect, test } from '@playwright/test';
import { gotoRoute, primePage } from './helpers';

const ROUTE = '/guides/introducing-batchlume-batch-image-studio';
const STORE_URL = 'https://apps.microsoft.com/detail/9n7dw44s6h13?hl=vi-VN&gl=VN';
const COMPARE_HEADING = 'How Does Batchlume Compare With Other Image Tools?';

test.describe('Batchlume launch article', () => {
  test('publishes unique metadata, canonical, OG image and Article JSON-LD', async ({ request, page }) => {
    const response = await request.get(ROUTE);
    expect(response.status()).toBe(200);
    const html = await response.text();

    expect(html).toContain('<title>Introducing Batchlume for Windows | TinkerFern</title>');
    expect(html).toContain(
      'rel="canonical" href="https://www.tinkerfern.work/guides/introducing-batchlume-batch-image-studio"',
    );
    expect(html).toContain('property="og:type" content="article"');
    expect(html).toContain(
      'property="og:image" content="https://www.tinkerfern.work/og/guide-introducing-batchlume-batch-image-studio.png"',
    );
    expect(html).toContain('name="twitter:card" content="summary_large_image"');

    const og = await request.get('/og/guide-introducing-batchlume-batch-image-studio.png');
    expect(og.status()).toBe(200);
    expect(og.headers()['content-type']).toContain('image/png');

    const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    const parsed = scripts.map((match) => JSON.parse(match[1] ?? '{}') as Record<string, unknown>);
    const article = parsed.find((item) => item['@type'] === 'Article') as
      | (Record<string, unknown> & { about?: Record<string, unknown>; keywords?: string })
      | undefined;
    expect(article).toBeTruthy();
    expect(article?.headline).toBe('Introducing Batchlume: A Practical Batch Image Studio for Windows');
    expect(article?.datePublished).toBe('2026-12-25T00:00:00Z');
    expect(article?.keywords).toContain('Batchlume');
    expect(article?.keywords).toContain('batch image studio');
    expect(article?.about).toMatchObject({ '@type': 'SoftwareApplication', name: 'Batchlume' });
    expect(parsed.some((item) => item['@type'] === 'BreadcrumbList')).toBe(true);

    await gotoRoute(page, ROUTE);
    await expect(page.locator('h1')).toHaveText('Introducing Batchlume: A Practical Batch Image Studio for Windows');
    await expect(page.locator('h2', { hasText: COMPARE_HEADING })).toBeVisible();
    await expect(page.locator('h2', { hasText: 'Free vs Pro' })).toBeVisible();
  });

  test('renders seven genuine screenshots with responsive sources, alt text and captions', async ({ page }) => {
    await gotoRoute(page, ROUTE);
    await primePage(page);

    const figures = page.locator('article.prose figure.article-figure');
    await expect(figures).toHaveCount(7);
    await expect(page.locator('article.prose figure.article-figure figcaption')).toHaveCount(7);

    const images = page.locator('article.prose figure.article-figure img');
    await expect(images).toHaveCount(7);
    for (let index = 0; index < 7; index += 1) {
      const image = images.nth(index);
      const alt = await image.getAttribute('alt');
      expect(alt?.length ?? 0, `image ${index + 1} alt`).toBeGreaterThan(40);
      await expect(image).toHaveAttribute('width', '1584');
      await expect(image).toHaveAttribute('height', '900');
    }

    const sources = page.locator('article.prose figure.article-figure source[type="image/avif"]');
    await expect(sources).toHaveCount(7);
    for (let index = 0; index < 7; index += 1) {
      const srcset = (await sources.nth(index).getAttribute('srcset')) ?? '';
      expect(srcset).toContain('-792.avif 792w');
      expect(srcset).toContain('-1584.avif 1584w');
    }

    const imageState = await images.evaluateAll((nodes) =>
      nodes.map((node) => {
        const image = node as HTMLImageElement;
        return {
          src: image.currentSrc,
          complete: image.complete,
          naturalWidth: image.naturalWidth,
          naturalHeight: image.naturalHeight,
        };
      }),
    );
    expect(imageState).toHaveLength(7);
    for (const image of imageState) {
      expect(image.src).toContain('/batchlume/');
      expect(image.complete).toBe(true);
      expect(image.naturalWidth).toBeGreaterThanOrEqual(700);
      expect(image.naturalHeight).toBeGreaterThanOrEqual(390);
    }

    const renderedWidths = await images.evaluateAll((nodes) =>
      nodes.map((node) => {
        const rect = node.getBoundingClientRect();
        const image = node as HTMLImageElement;
        const renderedRatio = rect.width / rect.height;
        const naturalRatio = image.naturalWidth / image.naturalHeight;
        return { renderedWidth: rect.width, ratioDelta: Math.abs(renderedRatio - naturalRatio) };
      }),
    );
    for (const item of renderedWidths) {
      expect(item.renderedWidth).toBeGreaterThan(200);
      expect(item.ratioDelta).toBeLessThan(0.02);
    }
  });

  test('explains the comparison in a responsive table without mobile overflow', async ({ page }) => {
    await gotoRoute(page, ROUTE);
    await expect(page.getByRole('heading', { level: 2, name: COMPARE_HEADING })).toBeVisible();

    const comparison = page.locator('table.responsive-table--matrix');
    await expect(comparison).toBeVisible();
    await expect(comparison.locator('thead th')).toHaveCount(4);
    await expect(comparison.locator('tbody tr')).toHaveCount(5);
    await expect(comparison.getByText('Not verified').first()).toBeVisible();

    for (const width of [320, 390, 768, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await gotoRoute(page, ROUTE);
      const layout = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(layout.scrollWidth, `article overflow at ${width}px`).toBeLessThanOrEqual(layout.clientWidth + 1);

      if (width < 640) {
        const mobileState = await comparison.evaluate((table) => {
          const style = getComputedStyle(table);
          const firstRow = table.querySelector('tbody tr');
          const thead = table.querySelector('thead');
          return {
            display: style.display,
            rowDisplay: firstRow ? getComputedStyle(firstRow).display : '',
            theadPosition: thead ? getComputedStyle(thead).position : '',
          };
        });
        expect(mobileState.display).toBe('block');
        expect(mobileState.rowDisplay).toBe('block');
        expect(mobileState.theadPosition).toBe('absolute');
      }
    }
  });

  test('Store CTA links to the exact listing and opens a new tab', async ({ page, context }) => {
    await context.route('https://apps.microsoft.com/**', (route) =>
      route.fulfill({ status: 200, contentType: 'text/html', body: '<title>Store test</title>' }),
    );
    await gotoRoute(page, ROUTE);

    const ctas = page.locator(`article.prose a[href^="${STORE_URL}"]`);
    await expect(ctas).toHaveCount(2);
    for (let index = 0; index < 2; index += 1) {
      await expect(ctas.nth(index)).toBeVisible();
      await expect(ctas.nth(index)).toHaveAttribute('target', '_blank');
      await expect(ctas.nth(index)).toHaveAttribute('rel', 'noopener noreferrer');
      const href = (await ctas.nth(index).getAttribute('href')) ?? '';
      expect(new URL(href).searchParams.get('utm_campaign')).toMatch(/^batchlume_article_/);
    }

    const [popup] = await Promise.all([page.waitForEvent('popup'), ctas.first().click()]);
    await popup.waitForLoadState('domcontentloaded');
    expect(popup.url().startsWith(`${STORE_URL}&utm_source=tinkerfern&utm_medium=website&utm_campaign=`)).toBe(true);
    await popup.close();
  });

  test('article stays within the requested length and includes internal links', async ({ page }) => {
    await gotoRoute(page, ROUTE);
    const wordCount = await page.locator('article.prose').evaluate((article) => {
      const clone = article.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('figure, table, .batchlume-cta, h3, script, style').forEach((node) => node.remove());
      return (clone.textContent ?? '').trim().split(/\s+/).filter(Boolean).length;
    });
    expect(wordCount).toBeGreaterThanOrEqual(1200);
    expect(wordCount).toBeLessThanOrEqual(1800);

    for (const href of [
      '/privacy/batchlume',
      '/privacy',
      '/guides/image-formats-explained',
      '/guides/image-compression-basics',
      '/guides/compress-image-to-100kb',
      '/guides/remove-exif-metadata',
      '/tools/image-compressor',
      '/apps/batchlume',
    ]) {
      await expect(page.locator(`article.prose a[href="${href}"]`).first()).toBeVisible();
    }
  });
});
