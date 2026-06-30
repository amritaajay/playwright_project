import test, { selectors } from "@playwright/test";

test('title locator', async({page}) => {
    await page.goto("https://www.saucedemo.com")
    // await page.locator ("#user-name").fill("standard_user")
    // await page.locator ("#password").fill("secret_sauce")
    // await page.locator ("#login-button").click()
    // await page.pause ()

// css selectors syntax
// 'tagname[attribute ="value"]'
await page.locator('input[placeholder="Username"]').fill("standard_user")
await page.locator('input[placeholder="Password"]').fill("secret_sauce")
await page.locator('.submit-button').click()
}) 

// https://selenium.qabible.in/form-submit.php