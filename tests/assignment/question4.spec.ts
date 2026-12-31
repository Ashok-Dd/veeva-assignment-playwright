import { test, expect } from '@playwright/test';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 4: Verify the Test Cases Documentation Page', () => {
  test('test cases page loads and shows the expected content', async ({ page }) => {
    const response = await page.goto('https://automationexercise.com/test_cases');
    expect(response?.ok()).toBeTruthy();
    await expect(page).toHaveURL(/\/test_cases/);
    await expect(page.getByRole('heading', { name: 'Test Cases', exact: true })).toBeVisible();
    await expect(page.getByText('Test Case 1:')).toBeVisible();
    await expect(page.getByText('Test Case 6:')).toBeVisible();
    console.log('Page title:', await page.title());
  });
});
