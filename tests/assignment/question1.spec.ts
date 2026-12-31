import { test, expect } from '@playwright/test';

test.use({ ignoreHTTPSErrors: true });

test.describe('Question 1: Dynamic Button Name Updater', () => {
  test('button text updates to the value entered in the input', async ({ page }) => {
    const newName = 'Confirm Registration';

    
    await page.goto('https://www.uitestingplayground.com/textinput');

    const input = page.locator('#newButtonName');
    const button = page.locator('#updatingButton');
    await expect(input).toBeVisible();
    await expect(button).toBeVisible();

    await input.fill(newName);
    await button.click();
    await expect(button).toHaveText(newName);
    await expect(page.getByRole('button', { name: newName })).toBeVisible();
  });
});
