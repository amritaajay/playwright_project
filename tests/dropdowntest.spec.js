import test, { expect } from "@playwright/test"
test("inputlocator",async({page})=>{
await page.goto("https://selenium.qabible.in/select-input.php")
const dropdown = page.locator('#single-input-field')
dropdown.selectOption("Red");
await page.pause()

})


