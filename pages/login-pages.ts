import { HeaderComponents } from "../components/header-components";
import { expect } from "@playwright/test";
export class LoginPage extends HeaderComponents {

    //locate by role

    get emailAddresField() {
        return this.page.getByPlaceholder('Enter your email');
    }
    async enterEmailAddress(emailaddress: string) {
        await this.emailAddresField.fill(emailaddress);
    }
    get passwordField() {
        return this.page.locator('input[name="password"]')
    }
    async enterPassword(password: string) {
        await this.passwordField.fill(password);
    }
    get loginButton() {
        return this.page.getByRole('button', { name: 'Login', exact: true });
    }
    async clickOnLoginButton() {
        await this.loginButton.click();
    }
    async loginVerifiedUserwithEnv() {
        await this.page.goto(process.env.APPLICATION_URL!);
        await this.enterEmailAddress(process.env.USER_NAME!);
        await this.enterPassword(process.env.PASSWORD!);
        await this.clickOnLoginButton();
    }
    async loginVerifiedUser() {
        const url = 'https://crlt-web-uat.mypits.org/login';
        const emailaddress = 'maxine-cust@yopmail.com';
        const password = 'Pass@123';
        await this.page.goto(url);
        await this.enterEmailAddress(emailaddress);
        await this.enterPassword(password);
        await this.clickOnLoginButton();
    }
    async loginUnverifiedUser() {
        const url = 'https://crlt-web-uat.mypits.org/login';
        const emailaddress = 'sabary@yopmail.com';
        const password = 'Pass@123';
        await this.page.goto(url);
        await this.enterEmailAddress(emailaddress);
        await this.enterPassword(password);
        await this.clickOnLoginButton();
        const popup = this.page.getByRole('dialog', { name: 'Verification Benefits' });
        await expect(popup).toBeVisible();

    }
    async wrongpasswordlogin() {
        const url = 'https://crlt-web-uat.mypits.org/login';
        const emailaddress = 'sabary@yopmail.com';
        const password = 'Pass@1233';
        await this.page.goto(url);
        await this.enterEmailAddress(emailaddress);
        await this.enterPassword(password);
        await this.clickOnLoginButton();
        await expect(this.page.getByText(/incorrect email or password/i)).toBeVisible();
        console.log('Invalid login action with wrong password verified');
    }
    async wrongemailaddresslogin() {
        const url = 'https://crlt-web-uat.mypits.org/login';
        const emailaddress = 'sabaryy@yopmail.com';
        const password = 'Pass@123';
        await this.page.goto(url);
        await this.enterEmailAddress(emailaddress);
        await this.enterPassword(password);
        await this.clickOnLoginButton();
        await expect(this.page.getByText(/Account does not exist. Please sign up./i)).toBeVisible();
        console.log('Invalid login action with wrong username verified');
    }
    async blanklogin() {
        const url = 'https://crlt-web-uat.mypits.org/login';
        await this.page.goto(url);
        await this.clickOnLoginButton();
    }
    async closeGetVerifiedPopupafterlogin() {
        const popup = this.page.getByRole('dialog', { name: 'Verification Benefits' });

        await expect(popup).toBeVisible();
        await popup.getByRole('button', { name: 'Cancel' }).click();
        await expect(popup).not.toBeVisible();
    }
}