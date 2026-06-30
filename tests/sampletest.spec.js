import test from "@playwright/test";

test("sampleTest", async({browser})=>{ 
   const context= await browser.newContext() 
   const page= await context.newPage()
   await page.goto("https://www.amazon.com")
   await page.pause()
})

test.skip("sampletest", async({page})=>
    {
  await page.goto ("https://www.flipkart.com/")
})

test.skip('Scenario 1:Navigate to a bank website', async ({page})=> {

    await page.goto("https://www.icici.bank.in/")
    await page.pause()
}

)

test('Scenario 2 :open a random website',async ({page}) => 
    {
     await page.goto("https://mail.yahoo.com/")
     await page.pause()
})