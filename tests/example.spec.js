import { test, expect } from '@playwright/test';
// import { loginData } from '../test-data/loginData';
import { LoginPage } from '../pages/LoginPage';

// test('My first test', async ({ page }) => {

//     await page.goto('https://www.google.com');

//     await expect(page).toHaveTitle(/Google/);

// });

// test('InvalidLogin test', async ({ page }) => {

//     await page.goto('https://the-internet.herokuapp.com/login');

//     await page.getByLabel('Username').fill('tomsmith');

//     await page.getByLabel('Password').fill('SuperSecretPassword!');

//     await page.getByRole('button', { name: 'Login' }).click();

//     await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
//     await expect(page).toHaveURL(/secure/);
//     // console.log(await page.locator('h2').allTextContents());
//     await expect(
//     page.getByRole('heading', { name: 'Secure Area', exact: true })
// ).toBeVisible();
// });

// for (const data of loginData) {

//     test(data.testCase, async ({ page }) => {

//         await page.goto('https://the-internet.herokuapp.com/login');

//         await page.getByLabel('Username').fill(data.username);

//         await page.getByLabel('Password').fill(data.password);

//         await page.getByRole('button', { name: 'Login' }).click();

//         if (data.expected === 'success') {

//             await expect(
//                 page.getByRole('heading', {
//                     name: 'Secure Area',
//                     exact: true
//                 })
//             ).toBeVisible();

//         } else {

//             await expect(page.locator('#flash'))
//                 .toContainText(data.expected);

//         }
//     });
// }

// test('Valid Login', async ({ page }) => {

//     const loginPage = new LoginPage(page);

//     await loginPage.goto();

//     await loginPage.login(
//         'tomsmith',
//         'SuperSecretPassword!'
//     );

//     await loginPage.expectSuccessfulLogin();

// });

test('Screenshot test', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.screenshot({
        path: 'screenshots/login.png'
    });

});