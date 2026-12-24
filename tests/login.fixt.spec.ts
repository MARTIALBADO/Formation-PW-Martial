import { test, expect } from '../fixtures/pages';

    test('connexion', async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/inventory.html');

        await inventoryPage.addBackpackToCart();
        await expect(inventoryPage.cartBadge).toHaveText('1');

        await inventoryPage.openCart();
        await expect(cartPage.items).toHaveCount(1);
        await cartPage.checkout();

        await checkoutPage.fillInformation('John', 'Doe', '12345');
        await checkoutPage.finish();
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    
   });
