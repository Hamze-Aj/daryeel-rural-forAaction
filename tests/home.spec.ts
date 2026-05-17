import { test, expect } from '@playwright/test';

test('homepage visual check', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Wait for animations
  await page.waitForTimeout(2000);

  // Check for key content
  await expect(page.locator('h1')).toContainText('Transforming Lives Through Education');
  await expect(page.locator('nav')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Shaykosh Boarding School' })).toBeVisible();

  // Desktop screenshot
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.screenshot({ path: 'screenshot-desktop.png', fullPage: true });

  // Mobile screenshot
  await page.setViewportSize({ width: 375, height: 667 });
  await page.screenshot({ path: 'screenshot-mobile.png', fullPage: true });
});
