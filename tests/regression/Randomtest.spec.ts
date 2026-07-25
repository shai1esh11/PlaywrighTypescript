import { test, expect } from '@playwright/test';
import { config } from '../../src/config/config';

test.use({
    storageState: 'playwright/.auth/acs-auth.json',
});

test('Check ACS Auth', async ({ page }) => {

    await page.goto(config.acsURL);

    console.log(page.url());

    await page.waitForTimeout(5000);

});