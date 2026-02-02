import {test,expect} from '@playwright/test'

test('date picker',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    const year=1986
    const month=11
    const date=22

    await page.locator('#datepicker').click()
    
    while(true){
        const currentMonth=page.locator('.ui-datepicker-month').textContent()
        const currentyear=page.locator('.ui-datepicker-year').textContent()

        if(currentMonth==month && currentyear==year){
            break;
        }

      //  await page.locator("[title='Prev']").click()
        
  await page.locator("//a[@class='ui-state-default'][text()='22']").click();

    }
  
    await page.waitForTimeout(10000)
})