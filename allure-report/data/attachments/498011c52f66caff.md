# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: setup\acs.setup.ts >> ACS Authentication
- Location: tests\setup\acs.setup.ts:9:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'OK', exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('button', { name: 'OK', exact: true })
    - waiting for" https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/SessionExpired.aspx" navigation to finish...
    - navigated to "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx#1000Export"

```

```yaml
- navigation:
  - link "Logo":
    - /url: UpliftLogin.aspx
    - img "Logo"
  - list:
    - listitem:
      - link "Home":
        - /url: UpliftLogin.aspx
    - listitem:
      - button "About Us"
    - listitem:
      - button "Facilities"
    - listitem:
      - button "Applicable Charges"
    - listitem:
      - button "Online Tracking"
    - listitem:
      - link "Trade Links":
        - /url: TradeLinksActs.aspx
    - listitem:
      - link "FAQs":
        - /url: FAQs.aspx
    - listitem:
      - link "Contact Us":
        - /url: ContactUs.aspx
- text: Username 
- textbox "Username"
- text: Password 
- textbox "Password"
- img
- text: By logging in you agree to BLR portal’s
- link "Privacy Policy":
  - /url: "#"
- text: and
- link "Terms of Use.":
  - /url: "#"
- paragraph
- button "Log In"
- link "Forgot Password?":
  - /url: javascript:void(0)
- text: New Registration?
- link "Click here":
  - /url: EntityRegistration.aspx
- contentinfo:
  - img
  - link "Powered by Kale Logistics Solutions":
    - /url: https://www.kalelogistics.com/
  - text: Terms and Conditions
  - link "Tips to clear your Browser Cache":
    - /url: https://bialuat.cargobyblr.in/BIAL_ACS_UAT/ACSBIALHelpPages/Export/AWB-ClearCache.html
  - text: Current Version - V3.0.0.0
```

# Test source

```ts
  1  | import { Page, Locator } from '@playwright/test';
  2  | import { BasePage } from '../BasePage';
  3  | import { test, expect } from '../../fixtures/pages.fixture';
  4  | 
  5  | export class ACSLoginPage extends BasePage {
  6  | 
  7  | 
  8  |     readonly userIdTextbox: Locator;
  9  |     readonly passwordTextbox: Locator;
  10 |     readonly loginButton: Locator;
  11 |     readonly okonLogin: Locator;
  12 | 
  13 |     constructor(page: Page) {
  14 | 
  15 |         super(page);
  16 | 
  17 | 
  18 |         this.userIdTextbox =
  19 |             page.getByRole('textbox', { 
  20 |                 name: 'Username' 
  21 |             });
  22 | 
  23 | 
  24 |         this.passwordTextbox =
  25 |             page.getByRole('textbox', { 
  26 |                 name: 'Password' 
  27 |             });
  28 | 
  29 | 
  30 |         this.loginButton =
  31 |             page.getByRole('button', { 
  32 |                 name: 'Log In' 
  33 |             });
  34 |         this.okonLogin =
  35 |             page.getByRole('button', { name: 'OK', exact: true });
  36 | 
  37 |     }
  38 | 
  39 | 
  40 | 
  41 |     async login(username: string, password: string) {
  42 | 
  43 | 
  44 |         await this.fill(
  45 |             this.userIdTextbox,
  46 |             username
  47 |         );
  48 | 
  49 | 
  50 |         await this.fill(
  51 |             this.passwordTextbox,
  52 |             password
  53 |         );
  54 | 
  55 | 
  56 |         await this.click(
  57 |             this.loginButton
  58 |         );
  59 | 
> 60 |         await expect(this.okonLogin).toBeVisible();
     |                                      ^ Error: expect(locator).toBeVisible() failed
  61 |     }
  62 | 
  63 |     async verifyLoginPageDisplayed(){
  64 | 
  65 |     await expect(this.loginButton).toBeVisible();
  66 | 
  67 | }
  68 | 
  69 | }
```