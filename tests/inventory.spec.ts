import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { priceToNumber } from '../helpers/price';
import connexion from '../data/connexion.json';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Tests sur la page Inventory', () => {
    test('le prix du Sauce Labs Backpack est inférieur à 50', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        // Connexion
        await loginPage.goto();
        await loginPage.login(connexion.username, connexion.password);
        const text = await inventoryPage.text.textContent();
        const price = priceToNumber(text ?? '');
        expect(price).toBeLessThan(50);
        console.log(`Prix du sac à dos : ${price}`);
    });
});



// test('le prix du Sauce Labs Backpack est inférieur à 50', async ({ loginPage, inventoryPage }) => {
//     // Connexion
//     await loginPage.goto();
//     await loginPage.login(connexion.user, connexion.password);

//     // Lire le texte du prix, par exemple "$29.99"
//     const inventoryPage = new InventoryPage(loginPage.page);
//     const priceText = await inventoryPage.text.textContent();
//     const price = priceToNumber(Text!);

//     expect(price).toBeLessThan(50);
//     console.log(`Prix du sac à dos : ${price}`);
// });
