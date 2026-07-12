import { test as base } from '@playwright/test';
import { ACSLoginPage } from '../pages/ACS/ACSLoginPage';
import { ACSCreateAWBPage } from '../pages/ACS/ACSCreateAWBPage';
import { ACSAwbListPage } from '../pages/ACS/ACSAwbListPage';
import { GalaxyLoginPage } from '../pages/Galaxy/GalaxyLoginPage';
import { VCTAcceptancePage } from '../pages/Galaxy/VCTAcceptancePage';

type Pages = {
    loginPage: ACSLoginPage;
    createAWB: ACSCreateAWBPage;
    awbListPage: ACSAwbListPage;
    galaxyLoginPage: GalaxyLoginPage;
    VCTAcceptancePage: VCTAcceptancePage;
};

export const test = base.extend<Pages>({
    loginPage: async ({ page }, use) => {
        const loginPage = new ACSLoginPage(page);

        await use(loginPage);
    },
        createAWB: async ({ page }, use) => {
        const createAWB = new ACSCreateAWBPage(page);

        await use(createAWB);
    },
        awbListPage: async ({ page }, use) => {
            const awbListPage = new ACSAwbListPage(page);

            await use(awbListPage);
        },
        galaxyLoginPage: async ({ page }, use) => {
            const galaxyLoginPage = new GalaxyLoginPage(page);

            await use(galaxyLoginPage);
        },
        VCTAcceptancePage: async ({ page }, use) => {
            const vctAcceptancePage = new VCTAcceptancePage(page);

            await use(vctAcceptancePage);
        }
        
});



export { expect } from '@playwright/test';