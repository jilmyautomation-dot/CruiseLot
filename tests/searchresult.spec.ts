import { test, expect } from '../fixtures/login-fixures';
import { SearchPage } from '../pages/exploredeals-pages';
import { LoginPage } from '../pages/login-pages';
import { SearchResultsPage } from '../pages/searchresults-page';

test.describe('Search Results Page', () => {
    test('Verify search results page', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.loginVerifiedUser();
        const searchPage = new SearchPage(page);
        await searchPage.clickOnExploreDealsButton();
        const searchResultsPage = new SearchResultsPage(page);
        await searchResultsPage.clickOnViewDetailButton();
    });
});