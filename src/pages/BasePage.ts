import { Page, Locator } from '@playwright/test';
import { BrowserActions } from '../actions/BrowserActions';

export class BasePage {


    protected page: Page;


    constructor(page: Page){

        this.page = page;

    }


    async navigate(url:string){

        await this.page.goto(url);

    }


    async click(locator:Locator){

        await BrowserActions.click(locator);

    }

    async overlayClick(locator:Locator){

        await BrowserActions.overlayClick(locator);

    }

     async scrollIntoElement(locator:Locator){

        await BrowserActions.scrollIntoElement(locator);

    }

      async doubleClick(locator:Locator){

        await BrowserActions.doubleClick(locator);

    }


    async fill(locator:Locator,value:string){

        await BrowserActions.fill(locator,value);

    }


    async getText(locator:Locator){

        return  await BrowserActions.getText(locator)

    }


    async waitForVisible(locator:Locator){

        await BrowserActions.waitForVisible(locator)
        

    }

     async selectOption(locator:Locator,value:string){

        await BrowserActions.selectOption(locator,value)
        

    }

    async EitherOrClick(locator:Locator, locator2:Locator){
        await BrowserActions.EitherOrClick(locator,locator2);
    }


    


}