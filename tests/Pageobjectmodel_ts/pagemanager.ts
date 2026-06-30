
// Make sure to import your individual page object classes at the top
import { Locator, Page } from "@playwright/test";
import { Loginpage } from "./Loginpage";
import { product } from "./product";
import { Shoppingcart } from "./shoppingcart";

export class pagemanager{
    login:Loginpage
    productpage:product
    cartpage:Shoppingcart
    
    constructor(page:Page){
        
        this.login =new Loginpage(page)
        this.productpage=new product(page);
        this.cartpage=new Shoppingcart(page);
    }
     getloginpage(){
         return this.login;
    }
    getproductpage(){
        return this.productpage;
    }
    getcartpage(){
        return this.cartpage;
    }
}