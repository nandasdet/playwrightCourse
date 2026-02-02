import {test,expect,defineConfig} from '@playwright/test';

export default defineConfig({
  use: {
    headless: false, // Set to false for headed mode
  },
});

test('Locators' , async ({page})=>{

    


    await page.goto('https://demoblaze.com/index.html');

    await page.click('id=login2');
    await page.fill('id=loginusername' , 'nanda6');
    await page.fill('id=loginpassword' , 'nanda123');
    await page.click("//button[contains(text(), 'Log in')]");
    const logoutLink = await page.locator('id=logout2');
    await expect(logoutLink).toBeVisible();

    await page.close();
})