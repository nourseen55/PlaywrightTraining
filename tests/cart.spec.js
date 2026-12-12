
import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';

test('Remove product from cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Product
    await productsPage.addProductToCart('Sauce Labs Backpack');

    // Open Cart
    await productsPage.openCart();

    // Verify product exists
    await expect(cartPage.cartItem).toBeVisible();

    // Remove Product
    await cartPage.removeProduct();

    // Verify product removed
    await expect(cartPage.cartItem).toHaveCount(0);
});
