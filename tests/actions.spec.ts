import{test,expect,Locator} from "@playwright/test"

test("page actions verification",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const nameTextBox:Locator=page.locator("#name");
    await expect(nameTextBox).toBeEnabled();
    await nameTextBox.fill("nanda");
    const enterValue:string= await nameTextBox.inputValue();
    expect(enterValue).toBe("nanda")

    await page.waitForTimeout(5000);

})

test.only("checkbox verification",async({page})=>{

     await page.goto("https://testautomationpractice.blogspot.com/");

     //single checkbox check
    /*  const sundayChkBox:Locator= page.getByLabel("Sunday");
     await expect(sundayChkBox).toBeVisible();
     await sundayChkBox.check();
     await expect(sundayChkBox).toBeChecked(); */

     //select all checkboxes
     const days:string[]=["Sunday","Monday","Tuesday","wednesday","Thursday","Friday","Saturday"]
     const checkBoxes:Locator[]=days.map(index=>page.getByLabel(index))
     for(const checkbox of checkBoxes){
        await checkbox.check();
        await expect(checkbox).toBeChecked();
     }

     //unselect last 3 checkboxes

     for(const checkbox of checkBoxes.slice(-3)){
        await checkbox.uncheck();
        await expect(checkbox).not.toBeChecked();
     }

     const weekName:string="Thursday";
     for(const label of days){
        if(label.toLowerCase()===weekName.toLowerCase()){
            const singleCheckbox=page.getByLabel(label);
            await singleCheckbox.check();
            await expect(singleCheckbox).toBeChecked();


        }
     }
     await page.waitForTimeout(5000);

})