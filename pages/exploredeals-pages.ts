import { HeaderComponents } from "../components/header-components";
import { expect, Page } from "@playwright/test";
export class SearchPage extends HeaderComponents {

    get destinationFilter() {
        return this.page
            .getByText('Caribbean')
            .locator('..')
            .getByRole('button');
    }
    async destinationFilterview() {
        const closeBtn = this.page
            .getByText('Caribbean')
            .locator('..')
            .getByRole('button');

        await expect(closeBtn).toBeVisible();
        //await expect(this.destinationFilter).toBeVisible();
    }

    get exploreDealsButton() {
        return this.page.getByRole('button', { name: 'Explore Deals' });
    }
    async clickOnExploreDealsButton() {
        await this.exploreDealsButton.click({ timeout: 60000 });
        // Locates the specific span containing the text
        const breadcrumb = this.page.getByText('Search results', { exact: true });
        // Wait for the URL to change to the search results page
        await expect(this.page).toHaveURL(/.*search/);
        await expect(breadcrumb).toBeVisible({ timeout: 30000 });

        // Assertion to ensure you are on the right page
        //await expect(breadcrumb).toBeVisible();

    }
    async getResultsCount(): Promise<number> {
        await this.page.waitForTimeout(2000); // Give the UI a moment to render results
        return await this.page.getByRole('heading', { level: 3 }).count();
    }

    async viewDetails() {
        const cruiseCard = this.page.locator('div')
            .filter({ hasText: 'Norwegian Prima' })
            .filter({ has: this.page.getByRole('button', { name: 'View Details' }) })
            .last();
        const viewDetailsBtn = cruiseCard.getByRole('button', { name: 'View Details' }).first();
        await viewDetailsBtn.click();
    }

    // First Request Quote button on page
    get requestQuoteButton() {
        return this.page.getByRole('button', { name: 'Request quote' }).first();
    }

    async verifyRequestQuoteButton() {
        await expect(this.requestQuoteButton).toBeVisible();
    }

    get actualThemeName() {
        return this.page.getByText('Pickleball Cruise', { exact: true });
    }
    async actualCruiseThemeName() {
        await expect(this.actualThemeName).toBeVisible();
        return (await this.actualThemeName.textContent())?.trim();
    }
}
