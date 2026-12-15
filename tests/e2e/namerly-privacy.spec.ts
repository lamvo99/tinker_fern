import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

const requiredSections: Array<[string, RegExp]> = [
  ['introduction', /Introduction/i],
  ['information-collected', /Information Collected/i],
  ['files-and-folders', /File and Folder Access/i],
  ['local-processing', /Local Data Processing/i],
  ['data-storage-and-security', /Data Storage and Security/i],
  ['microsoft-store-and-purchases', /Microsoft Store and In-App Purchases/i],
  ['third-party-services', /Third-Party Services/i],
  ['childrens-privacy', /Children.s Privacy/i],
  ['changes', /Changes to This Privacy Policy/i],
  ['contact', /Contact Information/i],
];

test.describe('Namerly privacy policy', () => {
  test('renders the required sections, dates and SEO metadata', async ({ page }) => {
    await gotoRoute(page, '/namerly-privacy-policy');

    await expect(page).toHaveTitle('Namerly Privacy Policy | TinkerFern');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /Privacy policy explaining how Namerly handles files, folders, personal information/,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://www.tinkerfern.work/namerly-privacy-policy',
    );
    await expect(page.locator('h1')).toHaveText('Namerly Privacy Policy');

    for (const [id, label] of requiredSections) {
      const heading = page.locator(`h2#${id}`);
      await expect(heading, id).toBeVisible();
      await expect(heading, id).toHaveText(label);
    }

    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain('Effective date: December 15, 2026');
    expect(bodyText).toContain('Last updated: December 15, 2026');
    expect(bodyText).toContain('Microsoft Store package uses the publisher name XingZhuang');
    expect(bodyText).toContain('Microsoft Store');
    expect(bodyText).toContain('payment card details');
    expect(bodyText).toContain('does not rename folders');
    expect(bodyText).toContain('last 10 resolved batches');
    expect(bodyText).toContain('not used to grant Pro access');
    expect(bodyText).not.toContain('optional history retention');
    expect(bodyText).not.toContain('Restore/Refresh');
    expect(bodyText).not.toMatch(/TODO|PLACEHOLDER|your-monitored-inbox|example\.com|PUBLIC_CONTACT_EMAIL/i);
    expect(bodyText).not.toContain('not configured');

    await expect(page.locator('main a[href="/contact"]').first()).toBeVisible();
    const microsoftLinks = page.locator('main a[href="https://privacy.microsoft.com/privacystatement"]');
    expect(await microsoftLinks.count()).toBeGreaterThanOrEqual(2);
  });

  test('is linked from the privacy page, apps page and footer', async ({ page }) => {
    await gotoRoute(page, '/privacy');
    await expect(page.locator('a[href="/namerly-privacy-policy"]').first()).toBeVisible();

    await gotoRoute(page, '/apps');
    await expect(page.locator('a[href="/namerly-privacy-policy"]').first()).toBeVisible();

    await gotoRoute(page, '/');
    await expect(page.locator('footer a[href="/namerly-privacy-policy"]')).toBeVisible();
  });

  test('does not overflow on mobile, tablet or desktop', async ({ page }) => {
    for (const viewport of [
      { width: 320, height: 640 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1366, height: 768 },
      { width: 1920, height: 1080 },
    ]) {
      await page.setViewportSize(viewport);
      await gotoRoute(page, '/namerly-privacy-policy');
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('main .table-wrap')).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `overflow at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  });
});
