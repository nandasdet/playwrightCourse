import{test,expect} from "@playwright/test"

test("verify autowait",async({page})=>{

    //test.setTimeout(60000); //setting the timeout for the test locally
   // test.slow(); //it will make the script slow

    await page.goto("https://demowebshop.tricentis.com/");
    await expect.soft(page.locator(".topic-html-content-header")).toHaveText("Welcome to our stores",{timeout:10000}); //setting the timeout locally

    const searchBox= page.locator("#small-searchterms");
    await expect(searchBox).toBeVisible({timeout:10000}); 
    await searchBox.fill("Desktops",{force:true});
    await page.locator(".search-box-button").click();
    await expect.soft(page.locator(".result")).toHaveText("No products were found that matched your criterias.");

    await page.waitForTimeout(3000);
    

})
