const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('https://www.amazon.in');

  await page.fill('#twotabsearchtextbox', 'mouse');
  await page.press('#twotabsearchtextbox', 'Enter');
  await page.fill('#twotabsearchtextbox','mouse');
  await page.press()
  page.

  await page.waitForTimeout(5000);

  const titles = await page.locator('h2 span').allTextContents();

  console.log(titles.slice(0, 5));

  await browser.close();
})();