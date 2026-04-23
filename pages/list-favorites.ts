import { HeaderComponents } from "../components/header-components";
import { expect } from "@playwright/test";

export class FevoratesListPage extends HeaderComponents {

    //  Favorites menu button
    get fevoratesMenu() {
        return this.page.locator('header').getByText('Favorites');
    }

    async clickOnFevoratesMenu() {
        await this.fevoratesMenu.click();
    }

    //  Popup container (using title)
    get favoritesPopup() {
        return this.page.locator('div:has-text("Favorites")').first();
    }

    //  Close button (X icon)
    get closePopupButton() {
        return this.favoritesPopup.locator('button:has(svg)').first();
    }

    // ================================
    // ACTIONS + ASSERTIONS
    // ================================

    async openFavoritesAndVerify() {
        await this.clickOnFevoratesMenu();

        //  Assertion: popup is visible
        await expect(this.favoritesPopup).toBeVisible();
    }


}