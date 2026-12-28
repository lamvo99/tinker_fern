import { expect, test } from '@playwright/test';
import { gotoRoute } from './helpers';

test.describe('Search', () => {
  test('shows results for a query and updates the URL', async ({ page }) => {
    await gotoRoute(page, '/search');
    await page.fill('[data-search-input]', 'json');
    await expect(page.locator('[data-search-results] a').first()).toContainText('JSON');
    await expect(page).toHaveURL(/q=json/);
    await expect(page.locator('[data-search-suggestions]')).toBeHidden();
  });

  test('supports a direct query parameter', async ({ page }) => {
    await gotoRoute(page, '/search?q=compress');
    await expect(page.locator('[data-search-count]')).toContainText('result');
    await expect(page.locator('[data-search-results]')).toContainText('Image Compressor');
  });

  test('recovers from no results', async ({ page }) => {
    await gotoRoute(page, '/search');
    await page.fill('[data-search-input]', 'zzzzzzzz');
    await expect(page.locator('[data-search-empty]')).toBeVisible();
    await page.click('[data-search-clear]');
    await expect(page.locator('[data-search-empty]')).toBeHidden();
    await expect(page.locator('[data-search-input]')).toHaveValue('');
  });

  test('renders a hostile query as text, never HTML', async ({ page }) => {
    const payload = '<img src=x onerror="window.__xss=1">';
    await gotoRoute(page, `/search?q=${encodeURIComponent(payload)}`);
    await expect(page.locator('[data-search-input]')).toHaveValue(payload);
    await expect(page.locator('[data-search-results] img')).toHaveCount(0);
    const injected = await page.evaluate(() => (window as unknown as { __xss?: number }).__xss);
    expect(injected).toBeUndefined();
    await expect(page.locator('body')).toContainText(payload);
  });

  test('filters the tools index without a reload', async ({ page }) => {
    await gotoRoute(page, '/tools');
    const before = await page.locator('[data-tool-item]:visible').count();
    await page.fill('#tool-filter', 'image');
    const after = await page.locator('[data-tool-item]:visible').count();
    expect(after).toBeLessThan(before);
    await page.fill('#tool-filter', '');
    await page.getByRole('button', { name: 'Calculators', exact: true }).click();
    await expect(page.locator('[data-tool-item]:visible')).toHaveCount(3);
    await page.fill('#tool-filter', 'zzzzz');
    await expect(page.locator('[data-empty]')).toBeVisible();
    await page.click('[data-clear-filters]');
    await expect(page.locator('[data-empty]')).toBeHidden();
  });

  test('homepage search shows autocomplete suggestions with keyboard selection', async ({ page }) => {
    await gotoRoute(page, '/');
    const input = page.locator('#hero-search-input');
    await input.fill('sear');
    const list = page.locator('.search-autocomplete');
    await expect(list).toBeVisible();
    await expect(input).toHaveAttribute('role', 'combobox');
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await expect(list.locator('[data-search-suggestion]').first()).toBeVisible();

    await input.fill('image');
    await expect(list).toBeVisible();
    const badges = await list.locator('.search-kind').evaluateAll((elements) =>
      elements.map((element) => ({
        text: element.textContent?.trim().toLowerCase() ?? '',
        hasIcon: Boolean(element.querySelector('svg')),
      })),
    );
    expect(badges.length).toBeGreaterThanOrEqual(3);
    expect(badges.every((badge) => badge.hasIcon)).toBe(true);
    expect(new Set(badges.map((badge) => badge.text)).size).toBeGreaterThanOrEqual(3);

    await page.keyboard.press('ArrowDown');
    const active = list.locator('[data-search-suggestion][aria-selected="true"]');
    await expect(active).toHaveCount(1);
    const href = await active.getAttribute('href');
    expect(href).toBeTruthy();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${href!.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
    await expect(page.locator('h1')).toBeVisible();
  });

  test('search page shows suggestions while typing and closes them with Escape', async ({ page }) => {
    await gotoRoute(page, '/search');
    const input = page.locator('[data-search-input]');
    await input.fill('image');
    const list = page.locator('.search-autocomplete');
    await expect(list).toBeVisible();
    await expect(list).toHaveAttribute('role', 'listbox');
    await expect(input).toHaveAttribute('aria-controls', 'search-autocomplete-1');
    await expect(list.locator('[data-search-suggestion]').first()).toBeVisible();
    await page.keyboard.press('ArrowDown');
    await expect(input).toHaveAttribute('aria-activedescendant', /search-autocomplete-1-option-0/);
    await page.keyboard.press('Escape');
    await expect(list).toBeHidden();
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await input.fill('a');
    await expect(list).toBeHidden();
  });

  test('classifies search results with icons and distinct light color tags', async ({ page }) => {
    await gotoRoute(page, '/search?q=image');
    const cards = page.locator('[data-search-result]');
    await expect(cards.first()).toBeVisible();
    const kinds = await cards.evaluateAll((elements) =>
      elements.map((element) => ({
        kind: (element as HTMLElement).dataset.searchKind ?? '',
        badge: element.querySelector('.search-kind')?.textContent?.trim().toLowerCase() ?? '',
        hasIcon: Boolean(element.querySelector('.search-kind svg')),
      })),
    );
    const tones = new Set(kinds.map((item) => item.kind));
    expect(tones.has('tool')).toBe(true);
    expect(tones.has('guide')).toBe(true);
    expect(tones.has('category')).toBe(true);
    expect(kinds.every((item) => item.hasIcon)).toBe(true);
    expect(kinds.every((item) => item.badge.includes(item.kind === 'compare' ? 'comparison' : item.kind))).toBe(true);

    const colors = await page.locator('[data-search-result]').evaluateAll((elements) =>
      Array.from(
        new Set(
          elements
            .filter((element) => ['tool', 'guide', 'category'].includes((element as HTMLElement).dataset.searchKind ?? ''))
            .map((element) => getComputedStyle(element.querySelector('.search-kind') ?? element).backgroundColor),
        ),
      ),
    );
    expect(colors.length).toBeGreaterThanOrEqual(3);
    expect(new Set(colors).size).toBeGreaterThanOrEqual(3);
  });
});
