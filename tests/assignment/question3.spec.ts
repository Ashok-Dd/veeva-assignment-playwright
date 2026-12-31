import { test, expect } from '@playwright/test';
import { blockAds } from './helpers';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 3: Product Information Verification', () => {
  test('first product details page shows name, price, availability and brand', async ({ page }) => {
    await blockAds(page);
    await page.goto('https://automationexercise.com/products');
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
    const firstProduct = page.locator('.features_items .product-image-wrapper').first();
    await expect(firstProduct).toBeVisible();

    await firstProduct.getByRole('link', { name: 'View Product' }).click();
    await expect(page).toHaveURL(/\/product_details\/\d+/);

    const info = page.locator('.product-information');
    await expect(info.locator('h2')).toBeVisible();
    await expect(info.locator('h2')).not.toBeEmpty();
    await expect(info.getByText(/Rs\.\s*\d+/)).toBeVisible();
    await expect(info.getByText('Availability:')).toBeVisible();
    await expect(info.getByText('Brand:')).toBeVisible();
  });
});
