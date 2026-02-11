import{test,expect, Locator} from '@playwright/test'

test('verify page actions',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const firstName= page.getByPlaceholder('Enter Name');
    await firstName.fill("test1");
    const enteredValue=  await firstName.inputValue();
    expect(enteredValue).toBe("test1");
    await page.waitForTimeout(3000);
    
})

test('verify radio button is checked or not',async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/");
   const maleRadioBtn=page.getByRole('radio', { name: 'Female', exact: true })
   await maleRadioBtn.click();
   await expect(maleRadioBtn).toBeChecked();
await page.waitForTimeout(3000);
})

test('verify single checkbox is checked',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const sundayCheckbox= page.getByLabel('Sunday');
    sundayCheckbox.check();
    await expect(sundayCheckbox).toBeChecked();
    await page.waitForTimeout(3000);

})

test('verify all the checkboxes are checked',async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const days:string[]=["Sunday","Monday","Tuesday","wednesday","Thursday","Friday","Saturday"]
    const checkboxs:Locator[]= days.map(index=>page.getByLabel(index));
    for(let checkbox of checkboxs){
        checkbox.check();
        await expect(checkbox).toBeChecked();
    }

    await page.waitForTimeout(3000);
})

test.only('check perticular checknox', async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
     const days:string[]=["Sunday","Monday","Tuesday","wednesday","Thursday","Friday","Saturday"]
     const checkboxs:Locator[]= days.map(index=>page.getByLabel(index));
     const weekName="wednesday";
     for(let day of days){
        if(day.toLowerCase()===weekName.toLocaleLowerCase()){
        const singleCheckBox=page.getByLabel(day);
        singleCheckBox.check();
        await expect(singleCheckBox).toBeChecked();
        }
        await page.waitForTimeout(3000);

     }



})