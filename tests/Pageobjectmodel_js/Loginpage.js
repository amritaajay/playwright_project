export class Loginpage{
    constructor(page){
        this.page =page
        this.username= page.locator('#user-name')
        this.password =page.locator('#password')
        this.submit =page.locator('.submit-button')
    }


  async navigatePage() {
    await this.page.goto("https://www.saucedemo.com/")

}
async validateUser(uname,pwd){
    await this.username.fill(uname)
    await this.password.fill(pwd)
    await this.submit.click()

}
}
// The Page Object Model (POM) is a design pattern used in test automation to create an object repository for web UI elements. 
// Instead of writing your selectors and actions directly inside your test files, 
// you wrap them in a class representing the web page.