import { Locator, Page, expect} from "@playwright/test";

export class Shoppingcart {
    cartItemName:Locator
    checkoutButton:Locator
    firstNameInput:Locator
    lastNameInput:Locator
    postalCodeInput:Locator
    continueButton:Locator
    finishButton:Locator
    page:Page
    constructor(page:Page) {
        this.page = page;
        this.cartItemName = page.locator(".inventory_item_name");
        this.checkoutButton = page.locator("#checkout");
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.finishButton = page.locator('#finish');
    }
    async clickCheckout() {
        await this.checkoutButton.click();
    }

    // async verifyCartItem(expectedProductName:string) {
    //     // Playwright's toHaveText has a built-in assertion, so we use expect inside the POM
    //     // or you can pass the locator back to the test. This keeps it clean:
    //     const { expect } = require('@playwright/test');
    //     await expect(this.cartItemName).toHaveText(expectedProductName);
    // }
    

    // async proceedToCheckout() {
    //     await this.checkoutButton.click();
    // }

    async fillCheckoutInformation(firstName:string, lastName:string, postalCode:string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
        await this.continueButton.click();
    }

    async finishOrder(){
        await this.finishButton.click();
        await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
    }
    async finalVerification() {
    const msg =await this.page.locator(".complete-header").textContent();
console.log("Success message:",msg);
        
    }
}