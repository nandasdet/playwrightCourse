import {test,expect} from '@playwright/test'

test('checkbox test',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.locator("//input[@id='sunday']").check();

    expect(await page.locator("//input[@id='sunday']")).toBeChecked();
    //expect(await page.locator("//input[@id='sunday']").isChecked()).toBeTruthy();

 

    const checkboxLocators=["//input[@id='friday']","//input[@id='sunday']","//input[@id='thursday'] "]

    for(const locator of checkboxLocators ){
        await page.locator(locator).check();
    }

    for(const locator of checkboxLocators){
        if(await page.locator(locator).isChecked()){
            await page.locator(locator).uncheck();
        }
    }
    
   await page.waitForTimeout(5000);
})