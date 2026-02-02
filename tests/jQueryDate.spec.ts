
import{test,expect,Locator,Page} from "@playwright/test"


async function selectDate(year:string,month:string,date:string,page:Page,isfuture:boolean){

    while(true){
        const currentMonth= await page.locator(".ui-datepicker-month").innerText();
        const currentYear=await page.locator(".ui-datepicker-year").innerText();
        if(currentMonth==month && currentYear==year){
            break;
        }

        if(isfuture){
             await page.locator(".ui-datepicker-next").click();
        }
        else{
            await page.locator(".ui-datepicker-prev").click();
        }
       
    }

    //selecting date
    const allDates=await page.locator(".ui-datepicker-calendar tbody td").all();

    for(let dt of allDates){
        const dateText=await dt.innerText();
        if(dateText === date){
          await dt.click();
          break;
        }
    }

}

test("JQuery date picker",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const datePicker=page.locator("#datepicker");
    expect(datePicker).toBeVisible();
   // await datePicker.fill("11/22/1986");
   await datePicker.click();

    const targetYear="2025";
    const targetMonth="November";
    const targetDate="22";
    selectDate(targetYear,targetMonth,targetDate,page,false);
    const expetedDate="11/22/2026";
    await expect(datePicker).toHaveValue(expetedDate);

     await page.waitForTimeout(3000);
})