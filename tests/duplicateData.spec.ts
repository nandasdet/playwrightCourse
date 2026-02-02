import{test,expect, Locator} from "@playwright/test"

test("duplicate Data", async ({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
    //const dropdownOptions:Locator= page.locator("#animals>option");
    const dropdownOptions:Locator=page.locator("#colors>option");

    const optionText:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());
    const myset=new Set<string>();
    const duplicate:string[]=[];

    for(const option of optionText){
        if(myset.has(option))
        {
            duplicate.push(option)
        }
        else{
            myset.add(option);
        }
    }

    expect(duplicate.length).toBeGreaterThan(0);

   


     
     

     //await page.waitForTimeout(5000);
})