 import test, { expect } from "@playwright/test";
import { pagemanager } from "./Pageobjectmodel_ts/pagemanager";
import testdata from "../utilis/userdata.json"
const testobject=JSON.parse(JSON.stringify(testdata))
for (const dataset of testdata){
test(`saucedemo ${dataset.productname}`, async({page}) => {
    // Initialize the page Manager
    const pm = new pagemanager(page);
    const login= pm.getloginpage();
    const productpage =pm.getproductpage();
    const cartpage =pm.getcartpage();

    // 2. Navigate and use the login page
    
await login.navigatePage()
await login.validateUser(  dataset.username,dataset.password)
// 3. Interact with the product page
await productpage.searchProductandaddtocart( dataset.productname);
await productpage.navigatecart();

// 4.proceed to checkout via shopping cart page
await cartpage.clickCheckout()
await cartpage.fillCheckoutInformation( dataset.firstname, dataset.lastname, dataset.postalcode)
await cartpage.finishOrder();



})}; 