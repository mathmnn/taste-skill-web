import { expect, test } from '@playwright/test';

test('homepage visual snapshot', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('homepage-desktop.png', {
    fullPage: true,
    animations: 'disabled'
  });
});