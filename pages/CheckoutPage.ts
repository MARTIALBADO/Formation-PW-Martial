import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    // Attributs : les éléments des pages de paiement
    page: Page;
    title: Locator;
    firstNameInput: Locator;
    lastNameInput: Locator;
    postalCodeInput: Locator;
    continueButton: Locator;
    finishButton: Locator;
    errorLocator: Locator;
    completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('[data-test="title"]');
        // Étape 1 : informations client
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.errorLocator = page.locator('[data-test="error"]');
        // Étape 2 : récapitulatif
        this.finishButton = page.locator('[data-test="finish"]');
        // Étape 3 : confirmation
        this.completeHeader = page.locator('[data-test="complete-header"]');
    }

    async fillInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueButton.click();
    }

    async finish() {
        await this.finishButton.click();
    }
}
