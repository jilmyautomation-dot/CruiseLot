import { Page } from "@playwright/test";

export class HeaderComponents {
    constructor(public page: Page) { }

    get homeLink() {
        return this.page.getByRole('link', { name: 'Home' });
    }
    async clickOnHomeLink() {
        await this.homeLink.click();
    }
}