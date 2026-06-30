import {test,expect} from "@playwright/test";

https://selenium.qabible.in/index.php - checkbox demo
test('practicetestlocator',async({page}) =>{ 
await page.goto("https://selenium.qabible.in/check-box-demo.php");
await page.locator('//input[@id="gridCheck"]').check()
console.log (await page.locator('//input[@id="gridCheck"]').isChecked())
await expect(page.locator('//input[@id="gridCheck"]')).toBeChecked()
await page.locator('//input[@id="gridCheck"]').uncheck()
console.log (await page.locator('//input[@id="gridCheck"]').isChecked())

// await page.locator ('//input[@id="check-box-one"]').check()
// await page.locator ('//input[@id="check-box-two"]').check()
// await page.locator ('//input[@id="check-box-three"]').check()
// await page.locator ('//input[@id="check-box-four"]').check()
// const radiobutton =page.locator('a[href ="radio-button-demo.php"]')
// await radiobutton.click()
// const femaleradiobutton =page.locator('//input[@id="inlineRadio2"]').check()
// await femaleradiobutton.check()
await page.pause()

})

// Test('practicetestlocator',async({page}) =>{ 
// await page.goto("https://selenium.qabible.in/index.php"
// await page.locator(".nav-link").nth(1).click()
// await page.locator ('a[href="check-box-demo.php"]').click()
// const checkbox=page.locator ('a[href="check-box-demo.php"]')
// await checkbox.click()
// const singlecheck= await page.locator('label[for="gridcheck"]')
    
// await page.pause()
// })