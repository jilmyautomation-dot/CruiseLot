import { test as base, Page } from "@playwright/test"
import { LoginPage } from "../pages/login-pages"
import { Client } from 'pg';


export type MyFixtures = {
    loginPage: LoginPage;
    loggedInPage: Page;
    db: Client;

};


export const test = base.extend<MyFixtures>({

    //Database Fixture
    db: async ({ }, use: (r: Client) => Promise<void>) => {
        const client = new Client({
            user: 'cruiselot_user',
            host: '10.10.100.237',
            database: 'crlt_uat_db',
            password: 'kBp8tqtP77',
            port: 32661,
        });

        await client.connect();
        console.log('DB Connected');
        await use(client); // This makes the 'db' object available in your tests
        console.log('Closing DB connection...');
        await client.end();   // This closes the connection after the test is done
    },


    loginPage: async ({ page }, use) => {
        const _loginPage = new LoginPage(page);
        await use(_loginPage);
    },

    loggedInPage: async ({ page, loginPage }, use) => {
        await loginPage.loginVerifiedUser();

        // Use the loginPage fixture we defined above


        await use(page);
    }
});


export { expect } from "@playwright/test";