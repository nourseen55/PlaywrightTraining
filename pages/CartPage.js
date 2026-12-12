
export class CartPage {

    constructor(page) {
        this.page = page;

        this.cartItem = page.getByText('Sauce Labs Backpack');

        this.removeButton = page.getByRole('button', {
            name: 'Remove'
        });
    }

    async removeProduct() {
        await this.removeButton.click();
    }
}
