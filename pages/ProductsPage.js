import { expect } from '@playwright/test';

export class ProductsPage {

  constructor(page) {
        this.page = page;
        this.productCards = page.locator('.inventory_item');
        this.backpack = page.getByText('Sauce Labs Backpack');
        this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');
    }
getProduct(productName) {
    return this.productCards.filter({
        has: this.page.getByText(productName, { exact: true })
    });
}

async addProductToCart(productName) {
    const product = this.getProduct(productName);

    await product.getByRole('button', {
        name: 'Add to cart'
    }).click();
}

async removeProductFromCart(productName) {
    const product = this.getProduct(productName);

    await product.getByRole('button', {
        name: 'Remove'
    }).click();
}

    async openCart() {
        await this.cartIcon.click();
    }

}
