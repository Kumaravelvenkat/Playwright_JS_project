import {test,expect} from '@playwright/test'
import LoginPage from '../Steps/LoginPage'

test.beforeEach(async({page})=>{
    await page.goto('https://www.saucedemo.com/');
})
test.describe("Login with valid user",()=>{
    test("Login",async({page})=>{
        const login=new LoginPage(page);
        await login.login();
        await page.waitForTimeout(2000);
    });
});