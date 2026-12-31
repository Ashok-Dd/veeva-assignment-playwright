import { Page } from '@playwright/test';

export async function blockAds(page: Page) {
  await page.route(/googlesyndication|doubleclick|googleadservices|adservice\.google|googletagmanager|pagead/, (route) =>
    route.abort()
  );
}
