// handling of child window
import test from "@playwright/test";

test("windowlocator", async ({ browser }) => {
    const context=await browser.newContext() 
    const page =await context.newPage()
    
  // 1. Navigate to page
  await page.goto("https://selenium.qabible.in/window-popup.php");
  console.log (await page.title())
 const windowpopup= page.locator('a[href="window-popup.php"]');
 await windowpopup.click()
// Locate the Facebook button
 const fb=page.getByRole("Link",{name :"  Like us On Facebook "})
//   Start waiting for the popup and trigger the click concurrently
 const [newpage]=await Promise.all (
   [context.waitForEvent("page"),

    fb.click()
   ]);
   // 3. Interact with the new window
await newpage.waitForLoadState();
const newtitle=await newpage.title();
console.log ("Child page title:", newtitle);



})