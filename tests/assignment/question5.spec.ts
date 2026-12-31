import { test, expect } from '@playwright/test';
import { blockAds } from './helpers';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 5: Newsletter Subscription', () => {
  test('user can subscribe to the newsletter from the footer', async ({ page }) => {
    await blockAds(page);
    await page.goto('https://automationexercise.com/');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.getByRole('heading', { name: 'Subscription' })).toBeVisible();
    await page.locator('#susbscribe_email').fill('student@example.com');
    await page.locator('#subscribe').click();
    await expect(page.getByText('You have been successfully subscribed!')).toBeVisible();
  });
});
