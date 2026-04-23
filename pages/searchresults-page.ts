import { HeaderComponents } from "../components/header-components";
import { expect } from "@playwright/test";
export class SearchResultsPage extends HeaderComponents {
    get viewDetailButton() {
        return this.page.getByRole('button', { name: 'View Details' });
    }
    async clickOnViewDetailButton() {
        await this.viewDetailButton.click({ timeout: 60000 });

    }
}
