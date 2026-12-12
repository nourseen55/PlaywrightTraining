import { expect } from '@playwright/test';

export class CartPage {

    constructor(page) {
        this.page = page;

        this.cartItem = page.getByText('Sauce Labs Backpack');
    }
}