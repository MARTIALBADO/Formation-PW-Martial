import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { UniqueName, uniqueLastName, randomPostalCode } from '../helpers/random';

test.describe('paiement', () => {

    // Arrange commun : connexion, ajout du sac, ouverture du panier, clic sur Checkout
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.addBackpackToCart();
        await inventoryPage.openCart();
        await cartPage.checkout();
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    });

    test('commande complète', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        // Étape 1 : informations client
        await checkoutPage.fillInformation(UniqueName('Jean'), uniqueLastName('Dupont'), randomPostalCode());
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

        // Étape 2 : récapitulatif, puis validation
        await checkoutPage.finish();

        // Étape 3 : confirmation
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    });

    test('prénom manquant', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await checkoutPage.fillInformation('', 'Dupont', '75001');

        await expect(checkoutPage.errorLocator).toContainText('First Name is required');
        await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
    });

    test('code postal manquant', async ({ page }) => {
        const checkoutPage = new CheckoutPage(page);

        await checkoutPage.fillInformation('Jean', 'Dupont', '');

        await expect(checkoutPage.errorLocator).toContainText('Postal Code is required');
    });

});
