import { test, expect } from '@playwright/test';
//jest - test expect функции jest-а - async колбэк функция/промис - запускать команды внутри функции асинхронно
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring. - когда писать await когда нет - в зависимости от функции - await для асинхронных
  await expect(page).toHaveTitle(/Playwright/);// % содержит текст% - / регулярные выражения
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  //Click the get started link. - await нужен для клика - getbyRole получить элемент
  //const link=page.getByRole('link', { name: 'Get started' });
  //wait link.click();
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  //const we=page.getByRole('heading', { name: 'Installation' });
  //await expect(we).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
