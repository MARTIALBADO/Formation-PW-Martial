import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import connexion from '../data/connexion.json';
import users from '../data/users.json';

test.describe('login tests', () => {

    test('connexion réussie', { tag: '@smoke' }, async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');

        await page.locator('[data-test="username"]').fill(connexion.username);
        await page.locator('[data-test="password"]').fill(connexion.password);
        await page.locator('[data-test="login-button"]').click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    });

    test('utilisateur bloqué', { tag: '@smoke' }, async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('locked_out_user');
        await page.locator('[data-test="password"]').fill('secret_sauce');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
    });

    test('mauvais mot de passe', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        await page.locator('[data-test="username"]').fill('standard_user');
        await page.locator('[data-test="password"]').fill('wrong_password');
        await page.locator('[data-test="login-button"]').click();
        await expect(page.locator('[data-test="error"]')).toContainText('do not match any user');

        // Comparaison visuelle : le message d'erreur doit ressembler à l'image de référence
        await expect(page.locator('[data-test="error"]')).toHaveScreenshot('erreur-mauvais-mot-de-passe.png');
    });

});

test.describe('login tests with page object model', () => {

    test('Login test', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(connexion.username, connexion.password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    });

    test('Login test with locked out user', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('locked_out_user', 'secret_sauce');
      //  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out.');
      await expect(loginPage.errorLocator).toContainText('Sorry, this user has been locked out.');

    });

    test('Login test with wrong password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'wrong_password');
        //await expect(page.locator('[data-test="error"]')).toContainText('do not match any user');
        await expect(loginPage.errorLocator).toContainText('do not match any user');
        
    });

});

// cas de test avec boucle : un test par utilisateur de data/users.json
test.describe('login avec plusieurs combinaisons', () => {

    for (const user of users) {
        test(`login refusé pour "${user.username}" / "${user.password}"`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            await loginPage.goto();
            await loginPage.login(user.username, user.password);
            await expect(loginPage.errorLocator).toContainText(user.error);
        });
    }

});


