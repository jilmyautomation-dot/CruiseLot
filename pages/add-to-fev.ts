import { HeaderComponents } from "../components/header-components";
import { expect } from "@playwright/test";

export class AddToFevPage extends HeaderComponents {

    get addToFevButton() {
        return this.page.getByRole('button', { name: 'Add to favorites' }).first();
    }

    get removeFromFevButton() {
        return this.page.getByRole('button', { name: 'Remove from favorites' }).first();
    }

    async addToFavorites() {
        await this.addToFevButton.click();

        // assertion (state change)
        await expect(this.removeFromFevButton).toBeVisible();
    }

    async removeFromFavorites() {
        await this.removeFromFevButton.click();

        // assertion (state change)
        await expect(this.addToFevButton).toBeVisible();
    }

    async ensureItemIsFavorited() {
        if (await this.removeFromFevButton.isVisible()) {
            console.log("Already favorited");
        } else {
            await this.addToFavorites();
        }
    }
}