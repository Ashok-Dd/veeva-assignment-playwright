import { test, expect } from '@playwright/test';
import { blockAds } from './helpers';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 6: Product Category Navigation', () => {
  test('navigate between Women and Men categories', async ({ page }) => {
    await blockAds(page);
    await page.goto('https://automationexercise.com/');
    const categories = page.locator('.category-products');
    await expect(categories).toBeVisible();
    await expect(categories.getByText('Women')).toBeVisible();
    await expect(categories.getByText('Men', { exact: true })).toBeVisible();
    await expect(categories.getByText('Kids')).toBeVisible();

    await categories.locator('a[href="#Women"]').click();
    const womenPanel = page.locator('#Women');
    await expect(womenPanel).toBeVisible();
    await womenPanel.getByRole('link', { name: 'Dress' }).click();
    await expect(page).toHaveURL(/\/category_products\/1$/);
    await expect(page.getByRole('heading', { name: 'Women - Dress Products' })).toBeVisible();
    await categories.locator('a[href="#Men"]').click();
    const menPanel = page.locator('#Men');
    await expect(menPanel).toBeVisible();
    await menPanel.getByRole('link', { name: 'Tshirts' }).click();
    await expect(page).toHaveURL(/\/category_products\/3$/);
    await expect(page.getByRole('heading', { name: 'Men - Tshirts Products' })).toBeVisible();
    const products = page.locator('.features_items .product-image-wrapper');
    expect(await products.count()).toBeGreaterThan(0);
    await expect(products.first()).toBeVisible();
  });
});
