import { test } from '@playwright/test';

import { ACSLoginPage } from '../../src/pages/ACS/ACSLoginPage';

import { config } from '../../src/config/config';

import { TestData } from '../../src/utils/TestData';

test('ACS Authentication', async ({ page }) => {

const loginPage = new ACSLoginPage(page);

const admin = TestData.getUserByRole('Admin');

await page.goto(config.acsURL);

await loginPage.login(admin.username, admin.password);

console.log(await page.url())

await page.context().storageState({

path: 'playwright/.auth/acs-auth.json'

});

});