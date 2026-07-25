import { test } from '@playwright/test';

import { GalaxyLoginPage } from '../../src/pages/Galaxy/GalaxyLoginPage';

import { config } from '../../src/config/config';

import { TestData } from '../../src/utils/TestData';

test('Galaxy Authentication', async ({ page }) => {

const loginPage = new GalaxyLoginPage(page);

const galaxyUser = TestData.getUserByRole('GalaxyAdmin');

await page.goto(config.galaxyURL);

await loginPage.login(galaxyUser.username, galaxyUser.password);

await page.context().storageState({

path: 'playwright/.auth/galaxy-auth.json'

});

});