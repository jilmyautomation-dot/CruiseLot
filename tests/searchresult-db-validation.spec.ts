import { test, expect } from "../fixtures/test-fixtures";
import { SearchPage } from "../pages/exploredeals-pages";

test.describe("Search Results DB Validation", () => {
    test("Verify search results count matches DB", async ({ loggedInPage, db }) => {
        const searchPage = new SearchPage(loggedInPage);
        await searchPage.destinationFilterview();
        await searchPage.clickOnExploreDealsButton();


        // Step 3: Get count from UI
        const uiCount = await searchPage.getResultsCount();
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
        const expectedCount = parseInt(dbResponse.rows[0].count);

        // 3. Validation: Compare UI results to DB
        // We add a small wait to ensure the UI has finished filtering
        // await loggedInPage.waitForLoadState('networkidle');
        const actualCount = await searchPage.getResultsCount();

        console.log(`UI Count: ${actualCount} | DB Count: ${expectedCount}`);
        //expect(actualCount).toBe(expectedCount);
        // If this fails, Playwright will print: "Error: counts are not matching"
        expect(actualCount, 'counts are not matching').toBe(expectedCount);
    });

    test(
        "Verify search results data matches DB", async ({ loggedInPage, db }) => {
            const searchPage = new SearchPage(loggedInPage);
            await searchPage.destinationFilterview();
            await searchPage.clickOnExploreDealsButton();


            // // Step 3: Get count from UI
            // const uiCount = await searchPage.getResultsCount();
            // console.log(`UI Results Count: ${uiCount}`);

            // Step 4: Get count from DB
            const query = `
            SELECT theme_cruise_title
            FROM cl_cruise_list 
            WHERE departure_date BETWEEN '2026-04-01' AND '2026-04-30'
            AND cruise_type_id = 2
            AND destination_port_id = 129
            AND is_active = true 
            AND is_sold_out = false`;

            const dbResponse = await db.query(query);
            // Extract names into an array: ["Pickleball Cruise", ...]
            const dbCruiseNames = dbResponse.rows.map(row => row.theme_cruise_title).sort();

            // 3. Validation: Compare UI results to DB
            // We add a small wait to ensure the UI has finished filtering
            // await loggedInPage.waitForLoadState('networkidle');
            //const actualCount = await searchPage.getResultsCount();
            await searchPage.viewDetails();
            await searchPage.verifyRequestQuoteButton();
            await searchPage.actualCruiseThemeName();
            const actualThemeName = await searchPage.actualCruiseThemeName();

            console.log(`UI cruisename: ${actualThemeName} | DB themename: ${dbCruiseNames}`);
            //expect(actualCount).toBe(expectedCount);
            // If this fails, Playwright will print: "Error: counts are not matching"
            expect(actualThemeName, 'Cruise names are not matching').toBe(dbCruiseNames[0]);
        }
    );
});