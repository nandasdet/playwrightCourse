const { test,expect }= require('@playwright/test');

test('homepage',async ({page})=>{

    await page.goto('https://demoblaze.com/');
    const pageTitle=page.title();
    await expect(page).toHaveTitle('STORE npx playwright show-report');
    await expect(page).toHaveURL('https://demoblaze.com/');
    await page.close();

})
