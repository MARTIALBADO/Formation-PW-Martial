import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('panier', () => {

    test('ajouter Sauce Labs Backpack au panier', async ({ page }) => {
        // Connexion
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

        // Ajout du sac au panier et vérification que le badge du panier affiche "1"
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

        // Ouverture du panier
        await page.locator('[data-test="shopping-cart-link"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

        // Un seul article, et c'est le bon
        await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
        await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    });

});

test.describe('panier with page object model', () => {

    test('ajouter un produit au panier', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        // Connexion
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');

        // Ajout du sac au panier et vérification que le badge du panier affiche "1"
        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        // Ouverture du panier et vérification que le produit est bien présent
        await inventoryPage.openCart();
        await expect(cartPage.items).toHaveCount(1);
    });

});
