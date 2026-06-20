const {chromium}= require('playwright');
async function searchAmazon(){
    const browser = await chromium.launch({
        headless:false
    });
    const page = await browser.newPage();

    await page.goto('https://www.amazon.in');
    await page.fill('#twotabsearchtextbox', 'iphone');
    await page.click('#nav-search-submit-button');
    await page.waitForTimeout(10000);
    await page.locator('h2.a-size-medium').first().click();
    await page.locator('add-to-cart-button').click()
    await page.waitForTimeout(10000);
    await browser.close();

}
searchAmazon();