import loginActions from "../Actions/loginAction.js";

class LoginPage{
    constructor(page){
        this.page=page;
        this.loginAction=new loginActions(page);
    }
    async login(){
        await this.loginAction.enterUsername();
        await this.loginAction.enterPassword();
        await this.loginAction.clickSubmit();
    }
}

export default LoginPage;