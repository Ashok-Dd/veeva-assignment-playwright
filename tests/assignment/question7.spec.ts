import { test, expect } from '@playwright/test';
import { blockAds } from './helpers';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 7: Search for Products', () => {
  test('every search result contains the keyword "top"', async ({ page }) => {
    await blockAds(page);
    const keyword = 'top';
    await page.goto('https://automationexercise.com/products');
    const searchInput = page.locator('#search_product');
    await expect(searchInput).toBeVisible();
    await searchInput.fill(keyword);
    await page.locator('#submit_search').click();
    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    const names = page.locator('.features_items .productinfo p');
    await expect(names.first()).toBeVisible();
    const allNames = await names.allTextContents();
    console.log(`Number of matching products: ${allNames.length}`);
    expect(allNames.length).toBeGreaterThan(0);
    for (const name of allNames) {
      expect(name.toLowerCase()).toContain(keyword.toLowerCase());
    }
  });
});
