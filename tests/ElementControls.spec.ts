import {test} from "@playwright/test"

test("fill and type", async ({page}) => {
    await page.goto('https://www.shoppersstack.com/user-signin')
    await page.locator('input[id="Email"]').fill('dev2026@gmail.com')
    await page.locator('input[id="Password"]').fill('password@123')

    let text = await page.locator('button[id="Login"]').textContent()//return visible text & hidden text
    //let text = await page.locator('button[id="Login"]').innerText()
    console.log(text);
    
    await page.getByText('login').last().click()

//isvisible
let visible = await page.locator('input[id="Password"]').isVisible()
console.log(visible);

//isenabled
let enabled = await page.locator('input[id="Password"]').isEnabled()
console.log(enabled);
await page.locator('input[id="Password"]').fill("Password@123")

//get attribute
let attribute = await page.locator('button[id="Login"]').getAttribute('class')
console.log(attribute);
await page.locator('button[id="Login"]').click()
})

test("all text content", async ({page}) => {
await page.goto('https://amazon.in/')
await page.getByPlaceholder ('Search Amazon.in').fill('shirt')
await page.waitForTimeout(3000)
//returns the text of matching element
let matchtxt = await page.locator('div[class="s-suggestion s-suggestion-ellipsis-direction"]').allTextContents()
console.log(matchtxt);
//returns the locator of all matching element
let matchtxt1 = await page.locator('div[class="s-suggestion s-suggestion-ellipsis-direction"]').all()
console.log(matchtxt1);
})