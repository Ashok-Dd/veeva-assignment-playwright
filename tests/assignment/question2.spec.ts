import { test, expect } from '@playwright/test';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 2: Fetching Customer Information (AJAX)', () => {
  test('data loaded message appears after the AJAX request completes', async ({ page }) => {
    test.setTimeout(60000); 

    await page.goto('https://www.uitestingplayground.com/ajax');

    const ajaxButton = page.getByRole('button', { name: 'Button Triggering AJAX Request' });
    await expect(ajaxButton).toBeVisible();

    await ajaxButton.click();

    const message = page.getByText('Data loaded with AJAX get request.');
    await expect(message).toBeVisible({ timeout: 30000 });

    await expect(message).toHaveText('Data loaded with AJAX get request.');
  });
});


