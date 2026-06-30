import { Locator, Page } from "@playwright/test"

export class product {
    producttitle:Locator
    product:Locator
    shoppingcart:Locator
    page:Page

    constructor(page:Page) {
        this.page =page  
        this.producttitle = page.locator('.inventory_item_name')
        this.product = page.locator('.inventory_item_description')
        this.shoppingcart = page.locator('.shopping_cart_link')
    }
    async searchProductandaddtocart(productname:string) {
        await this.product.first().waitFor()
        const productlist = await this.producttitle.allTextContents();
        console.log(productlist);

        const productcount = await this.product.count()
        console.log(productcount)
        // const productname = "Sauce Labs Fleece Jacket"
        for (let i = 0; i < productcount; i++) {
        const currentProductName = await this.product.nth(i).locator(".inventory_item_name").textContent();
        if (currentProductName === productname) {
              
    console.log("Found matching product:", currentProductName);
     await this.product.nth(i).locator("text=Add to cart").click();
         break;

               
            }

        }
    }
    async navigatecart() {
        await this.shoppingcart.click()
    }
}


// const productname = "Sauce Labs Fleece Jacket";

//         for (let i = 0; i < productcount; i++) {
//             // FIX 1: Added 'await' here to get the actual text string
//             const currentProductName = await this.product.nth(i).locator(".inventory_item_name").textContent();
            
//             if (currentProductName === productname) {
//                 // FIX 2: Added 'await' here as well
//                 console.log("Found matching product:", currentProductName);
//                 await this.product.nth(i).locator("text=Add to cart").click();
//                 break;