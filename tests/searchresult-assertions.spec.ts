import { test, expect } from '../fixtures/login-fixures';
import { SearchPage } from '../pages/exploredeals-pages';
import { LoginPage } from '../pages/login-pages';
import { SearchResultsPage } from '../pages/searchresults-page';

test.describe('Search Results Page', () => {

    test('Verify search results navigation and detail page', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const searchPage = new SearchPage(page);
        const searchResultsPage = new SearchResultsPage(page);

        //  Step 1: Login
        console.log("Step 1: Login");

        await loginPage.loginVerifiedUser();

        //  Assertion: login success
        await expect(page).not.toHaveURL(/login/);


        //  Step 2: Navigate to search results
        console.log("Step 2: Navigate to search");

        await searchPage.clickOnExploreDealsButton();

        //  Assertion: search page loaded
        await expect(page).toHaveURL(/search/);


        //  Step 3: Verify results are visible
        console.log("Step 3: Verify results");

        await expect(
            page.getByRole('button', { name: 'View Details' }).first()
        ).toBeVisible();


        //  Step 4: Open listing detail
        console.log("Step 4: Open detail page");

        await searchResultsPage.clickOnViewDetailButton();

        //  Assertion: detail page loaded
        await expect(
            page.getByRole('button', { name: /add to favorites|remove from favorites/i }).first()
        ).toBeVisible();

    });

});