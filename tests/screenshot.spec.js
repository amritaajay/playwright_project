import test from "@playwright/test";

test('screenshot',async({page}) =>{
   await page.goto("https://selenium.qabible.in/javascript-alert.php");
      await page.screenshot ({path :'screenshot.png'})
      const popupbutton =page.locator(".btn.btn-warning")
      await popupbutton.screenshot({path :'screenshot1.png'})
})