import test, { expect } from "@playwright/test";

test("speciallocator", async ({ page }) => {
  // 1. Navigate and navigate to Simple Form
  await page.goto("https://selenium.qabible.in/index.php");
  const inputform = page.locator('a[href ="simple-form-demo.php"]');
  await inputform.click();
  
  // 2. Fill message and navigate to Checkbox Demo
  await page.getByPlaceholder("Message").fill("Hello");
  await page.getByText("Checkbox Demo").click();
  
  // 3. Click single checkbox
  const singlecheck = page.getByLabel("Click on this check box");
  await singlecheck.click();
  
  // 4. Navigate to Radio Buttons Demo
  const radioMenuLink = page.getByRole("link", { name: "Radio Buttons Demo" });
  await radioMenuLink.click();
  
  // 5. Select the Male Radio Button (Fixed the variable name here)
  const maleRadioButton = page.getByRole("radio", { name: "Male" });
  await maleRadioButton.first().click(); 
  
  // 6. Click the action button to display the text (Added .click() here)
  await page.getByRole("button", { name: "Show Selected Value" }).click();
  
  // 7. Assert the confirmation message is visible
  const confirmmsg = page.getByText("Radio button 'Male' is checked");
  await expect(confirmmsg).toBeVisible();

  await page.pause();
});