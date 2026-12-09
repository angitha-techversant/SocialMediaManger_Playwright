// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://socialmedia.demoserver.work/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Social Media/);
   await page.waitForTimeout(15000);
});


