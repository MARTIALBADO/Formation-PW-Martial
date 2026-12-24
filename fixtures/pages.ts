//import { test as base, expect } from '@playwright/test';
import { test as base } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// La liste des fixtures : leur nom et leur type
type myFixtures = {
    loginPage: LoginPage;
    cartPage: CartPage;
    inventoryPage: InventoryPage;
    checkoutPage: CheckoutPage;
};

// On étend le "test" de Playwright avec nos Page Objects.
// Chaque fixture crée son objet, puis le donne au test avec "use".
export const test = base.extend<myFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page));
    },
    checkoutPage: async ({ page }, use) => {
        await use(new CheckoutPage(page));
    }
});

// On ré-exporte "expect" pour l'utiliser dans les tests
export { expect } from '@playwright/test';
