import { test, expect } from '@playwright/test';


//test.describe('авторизация', () => {

test.describe.configure({ mode: 'serial' });

  test('check url', async ({ page }) => {
    await page.goto('https://auth.lenzaos.com/ru', { waitUntil: 'domcontentloaded', timeout: 30000 });
    //првоерить что зашли на правльную страницу
    await page.screenshot({ path: 'tests/screenshots/russian-page.png' });
    await expect(page).toHaveURL(/.*auth\.lenzaos\.com\/ru/);

  });  


  test('choose language', async ({ page }) => {
    await page.goto('https://auth.lenzaos.com/ru', { waitUntil: 'domcontentloaded', timeout: 30000 });
    test.setTimeout(60000);//
    // дробить тесты 1 проверка 1 тест 
    //проверку скринить результат
    const laButton=page.locator('.lang-switch');
    await laButton.click();
    await page.waitForTimeout(2000);
    const list=page.locator('.context-menu__list > div').nth(0);
    //console.log(laCheckbox);
    await list.click()
    await page.waitForTimeout(2000); 
    //убрать и привязаться в локатору, сделатьл логику которая ожидает что когда то сработало - отдельный метод waitFor
    // ИЛИ В DEEPSEEK спросить что использовать в данном случае переписать таким чтобы вместо wait ofr ожидаем на язк поменялся
    const nextButton=page.locator('.pr_footer_web span');
    const content=await nextButton.textContent();
    expect(content).toBe('Begin');
    await nextButton.click();
  });
  test('choose language', async ({ page }) => {
    await page.goto('https://auth.lenzaos.com/ru', { waitUntil: 'domcontentloaded', timeout: 30000 });
    //првоерить что зашли на правльную страницу
    await page.screenshot({ path: 'tests/screenshots/russian-page.png' });
    await expect(page).toHaveURL(/.*auth\.lenzaos\.com\/ru/);

    // дробить тесты 1 проверка 1 тест 


    //проверку скринить результат
    const laButton=page.locator('.lang-switch');
    await laButton.click();
    await page.waitForTimeout(2000);
    const list=page.locator('.context-menu__list > div').nth(0);
    //console.log(laCheckbox);
    await list.click()
    await page.waitForTimeout(2000); 
    //убрать и привязаться в локатору, сделатьл логику которая ожидает что когда то сработало - отдельный метод waitFor
    // ИЛИ В DEEPSEEK спросить что использовать в данном случае переписать таким чтобы вместо wait ofr ожидаем на язк поменялся
    const nextButton=page.locator('.pr_footer_web span');
    const content=await nextButton.textContent();
    expect(content).toBe('Begin');
    await nextButton.click();
  });
//объединить тесты, как делать последовательно с состоянием localstorage текущ состоние хранится куки
  test('input email', async ({ page }) => { // чтобы не начинался каждый раз все тесты заново
    // ... проверить атрибут кнопки disabled [] и появилась ошибка
    const email = await page.locator('#email-input');
    email.fill('w');//.fill('w'); //div input is-invalid
    email.blur();
    page.locator('.is-invalid');
    //expect(page.locator('.input is-invalid').textContent()).toBe('Неверный адрес электронной почты. Повторите попытку.');
    email.fill('w.ru');
    expect(page.locator('#9xbgf').isEnabled()).toBe('false');
    email.blur();
    page.locator('.is-invalid');
    email.fill('w@ru');
    expect(page.locator('#9xbgf').isEnabled()).toBe('false');
    page.locator('.no-select');
    email.blur();
    page.locator('.is-invalid');
    email.fill('w@r.e');
    expect(page.locator('#9xbgf').isEnabled()).toBe('false');
    page.locator('.no-select');
    email.blur();
    page.locator('.is-invalid');
    //expect(page.locator('.form-field__error no-select').textContent()).toBe('Неверный адрес электронной почты. Повторите попытку.');
    email.fill('w@r.ru');
    await expect(page.locator('#9xbgf').isEnabled()).toBe('true');
    const buttonNext=page.locator('#9xbgf');
    email.blur();
    await expect(page.locator('.is-invalid')).toBeFalsy();
    buttonNext.click();
  });

    test('code', async ({ page }) => {
    // ... ввод кода - цикл =) коллекц инпутов
  });
//}
;