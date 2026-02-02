import{test,expect} from "@playwright/test"
import path from "path";

test('screenshots test',async({page})=>{
   await page.goto("https://demowebshop.tricentis.com/");
   const timestamp= Date.now();
   //await page.screenshot({path:'screenshots/'+'homepage'+timestamp+'.png'});
   //fullpage screenshots
   await page.screenshot({path:'screenshots/'+'homepage'+timestamp+'fullpage'+'.png', fullPage:true});

})