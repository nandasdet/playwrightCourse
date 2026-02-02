
import{test,expect,Locator} from "@playwright/test"

test("handling dynamic tables",async({page})=>{

    await page.goto("https://practice.expandtesting.com/dynamic-table")
    const table:Locator=page.locator("table.table>tbody");
    //verify table is displayed
    await expect(table).toBeVisible();

    //get the total rows count
    const rows:Locator[] = await table.locator("tr").all();
    console.log("Total rows count:", rows.length);
    expect(rows).toHaveLength(4);
    let cpuload="";
    for(let row of rows){
        const processName=await row.locator("td").nth(0).innerText();
        if(processName === "Chrome"){
            cpuload= await row.locator('td:has-text("%")').innerText();
            //const cpuload= await row.locator('td',{hasText:'%'}).innerText();
            console.log("CPU Load is:",cpuload);
            break;
        }
    }

    const yellowText=await page.locator("#chrome-cpu").innerText();
    console.log("CPU load total text:",yellowText);

    expect(yellowText).toContain(cpuload);

      
})