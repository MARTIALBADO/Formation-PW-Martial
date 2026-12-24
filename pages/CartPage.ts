import { Page, Locator } from '@playwright/test';

export class CartPage {
    // Attributs : les éléments de la page "Your Cart"
    page: Page;
    title: Locator;
    items: Locator;
    checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('[data-test="title"]');
        this.items = page.locator('[data-test="inventory-item"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}
