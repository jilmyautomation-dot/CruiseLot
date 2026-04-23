import { test, expect } from '../fixtures/login-fixures';
import { SearchPage } from '../pages/exploredeals-pages';
import { LoginPage } from '../pages/login-pages';
//import { test } from '../fixtures/login-fixures';
test.describe('Start Exploring', () => {
    test('Verify Start Exploring Section for Unverified User', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.loginUnverifiedUser();
        await loginPage.closeGetVerifiedPopupafterlogin();
        const searchPage = new SearchPage(page);
        await searchPage.clickOnExploreDealsButton();

    });
    test('Verify Start Exploring Section for Verified User', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.loginVerifiedUser();
        const searchPage = new SearchPage(page);
        await searchPage.clickOnExploreDealsButton();

    });

});