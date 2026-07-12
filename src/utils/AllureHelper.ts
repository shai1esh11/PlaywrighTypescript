import { Page } from '@playwright/test';
import { allure } from 'allure-playwright';

export class AllureHelper {

    static async attachScreenshot(
        page: Page,
        name: string
    ) {

        const screenshot =
            await page.screenshot({
                fullPage: true
            });

        await allure.attachment(
            name,
            screenshot,
            'image/png'
        );
    }
}