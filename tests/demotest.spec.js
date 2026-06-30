import test from "@playwright/test";


// test('titlelocator',async({page}) => {
//     await page.goto("https://selenium.qabible.in/form-submit.php")

//     await page.locator('#validationCustom01').fill("Amrita");
//     await page.locator("#validationCustom02").fill("Ajay")
//     await page.locator("#validationCustomUsername").fill("Amrita_Ajay")
//     await page.locator("#validationCustom03").fill("Newyork")
//     await page.locator("#validationCustom04").fill("Newyork")
//     await page.locator("#validationCustom05").fill("10001")
//     await page.locator("#invalidCheck").check()
//     await page.locator('.btn.btn-primary').click()
//     await expect(page.locator('#message-one.my-2')).toContaintext("Form has been submitted successfully!")
    
//     // toContaintext('Form has been submitted successfully!')


//     await page.pause()
// }



//) 

//xpath locator syntax
//  '//tagname[@attribute = "value"]'. 

test('xpathlocator',async({page}) =>{
    await page.goto("https://www.saucedemo.com")
    await page.locator('//input[@id ="user-name"]').fill("problem_user")
     await page.locator('//input[@placeholder="Password"]').fill("secret_sauce")
     await page.locator('//input[@id="login-button"]').click()
     await page.pause()
})