import{test,expect} from '@playwright/test'

test('dropdown test',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')
    //await page.locator("#country").selectOption('Canada');
    //await page.locator("#country").selectOption({label:'India'});
    //await page.locator("#country").selectOption({value:'germany'});
     //await page.locator("#country").selectOption({index:6});
    // await page.selectOption('#country','India');

    // const options= await page.locator('#country option')
    // await expect(options).toHaveCount(10);
    

    // const options=await page.$$('#country option')
    // await expect(options.length).toBe(10)

    //check content is available in dropdown or not
    // const options= await page.locator('#country').textContent();
    // await expect(options.includes('India')).toBeTruthy()
    let status=false
    const options = await page.$$('#country option')
    for(const option of options){
        let value = await option.textContent()
        if(value.includes('France')){
            status=true
        }
    }

    await page.waitForTimeout(5000);

})