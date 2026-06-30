
// Make sure to import your individual page object classes at the top
import { Loginpage } from "./Loginpage";
import { product } from "./product";
import { Shoppingcart } from "./shoppingcart";
  
export class pagemanager{
    constructor(page){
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