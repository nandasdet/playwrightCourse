import{test,expect, Locator} from "@playwright/test"

test("dropdown actions", async ({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
    const dropdownOptions:Locator= page.locator("#animals>option");
    //const dropdownOptions:Locator=page.locator("#colors>option");

    const optionText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());

    const originalList:string[]=[...optionText];
    const sortedList:string[]=[...optionText].sort();

    console.log("Original List is: ",originalList);
    console.log("Sorted List is:",sortedList);

    expect(originalList).toEqual(sortedList);


     
     

     //await page.waitForTimeout(5000);
})