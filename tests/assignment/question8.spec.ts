import { test, expect } from '@playwright/test';
import { blockAds } from './helpers';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 8: Automated Product Search Validation', () => {
  test('search for "dress" returns only matching products', async ({ page }) => {
    await blockAds(page);
    const keyword = 'dress';
    await page.goto('https://automationexercise.com/products');
    await page.locator('#search_product').fill(keyword);
    await page.locator('#submit_search').click();
    await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    const nameLocator = page.locator('.features_items .productinfo p');
    await expect(nameLocator.first()).toBeVisible();
    const names = (await nameLocator.allTextContents()).map((n) => n.trim());
    expect(names.length).toBeGreaterThan(0);
    for (const name of names) {
      expect(name.toLowerCase(), `"${name}" should contain "${keyword}"`).toContain(keyword);
    }
    console.log('Matching products:');
    names.forEach((name, i) => console.log(`  ${i + 1}. ${name}`));
    console.log(`Total matching products: ${names.length}`);
  });
});
