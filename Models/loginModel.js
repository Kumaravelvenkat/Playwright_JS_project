class loginModel{
    constructor(page){
        this.page=page
    }
    username(){
        return this.page.getByPlaceholder("Username");
    }
    password(){
        return this.page.getByPlaceholder("Password");
    }
    submit(){
        return this.page.getByRole("button").filter({"hasText":"Login"});
    }
}
export default loginModel;