import loginModel from "../Models/loginModel";

class loginActions{
    constructor(page){
        this.page=page;
        this.loginMod=new loginModel(page);
    }
    async enterUsername(username='standard_user'){
        await this.loginMod.username().fill(username);
    }
    async enterPassword(password='secret_sauce'){
        await this.loginMod.password().fill(password);
    }
    async clickSubmit(){
        await this.loginMod.submit().click();
    }
}

export default loginActions;