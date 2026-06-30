export class Shoppingcart {
    constructor(page) {
        this.page = page;
        this.cartItemName = page.locator(".inventory_item_name");
        // this.checkoutButton = page.locator("#checkout");
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        // this.continueButton = page.locator('#continue');
        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('#finish');
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }

    async verifyCartItem(expectedProductName) {
        // Playwright's toHaveText has a built-in assertion, so we use expect inside the POM
        // or you can pass the locator back to the test. This keeps it clean:
        const { expect } = require('@playwright/test');
        await expect(this.cartItemName).toHaveText(expectedProductName);
    }
    

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    async fillCheckoutInformation(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
        
        const { expect } = require('@playwright/test');
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
    }
    async finalVerification() {
        const msg =await page.locator(".complete-header").textContent();
console.log("Success message:",msg);
        
    }
}