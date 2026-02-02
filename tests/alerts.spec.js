import {test,expect} from '@playwright/test'

test.skip('alerts', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

   page.on('dialog' ,async dialog=>{
    expect(dialog.type()).toContain('alert')
    expect(dialog.message()).toContain('I am an alert box!');
    await dialog.accept();
   })


   await page.locator("//button[@id='alertBtn']").click();
   await page.waitForTimeout(5000)
})


test('confirm alerts', async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

   page.on('dialog' ,async dialog=>{
    expect(dialog.type()).toContain('confirm')
    expect(dialog.message()).toContain('Press a button!');
    await dialog.accept();
   })


   await page.locator("//button[@id='confirmBtn']").click();
   await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')
   await page.waitForTimeout(5000)
})