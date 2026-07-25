import { Locator } from '@playwright/test';

export class BrowserActions {

    static async click(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        try{
            await locator.scrollIntoViewIfNeeded();
        }
        catch(error)
        {
            
        }
        
        await locator.click();
    }

    static async doubleClick(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.dblclick();
    }

    static async fill(locator: Locator, value: string) {
        await locator.waitFor({ state: 'visible' });
        await locator.scrollIntoViewIfNeeded();
        await locator.fill(value);
    }

    static async getText(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        return await locator.textContent();
    }
     static async waitForVisible(locator:Locator){

        await locator.waitFor({
            state:'visible'
        });
    }
     static async selectOption(locator:Locator, value:string){
        await locator.waitFor({ state: 'visible' });
        await locator.selectOption({
            value:value});
        }

     static async scrollIntoElement(locator:Locator){
        await locator.waitFor({ state: 'visible' });
        await locator.scrollIntoViewIfNeeded();
    }

    static async overlayClick(locator: Locator) {
         await locator.waitFor({ state: 'visible' });
         await locator.scrollIntoViewIfNeeded();
    const page = locator.page();

    const overlay = page.locator('.ui-widget-overlay.ui-front');

    if (await overlay.count() > 0) {
        await overlay.waitFor({ state: 'hidden', timeout: 1000 }).catch(() => {});
    }

   
    
    await locator.click();
}

     
 static async EitherOrClick(locator:Locator, locator2:Locator){

    const success = locator;
    const error = locator2;

const result = await Promise.race([
  success.waitFor({ state: 'visible' }).then(() => 'success'),
  error.waitFor({ state: 'visible' }).then(() => 'error')
]);

if (result === 'success') {
  console.log('Success flow');
  await locator.click();
} else {
  await locator2.click();
}

 }

}