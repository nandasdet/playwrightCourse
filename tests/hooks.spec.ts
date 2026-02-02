/*
    open the url 
    login to the application
    search the products
    add the product 
    logout

*/

import { test,expect,Page} from "@playwright/test";

let page:Page;

test.beforeAll("Before All",async({browser})=>{
    page=await browser.newPage();
    await page.goto("https://demoblaze.com/");
})

test.afterAll("after all",async()=>{
   await page.close();
})

test.beforeEach("Before each test",async()=>{
    await page.locator("#login2").click();
    await page.locator("#loginusername").fill("pavano1");
    await page.locator("#loginpassword").fill("test@123");
    await page.locator("button[onclick='logIn()']").click();
    
})

test.afterEach('after each test',async()=>{
    await page.locator("#logout2").click();
})

test("get product count",async()=>{
    const products = page.locator(".hrefch");
    const totalCount= await products.count();
    await expect(products).toHaveCount(9);
});

test('add product to the cart',async()=>{

    await page.locator("text='Samsung galaxy s6'").click();

    page.on('dialog',async(dialog)=>{
       const dialogMessage= dialog.message();
       expect(dialogMessage).toContain('Product added.')
       await dialog.accept();
       await page.waitForTimeout(3000);
    });
    
    await page.locator("text='Add to cart'").click();

})