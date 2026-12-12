import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage.js';
import {ProductsPage} from '../pages/ProductsPage.js';
import {CartPage}  from '../pages/CartPage.js';


test('Complete Add to Cart Flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();

    // Login
    await loginPage.login('standard_user', 'secret_sauce');

    // Add Product
    await productsPage.addProductToCart('Sauce Labs Backpack');

    // Verify Cart Badge
    await expect(productsPage.cartBadge).toHaveText('1');

    // Open Cart
    await productsPage.openCart();

    // Verify Product
    await expect(cartPage.cartItem).toBeVisible();
});
