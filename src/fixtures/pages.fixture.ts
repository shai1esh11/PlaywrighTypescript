import { test as base, BrowserContext, Page } from '@playwright/test';

import { ACSLoginPage } from '../pages/ACS/ACSLoginPage';
import { ACSCreateAWBPage } from '../pages/ACS/ACSCreateAWBPage';
import { ACSAwbListPage } from '../pages/ACS/ACSAwbListPage';

import { GalaxyLoginPage } from '../pages/Galaxy/GalaxyLoginPage';
import { VCTAcceptancePage } from '../pages/Galaxy/VCTAcceptancePage';


type Pages = {
  //  loginPage: ACSLoginPage;
    createAWB: ACSCreateAWBPage;
    awbListPage: ACSAwbListPage;

    galaxyContext: BrowserContext;
    galaxyPage: Page;
    galaxyLoginPage: GalaxyLoginPage;
    VCTAcceptancePage: VCTAcceptancePage;
};


export const test = base.extend<Pages>({

    // ----------------------------
    // ACS (default Playwright page)
    // ----------------------------

    // loginPage: async ({ page }, use) => {
    //     await use(new ACSLoginPage(page));
    // },


    createAWB: async ({ page }, use) => {
        await use(new ACSCreateAWBPage(page));
    },


    awbListPage: async ({ page }, use) => {
        await use(new ACSAwbListPage(page));
    },


    // ----------------------------
    // Galaxy (separate context)
    // ----------------------------

    galaxyContext: async ({ browser }, use) => {

        const context = await browser.newContext();

        await use(context);

        await context.close();
    },


    galaxyPage: async ({ galaxyContext }, use) => {

        const page = await galaxyContext.newPage();

        await use(page);
    },


    galaxyLoginPage: async ({ galaxyPage }, use) => {

        await use(new GalaxyLoginPage(galaxyPage));
    },


    VCTAcceptancePage: async ({ galaxyPage }, use) => {

        await use(new VCTAcceptancePage(galaxyPage));
    }

});


export { expect } from '@playwright/test';