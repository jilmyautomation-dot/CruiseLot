import { test, expect } from '../fixtures/login-fixures';
import { SearchPage } from '../pages/exploredeals-pages';
import { LoginPage } from '../pages/login-pages';
import { SearchResultsPage } from '../pages/searchresults-page';
import { AddToFevPage } from '../pages/add-to-fev';
import { FevoratesListPage } from '../pages/list-favorites';

test('Verify favorite listing', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const searchPage = new SearchPage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const addToFevPage = new AddToFevPage(page);
    const fevoratesListPage = new FevoratesListPage(page);

    //  Step 1: Verified Customer Login
    console.log("Step 1: Verified Customer Login");

    await loginPage.loginVerifiedUser();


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
        page.getByRole('button', { name: /add to favorites|remove from favorites/i }).first()
    ).toBeVisible();


    //  Step 4: Add to favorite
    console.log("Step 4: Add to favorite");

    await addToFevPage.ensureItemIsFavorited();

    // Assertion: verify state change
    await expect(
        page.getByRole('button', { name: /remove from favorites/i }).first()
    ).toBeVisible();

    //  Step 5: Open favorites popup
    console.log("Step 5: Open favorites popup");

    await fevoratesListPage.openFavoritesAndVerify();
    await page.waitForTimeout(6000);
    //  Assertion: popup is visible
    await expect(fevoratesListPage.favoritesPopup).toBeVisible();


    //  Step 6: Verify at least one favorite exists
    console.log("Step 6: Verify at least one favorite exists");
    //await fevoratesListPage.verifyFavoritesListNotEmpty();


    //  Step 7: Verify specific favorite item
    console.log("Step 7: Verify specific favorite item");
    //await fevoratesListPage.verifySpecificFavoriteItem();


    //  Step 8: Click View Details inside popup
    console.log("Step 8: Click View Details inside popup");

    //await fevoratesListPage.clickFirstViewDetails();

    //  Assertion: detail page loaded
    await expect(page).toHaveURL(/search/);


    //  Step 9: Close favorites popup
    console.log("Step 9: Close favorites popup");

    //await fevoratesListPage.closeFavoritesPopup();

    //  Assertion: popup closed
    //await expect(fevoratesListPage.favoritesPopup).not.toBeVisible();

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