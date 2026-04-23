import { test, expect } from '../fixtures/test-fixtures';
import { LoginPage } from '../pages/login-pages';
//import { test } from '../fixtures/login-fixures';
test.describe('Login Page', () => {

    test('Verify invalid login with wrong password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.wrongpasswordlogin();
    });
    test('Verify invalid login with wrong email address', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.wrongemailaddresslogin();
    });
    test('Verify invalid login with blank email address and password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.blanklogin();
    });
    test('Verify valid login', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.loginUnverifiedUser();
    });
});