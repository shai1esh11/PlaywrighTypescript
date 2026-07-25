import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import { test, expect } from '../../fixtures/pages.fixture';

export class GalaxyLoginPage extends BasePage {

    readonly userIdTextbox:Locator ;
    readonly passwordTextbox: Locator;
    readonly loginButton: Locator
    readonly vctLink: Locator;
    constructor(page: Page) {
        super(page);
        this.userIdTextbox = page.getByRole('textbox', { name: 'Please Enter User ID' });
        this.passwordTextbox = page.getByRole('textbox', { name: 'Please Enter Password' });
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.vctLink = page.getByRole('link', { name: 'VCT' });
    }

    async login(username: string, password: string) {
        await this.fill(this.userIdTextbox, username);
        await this.fill(this.passwordTextbox, password);
        await this.click(this.loginButton);
        await expect(this.vctLink).toBeVisible();
    }
}


    
