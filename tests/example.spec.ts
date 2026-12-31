import { test, expect} from '@playwright/test';

test.use({ ignoreHTTPSErrors : true});

test("Home page has same title", async({ page }) => {
  await page.goto("https://zipzapcart.com/");
  await expect(page).toHaveTitle(/Playwright/);

  // console.log(await page.title());
})
