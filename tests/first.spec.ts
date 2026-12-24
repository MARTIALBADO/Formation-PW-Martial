import { test, expect } from '@playwright/test';

test('la page de connexion s\'affiche', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle(/Swag Labs/);
});
