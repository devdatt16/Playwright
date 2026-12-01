import {test} from "@playwright/test"
test("register", async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/')
    await page.locator('.ico-register').click();

    await page.locator('')
})