import {test} from "@playwright/test"

test("Use get by method", async ({page}) => {
    await page.goto("https://www.shoppersstack.com/")
    await page.getByRole("button",{name: 'Login'})
    await page.waitForTimeout(3000)
    await page.getByAltText('logo')
    await page.getByRole("button", {name: 'loginBtn'})
    await page.getByText('login').click()
    await page.waitForTimeout(3000)
})

test("get by placeholder", async ({page}) => {
    
})