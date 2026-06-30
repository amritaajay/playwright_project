import test, { expect } from "@playwright/test";

test('Visualcomparison',async({page}) =>{
    await page.goto("https://selenium.qabible.in/index.php")
    expect(await page.screenshot()).toMatchSnapshot('home.png')
    
})