import { test, expect, chromium } from '@playwright/test';
test('playwright.dev тест поиск плюс перехода', async ({ page }) => {
const response =  await page.goto('https://playwright.dev/');
// //низкоуровневое, через pw
//   const browser = await chromium.launch();
// //win ob
//   const context = await browser.newContext();
// //движку браузерному открыть страницу
//   const page = await context.newPage();
  //const response = await page.goto('https://playwright.dev/docs/writing-tests');
  if (response === null || response === undefined) {
    test.fail();
  }
  else {
    if (response.status()==200)
    {
        const searchButton=page.locator('.DocSearch-Button')
        if (searchButton === undefined)
        {
            test.fail();
        }
        else
        {
            await searchButton.click();
            await page.locator('.DocSearch-Input').fill('locator');
            //await page.locator('text=Guides');
            //await page.locator('.docsearch-list#docsearch-hits0-item-0').click();
            //await allElement.locator('.DocSearch-Dropdown-Container.DocSearch-Hits#docsearch-list.DocSearch-Hit').click();
            //s.click();
            //await page.locator('//ul[contains(@id, "docsearch-list")]/li/a');
            //linkA.click();
            //для all мб await
            const fEl = page.locator('.DocSearch-Hit:first-child a').nth(0);
            //console.log(fEl);
            fEl.waitFor({state: 'visible'});
            //const hrefValue = await hrefPromise;
            //console.log(fEl.getAttribute('href'));
            // if (fEl.getAttribute('href') instanceof Promise) {
            //   console.log("fEl is a Promise");
            // }
            //console.log(fEl.getAttribute('href'))
            const allEl= page.locator('ul[aria-labelledby="docsearch-label"] > .DocSearch-Hit--Child a');
            for (let i=0; i<3; i++){
              const nestedUrl=await allEl.nth(i).getAttribute('href');
              const rrr= await fEl.getAttribute('href')
            // if (typeof rrr === 'string') {
            //   console.log("rrr is a string");
            // }
              expect(nestedUrl).toContain(rrr);
            }
            console.log(allEl);
            await fEl.click();
            expect(page.url()).toBe('https://playwright.dev/docs/locators');
            

            //const linkResult = page.waitForLoadState("load");
            // if (linkResult===undefined)
            // {test.fail();}
            // else{
            //     expect(response.status()).toBe(200);
            // }
            // //allElement.locator('//ul/li[contains(@class, "DocSearch-Hit")]').click();
            // const linkResultHit = page.waitForLoadState("load");
            // if (linkResultHit===undefined)
            // {test.fail();}
            // else{
            //     expect(response.status()).toBe(200);
            // } 
        }
    }
  }
  
});