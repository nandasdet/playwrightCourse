import{test,expect, Locator} from "@playwright/test"

test("Method comparision",async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/")
    const products:Locator= page.locator(".product-title");
    //console.log(await products.nth(1).innerText());
    //console.log(await products.nth(1).textContent());

   /* const productCount= await products.count();
   for(let i=0;i<productCount;i++){
       // console.log(await products.nth(i).innerText());
       const product:string|null=await products.nth(i).textContent();
       console.log("Before trimming")
       console.log(product);
       console.log("After Trimming");
       console.log(product?.trim());
   } */


       //allinnerText and allTextContent
       //const productNames:string[] = await products.allInnerTexts();
      // console.log(productNames);

      //const productNames:string[]= (await products.allTextContents()).map(product=>product.trim());
     // console.log(productNames);

     //3) all() 

     const productLocator:Locator[] = await products.all();
     console.log(productLocator);
     for(let product of productLocator){
        console.log(await product.innerText());
     }
})