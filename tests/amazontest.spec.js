const{test,expect}=require('@playwright/test')
test('amazonlogintest',async({page})=>{
    // Navigate to Amazon website
    await page.goto("https://www.amazon.com/")
    // click on the hello sign in button
    await page.locator( '#nav-link-accountList-nav-line-1').click()
    await page.getByLabel('Enter mobile number or email').fill('amritaajay101@gmail.com')
    await page.locator("input[type='submit']").click();
    await page.getByLabel('password').fill('C@r33r123');
    await page.getByRole('button',{name:'Sign in'}).click();
    const amazonproduct=await page.locator('.a-size-large product-title-word-break')
    const productcount=await amazonproduct.count()
    console.log(productcount)
    await page.pause()
    
})