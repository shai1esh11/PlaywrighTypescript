import { Page, Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import { test, expect } from '../../fixtures/pages.fixture';

export class ACSLoginPage extends BasePage {


    readonly userIdTextbox: Locator;
    readonly passwordTextbox: Locator;
    readonly loginButton: Locator;
    readonly okonLogin: Locator;

    constructor(page: Page) {

        super(page);


        this.userIdTextbox =
            page.getByRole('textbox', { 
                name: 'Username' 
            });


        this.passwordTextbox =
            page.getByRole('textbox', { 
                name: 'Password' 
            });


        this.loginButton =
            page.getByRole('button', { 
                name: 'Log In' 
            });
        this.okonLogin =
            page.getByRole('button', { name: 'OK', exact: true });

    }



    async login(username: string, password: string) {


        await this.fill(
            this.userIdTextbox,
            username
        );


        await this.fill(
            this.passwordTextbox,
            password
        );


        await this.click(
            this.loginButton
        );

        await expect(this.okonLogin).toBeVisible();
    }

    async verifyLoginPageDisplayed(){

    await expect(this.loginButton).toBeVisible();

}

}