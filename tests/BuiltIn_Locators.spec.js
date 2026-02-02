import {test,expect} from '@playwright/test'

test('built in locators', async ({page})=>{

     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  //  const elementByAltText= await page.getByAltText('company-branding');
  //  await expect(elementByAltText).toBeVisible();

 const usernameField= await page.getByPlaceholder('Username').fill('Admin');
 //await expect(usernameField).toBeVisible();

 const passwordField= await page.getByPlaceholder('Password').fill('admin123');
 // await expect(passwordField).toBeVisible();
  await page.getByRole('button',{type:'submit'}).click();

    

})

