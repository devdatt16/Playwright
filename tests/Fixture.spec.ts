import {chromium, firefox, test, webkit} from "@playwright/test"
//page.goto() navigate to a url
test("page.goto()", async({page})=>{
    await page.goto("https://www.amazon.in/")
})


//page.setviewportsize() -- resize the browser
test("page.setviewportsize", async ({page}) => {
    await page.setViewportSize({width:600 , height: 50000})
    // await page.waitForTimeout(4000)
})


//page.viewportsize()  -- return the size of the browser
test("size of browser", async ({page}) => {
    let size = await page.viewportSize()
    console.log(size);
})


//page.title() -- get the title of the current page
test("get title", async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(4000)
    let title = await page.title()
    console.log(title);
    // console.log(page.title);
})


//page.url() -- get the url of the current
test("get the url", async ({page}) => {
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(4000)
    let url = await page.url()
    console.log(url);
})

//page.screenshot()
test.only("screenshot", async ({page}) => {
    await page.goto("https://chatgpt.com/c/6a7f28d5-8b38-83ee-99da-fdb9e7da0b73")
    await page.waitForTimeout(3000)
    await page.screenshot({path: "screenshot/ss1.png"})
})

//context.cookies() -- retrieve all cookies from the current context(browser session) in an array
test("get context cookies" , async ({context}) => {
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")
    await page.waitForTimeout(3000)
    let cookies = await context.cookies()
    console.log(cookies);
})

//chromium.launch()--launches the chromium browser instance
test("browser launch", async () => {
    let browser = await chromium.launch()
    // let browser = await webkit.launch()
    // let browser = await firefox.launch()
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")
})

//browser.newcontext() -- used to create a browser session
test("new context", async({browser})=>{
    let context = await browser.newContext()
//context.page() -- used to create a tab/page withinh the context
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")
})

//browser.close()--close the browser instance
test("close browser", async({browser})=>{
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto("https://www.amazon.in/")
    await browser.close()
})
