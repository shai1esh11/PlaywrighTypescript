import { test } from '@playwright/test';

import { ACSLoginPage } from '../../src/pages/ACS/ACSLoginPage';

import { config } from '../../src/config/config';

import { TestData } from '../../src/utils/TestData';

test('ACS Authentication', async ({ page }) => {

    const loginPage = new ACSLoginPage(page);

    const admin = TestData.getUserByRole('Admin');

    await page.goto(config.acsURL);

    await loginPage.login(
        admin.username,
        admin.password
    );

    await page.waitForLoadState('networkidle');

    console.log('After login:', page.url());

    // Verify login is still valid
    await page.goto(config.acsURL);

    console.log('After second navigation:', page.url());

    await page.context().storageState({
        path: 'playwright/.auth/dcs-auth.json'
    });
});