// import {test,expect} from "@playwright/test";
// const dataset=require('../testdata/validlogin.json')
// test('validloginusingjson', async({page}) => {
//     await page.goto("https://www.saucedemo.com");
//    await page.locator('input[placeholder="Username"]').fill(dataset.username);
//    await page.locator('input[placeholder="Password"]').fill(dataset.password);
//    await page.locator('.submit-button').click();
//    await page.pause()
// }) 
import test, { expect } from "@playwright/test";
const dataset= require('../testdata/validlogin.json')
test("Vaidloginusingjson",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator('input[placeholder="Username"]').fill(dataset.username)
await page.locator('input[placeholder="Password"]').fill(dataset.password)
await page.locator('.submit-button').click()
await page.pause()
})