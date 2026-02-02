
import{test,expect, Locator} from "@playwright/test"
import { text } from "stream/consumers";

test("dropdown actions", async ({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
     
     // select dropdown items using options 

     //await page.locator("#country").selectOption("India"); //using visible text
     //await page.locator("#country").selectOption({value:"uk"}); //using value
    //await page.locator("#country").selectOption({index:2}); //using index
       //await page.locator("#country").selectOption({label:"Germany"}) //using label

       //verify dropdown options count
    const dropdownOptions:Locator=page.locator("#country>option");
    await expect(dropdownOptions).toHaveCount(10);

    //verify text in dropdown
   const allTextdata:string[]= (await dropdownOptions.allTextContents()).map(text=>text.trim());
   console.log(allTextdata);
   expect(allTextdata).toContain("Germany");

     //await page.waitForTimeout(5000);
})