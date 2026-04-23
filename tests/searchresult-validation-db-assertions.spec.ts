import { test, expect } from "../fixtures/test-fixtures";
import { SearchPage } from "../pages/exploredeals-pages";

test.describe("Search Results DB Validation", () => {

    test("Verify search results count matches DB", async ({ loggedInPage, db }) => {

        const searchPage = new SearchPage(loggedInPage);

        await searchPage.destinationFilterview();

        //  Assert: filter is visible
        await expect(searchPage.destinationFilter).toBeVisible();

        await searchPage.clickOnExploreDealsButton();

        //  Assert: results page loaded (View Details visible)
        await expect(
            loggedInPage.getByRole('button', { name: 'View Details' }).first()
        ).toBeVisible();


        // Step 3: Get count from UI
        const uiCount = await searchPage.getResultsCount();

        //  Assert: UI count is valid
        expect(uiCount).toBeGreaterThan(0);

        console.log(`UI Results Count: ${uiCount}`);


        // Step 4: Get count from DB
        const query = `
            SELECT count(*)
            FROM cl_cruise_list
            WHERE departure_date BETWEEN '2026-04-01' AND '2026-04-30'
            AND cruise_type_id = 2
            AND destination_port_id = 129
            AND is_active = true
            AND is_sold_out = false`;

        const dbResponse = await db.query(query);

        //  Assert: DB response exists
        expect(dbResponse.rows.length).toBeGreaterThan(0);

        const expectedCount = parseInt(dbResponse.rows[0].count);

        //  Assert: DB count valid
        expect(expectedCount).toBeGreaterThanOrEqual(0);


        const actualCount = await searchPage.getResultsCount();

        console.log(`UI Count: ${actualCount} | DB Count: ${expectedCount}`);
``
        expect(actualCount, 'counts are not matching').toBe(expectedCount);
    });



    test("Verify search results data matches DB", async ({ loggedInPage, db }) => {

        const searchPage = new SearchPage(loggedInPage);

        await searchPage.destinationFilterview();

        //  Assert: filter visible

        await expect(searchPage.destinationFilter).toBeVisible();

        await searchPage.clickOnExploreDealsButton();

        //  Assert: results loaded
        await expect(
            loggedInPage.getByRole('button', { name: 'View Details' }).first()
        ).toBeVisible();


        const query = `
            SELECT theme_cruise_title
            FROM cl_cruise_list
            WHERE departure_date BETWEEN '2026-04-01' AND '2026-04-30'
            AND cruise_type_id = 2
            AND destination_port_id = 129
            AND is_active = true
            AND is_sold_out = false`;

        const dbResponse = await db.query(query);

        //  Assert: DB data exists
        expect(dbResponse.rows.length).toBeGreaterThan(0);

        const dbCruiseNames = dbResponse.rows
            .map(row => row.theme_cruise_title)
            .sort();

        //  Assert: DB names not empty
        expect(dbCruiseNames.length).toBeGreaterThan(0);


        await searchPage.viewDetails();

        //  Assert: detail page loaded
        await expect(
            loggedInPage.getByRole('button', { name: /request quote/i })
        ).toBeVisible();

        await searchPage.verifyRequestQuoteButton();

        const actualThemeName = await searchPage.actualCruiseThemeName();

        //  Assert: UI value exists
        expect(actualThemeName).toBeTruthy();

        console.log(`UI cruisename: ${actualThemeName} | DB themename: ${dbCruiseNames}`);

        expect(actualThemeName, 'Cruise names are not matching').toBe(dbCruiseNames[0]);
    });

});