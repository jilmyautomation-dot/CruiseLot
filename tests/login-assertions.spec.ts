import { test, expect } from '../fixtures/login-fixures';
import { LoginPage } from '../pages/login-pages';

test.describe('Login Page', () => {

    test('Verify invalid login with wrong password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.wrongpasswordlogin();

        // Assertion: error message visible
        await expect(
            page.getByText(/incorrect email or password/i)
        ).toBeVisible();

        // Assertion: still on login page
        await expect(page).toHaveURL(/login/);
    });


    test('Verify invalid login with wrong email address', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.wrongemailaddresslogin();

        // Assertion: error message visible
        await expect(
            page.getByText(/incorrect email or password/i)
        ).toBeVisible();

        // Assertion: still on login page
        await expect(page).toHaveURL(/login/);
    });


    test('Verify invalid login with blank email and password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.blanklogin();

        // Assertion: validation message
        await expect(
            page.getByText(/required|enter/i)
        ).toBeVisible();
    });


    test('Verify valid login', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.loginUnverifiedUser();
        // Optional stronger check
        await expect(
            page.getByRole('button', { name: /explore deals/i })
        ).toBeVisible();

        // Assertion: login success
        await expect(page).not.toHaveURL(/login/);


    });

});