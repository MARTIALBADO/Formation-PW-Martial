import { Page, Locator } from '@playwright/test';

export class LoginPage {
    // Attributs : ce que l'objet page contient (éléments de la page)
    page: Page;
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;
    errorLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorLocator = page.locator('[data-test="error"]');
    }

    async goto() {
        await this.page.goto('/');
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
} // ← la classe se ferme ici, après toutes les méthodes