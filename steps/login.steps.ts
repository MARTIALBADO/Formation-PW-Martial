import { createBdd } from 'playwright-bdd';
import { test, expect } from '../fixtures/pages';

// On donne nos fixtures à Cucumber pour qu'il les utilise dans les étapes
const { Given, When, Then } = createBdd(test);

Given('I am on the login page', async ({ loginPage }) => {
    await loginPage.goto();
});

When('I enter my username {string}', async ({ loginPage }, username: string) => {
    await loginPage.usernameInput.fill(username);
});

When('I enter my password {string}', async ({ loginPage }, password: string) => {
    await loginPage.passwordInput.fill(password);
});

When('I click the login button', async ({ loginPage }) => {
    await loginPage.loginButton.click();
});

Then('I should be redirected to the products page', async ({ inventoryPage }) => {
    await expect(inventoryPage.title).toHaveText('Products');
});

// {string} reçoit le texte entre guillemets du .feature : la même étape sert pour tous les messages d'erreur
Then('I should see the error message {string}', async ({ loginPage }, message: string) => {
    await expect(loginPage.errorLocator).toContainText(message);
});
