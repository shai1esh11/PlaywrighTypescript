import { test } from '@playwright/test';

test.use({
    storageState: 'playwright/.auth/acs-auth.json',
});

test('Check ACS Auth', async ({ page }) => {

    const cookies = await page.context().cookies();

    console.log(cookies);

    await page.goto('https://bialuat.cargobyblr.in');

    console.log('URL:', page.url());
            await page.screenshot({ path: 'screenshots/GHA_VCT_Acceptance.png' });


});