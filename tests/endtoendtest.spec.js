import test, { expect } from "@playwright/test";

test('saucedemo', async({page}) => {
    await page.goto("https://www.saucedemo.com");
const username =page.locator('input[placeholder="Username"]');
await username.fill('standard_user');
const password=page.locator('input[placeholder="Password"]');
await password.fill('secret_sauce');
const submitButton= page.locator('.submit-button');
await submitButton.click();
const producttitle=page.locator('.inventory_item_name')
await producttitle.first().waitFor()
const productlist =await producttitle.allTextContents();
console.log(productlist);
const product=page.locator('.inventory_item_description')
const productcount=await product.count()
console.log(productcount)
const productname="Sauce Labs Fleece Jacket"
for(let i=0; i<productcount; i++){
    if(await product.nth(i).locator(".inventory_item_name").textContent()==productname){
        console.log(await product.nth(i).locator(".inventory_item_name").textContent())
        await product.nth(i).locator("text=Add to cart").click()
        break
    }

}
await page.locator('.shopping_cart_link').click()
await expect(page.locator(".inventory_item_name")).toHaveText('Sauce Labs Fleece Jacket')
await page.locator("#checkout").click()
await page.pause()
await page.locator('#first-name').fill('Amrita')
await page.locator('#last-name').fill('Ajay')
await page.locator('#postal-code').fill('48823')
await page.pause()
await page.locator('#continue').click()
await page.pause()
await page.locator('#finish').click()
await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
await page.pause()
const msg =await page.locator(".complete-header").textContent()
console.log(msg)
})