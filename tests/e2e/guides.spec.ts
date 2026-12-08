import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Guides hub and feed', () => {
  test('lists guides, filters by category and links to an article', async ({ page }) => {
    await gotoRoute(page, '/guides');
    await expect(page.locator('h1')).toHaveText('Practical guides');
    await expect(page.locator('[data-guide-item]')).toHaveCount(17);
    await page.getByRole('button', { name: 'Data' }).click();
    await expect(page.locator('[data-guide-count]')).toContainText('guides');
    const visible = await page.locator('[data-guide-item]:visible').count();
    expect(visible).toBeGreaterThan(0);

    await page.locator('[data-guide-item]:visible a').first().click();
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('article.prose')).toBeVisible();
  });

  test('guide pages include related tools, pagination and a local-tool CTA', async ({ page }) => {
    await gotoRoute(page, '/guides/unix-timestamps-explained');
    await expect(page.locator('h1')).toContainText('Unix timestamps');
    await expect(page.locator('nav[aria-label="Guide pagination"]')).toBeVisible();
    await expect(page.locator('a[href="/tools/unix-timestamp-converter"]').first()).toBeVisible();
    await expect(page.locator('#guide-tools')).toBeVisible();
    await expect(page.locator('a[href="/rss.xml"]').last()).toBeVisible();
  });

  test('publishes a valid RSS feed with absolute guide links', async ({ request }) => {
    const response = await request.get('/rss.xml');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(/application\/rss\+xml|text\/xml/);
    const body = await response.text();
    expect(body).toContain('<rss version="2.0"');
    expect(body.match(/<item>/g)?.length).toBe(17);
    expect(body).toContain('https://www.tinkerfern.work/guides/unix-timestamps-explained');
    expect(body).toContain('<atom:link');
  });
});
