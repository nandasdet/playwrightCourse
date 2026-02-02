import {test,expect} from '@playwright/test'

test('table data',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

   const table= await page.locator('#productTable')
   
   const columns=await table.locator('thead tr th')
   console.log('total number of colums',await columns.count())
   expect(await columns.count()).toBe(4)

   const rows= await table.locator('tbody tr')
   console.log('Total number of rows', await rows.count())
   expect(await rows.count()).toBe(5)

   await selectProduct(rows,page,'Smartwatch')
   await selectProduct(rows,page,'Laptop')
 
})

  async function selectProduct(rows,page,name){
         const matchedRow= rows.filter({
                has: page.locator('td'),
                hasText: name
            })
        await matchedRow.locator('input').check()
   }
   