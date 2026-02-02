import{test,expect} from "@playwright/test"

test("handling pagination",async({page})=>{

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");

    let hasMorePage=true;
    

    while(hasMorePage){
        const rows=await page.locator("#example tbody tr").all();
        for(const row of rows){
            console.log(await row.innerText());
        }

        const nextBtn= page.locator("button[aria-label='Next']");
        const isDisabled= await nextBtn.getAttribute('class');
        if(isDisabled?.includes('disabled')){
            hasMorePage=false;
        }
        else{
           await nextBtn.click();
        }
    }

})

test("filter rows and verify rows count",async({page})=>{
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    const pageFilterDP=page.locator("#dt-length-0");
    await pageFilterDP.selectOption({value:"50"});

    const rows=await page.locator("#example tbody tr").all();
    console.log("rows count is",rows.length);
    expect(rows).toHaveLength(50);
})

test.only("verify text ",async({page})=>{
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    const searchText= page.locator("#dt-search-0");
    await searchText.fill("New York");
    const rows=await page.locator("#example tbody tr").all();
    if(rows.length>1)
        {
            let textFound=false;
            for(let row of rows)
                {
                let text=await row.innerText();
                if(text.includes("New Yorks"))
                    {
                    textFound=true;
                    console.log("text found");
                    break;
                }
               
            }
    }
    else
    {
       console.log("No matching records found");
    }
})