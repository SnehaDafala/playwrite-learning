import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto(
        "file:///C:/Users/ADMIN/AppData/Local/Temp/daf93d6c-20d9-4028-b35c-d821eeddf7cb_html.zip.7cb/html/test1.html"
    );
});

test("verify form title and url and header - @smoke", async ({ page }) => {

    await expect(page).toHaveTitle("User Registration Form");

    await expect(page).toHaveURL(
        "file:///C:/Users/ADMIN/AppData/Local/Temp/daf93d6c-20d9-4028-b35c-d821eeddf7cb_html.zip.7cb/html/test1.html"
    );

    await expect(page.locator("h1"))
        .toHaveText("User Registration Form");

});
