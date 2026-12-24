import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    // Attributs : les éléments de la page "Products"
    page: Page;
    title: Locator;
    cartLink: Locator;
    cartBadge: Locator;
    text: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('[data-test="title"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.text = page.locator('.inventory_item_price').first();
    }

    async addBackpackToCart() {
        await this.page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    }

    async openCart() {
        await this.cartLink.click();
    }
}
