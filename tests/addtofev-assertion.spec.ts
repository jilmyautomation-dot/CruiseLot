import { test, expect } from '../fixtures/test-fixtures';
import { SearchPage } from '../pages/exploredeals-pages';
import { SearchResultsPage } from '../pages/searchresults-page';
import { AddToFevPage } from '../pages/add-to-fev';

test('Verify add to favorite flow', async ({ loggedInPage, page }) => {

    const searchPage = new SearchPage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const addToFevPage = new AddToFevPage(page);

    //  Assertion: login success    
    await expect(page).not.toHaveURL(/login/);


    //  Step 2: Navigate to Explore Deals
    console.log("Step 2: Navigate to search");

    await searchPage.destinationFilterview();
    await searchPage.clickOnExploreDealsButton();


    //  Assertion: search page loaded
    await expect(page).toHaveURL(/search/);


    //  Step 3: Open listing


    console.log("Step 3: Open listing");


    await searchResultsPage.clickOnViewDetailButton();

    //  Assertion: detail page loaded
    await expect(
        page.getByRole('button', { name: /add to favorites|remove from favorites/i })
    ).toBeVisible();


    //  Step 4: Add to favorite
    console.log("Step 4: Add to favorite");

    await addToFevPage.ensureItemIsFavorited();

    // Assertion: verify state change
    await expect(
        page.getByRole('button', { name: /remove from favorites/i }).first()
    ).toBeVisible();

});





































// import { test, expect } from '../fixtures/login-fixures';
// import { SearchPage } from '../pages/exploredeals-pages';
// import { LoginPage } from '../pages/login-pages';
// import { SearchResultsPage } from '../pages/searchresults-page';
// import { AddToFevPage } from '../pages/add-to-fev';

// //test.describe('Add to Fev', () => {
// test('Verify add to fev', async ({ page }) => {
//     const loginPage = new LoginPage(page);
//     await loginPage.loginVerifiedUser();
//     await page.waitForTimeout(6000);
//     const searchPage = new SearchPage(page);
//     await searchPage.clickOnExploreDealsButton();
//     await page.waitForTimeout(5000);
//     const searchResultsPage = new SearchResultsPage(page);
//     await searchResultsPage.clickOnViewDetailButton();
//     await page.waitForTimeout(2000);
//     const addToFevPage = new AddToFevPage(page);
//     await addToFevPage.ensureItemIsFavorited();

// });
// //});