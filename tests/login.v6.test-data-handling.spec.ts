import { LoginPage } from "../pages/login-pages";
//import { testdata } from "../../testdata/testdata";
import { test, expect } from "../fixtures/test-fixtures";

test.describe('login Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(process.env.APPLICATION_URL!);
  });

  test.afterEach(async ({ page }) => {
    await page.close();
  });

  test('verify valid login action', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginVerifiedUserwithEnv();
    // await expect(page.locator('//h2[normalize-space()="Unlock Private Marketplace Access"]')).toBeVisible();
    // await page.locator('span:has(svg.lucide-x)').click();
  });
});