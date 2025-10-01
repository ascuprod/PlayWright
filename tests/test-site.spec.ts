import { test, expect, chromium } from '@playwright/test';
test('playwright.dev тест работы сайта', async ({ page }) => {

// //низкоуровневое, через pw
//   const browser = await chromium.launch();
// //win ob
//   const context = await browser.newContext();
// //движку браузерному открыть страницу
//   const page = await context.newPage();
  const response = await page.goto('https://playwright.dev/docs/writing-tests');
  if (response === null || response === undefined) {
    test.fail();
  }
  else{
    expect(response.status()).toBe(200);
  }
  
});


// test('клик кнопок', async ({ }) => {

//   const browser = await chromium.launch();
//   const context = await browser.newContext();
//   const page = await context.newPage();
//   const response = await page.goto('https://playwright.dev/docs/writing-tests');
//   if (response === null || response === undefined) {
//     test.fail();
//   }
//   else{
//     expect(response.status()).toBe(200);
//   }
  
// });

