
import{test,expect} from "@playwright/test"

test("verify multiselect dropdown",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");

    // await page.locator("#colors").selectOption(["Red","Blue","Yellow"]); //using visible text
    //await page.locator("#colors").selectOption([{value:"white"},{value:"green"}]); //using value
        // await page.locator("#colors").selectOption([{index:2},{index:4}]); //using index
        //    await page.locator("#colors").selectOption([{label:"Red"},{label:"Green"}]) //using label
     
            //verify dropdown options count
           const totalOptionsCount=  page.locator("#colors>option");
           expect(totalOptionsCount).toHaveCount(7);
     
         //verify text in dropdown
        
          const allDataContent= (await page.locator("#colors>option").allTextContents()).map(text=>text.trim());
          for(const data of allDataContent){
            console.log(data)
          }
     
          await page.waitForTimeout(5000);

})