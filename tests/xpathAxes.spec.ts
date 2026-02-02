import{test,expect} from '@playwright/test'
import { access } from 'fs';

test('xpath axes',async({page})=>{
    
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    await expect(page.locator("//td[text()='Germany']/self::td")).toHaveText("Germany");

    //parent axes

    await expect(page.locator("//td[text()='Germany']/parent::tr")).toContainText("Alfreds Futterkiste");

    //child axes

    await expect(page.locator("//table[@id='customers']/tbody/tr[3]/child::td")).toHaveCount(3);
    //ancestor

    await expect(page.locator("//table[@id='customers']/ancestor::div[@class='w3-example']/h3")).toHaveText("Example");

    //decendant

    await expect(page.locator("//table[@id='customers']/descendant::*/td")).toHaveCount(18);

    //following
   // await expect(page.locator("//td[text()='Germany']/following::td[1]"));

    //following sibling
   // await expect(page.locator("//td[text()='Centro comercial Moctezuma']/following-sibling::td[1]")).toHaveCount(2);

   //preceding

   await expect(page.locator("//td[text()='Germany']/preceding-sibling::td")).toHaveCount(2);
})
