import test, { expect } from "@playwright/test";
test("popvalidation",async({page}) =>{
    await page.goto("https://selenium.qabible.in/javascript-alert.php");
        
const popupbutton =page.locator(".btn.btn-warning")
page.on('dialog', async dialog =>{
    await page.waitForTimeout(4000)
    await dialog.accept()
})

    await popupbutton.click()
        
    await page .pause()
}
)