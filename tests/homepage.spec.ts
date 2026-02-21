import { test, expect } from '@playwright/test';

test('homepage should have correct title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Restful-booker-platform demo');
});