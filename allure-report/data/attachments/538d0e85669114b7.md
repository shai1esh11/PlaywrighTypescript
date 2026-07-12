# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\CreateAWB.spec.ts >> BIAL Create AWB Test
- Location: tests\smoke\CreateAWB.spec.ts:33:5

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('link', { name: 'e-AWB' }) to be visible
    - waiting for" https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx" navigation to finish...
    - navigated to "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx"

```

# Test source

```ts
  1  | import { Locator } from '@playwright/test';
  2  | 
  3  | export class BrowserActions {
  4  | 
  5  |     static async click(locator: Locator) {
> 6  |         await locator.waitFor({ state: 'visible' });
     |                       ^ Error: locator.waitFor: Target page, context or browser has been closed
  7  |         await locator.scrollIntoViewIfNeeded();
  8  |         await locator.click();
  9  |     }
  10 | 
  11 |     static async doubleClick(locator: Locator) {
  12 |         await locator.waitFor({ state: 'visible' });
  13 |         await locator.dblclick();
  14 |     }
  15 | 
  16 |     static async fill(locator: Locator, value: string) {
  17 |         await locator.waitFor({ state: 'visible' });
  18 |         await locator.scrollIntoViewIfNeeded();
  19 |         await locator.fill(value);
  20 |     }
  21 | 
  22 |     static async getText(locator: Locator) {
  23 |         await locator.waitFor({ state: 'visible' });
  24 |         return await locator.textContent();
  25 |     }
  26 |      static async waitForVisible(locator:Locator){
  27 | 
  28 |         await locator.waitFor({
  29 |             state:'visible'
  30 |         });
  31 |     }
  32 |      static async selectOption(locator:Locator, value:string){
  33 |         await locator.waitFor({ state: 'visible' });
  34 |         await locator.selectOption({
  35 |             value:value});
  36 |         }
  37 | 
  38 |      static async scrollIntoElement(locator:Locator){
  39 |         await locator.waitFor({ state: 'visible' });
  40 |         await locator.scrollIntoViewIfNeeded();
  41 |     }
  42 | 
  43 |     static async overlayClick(locator: Locator) {
  44 |          await locator.waitFor({ state: 'visible' });
  45 |          await locator.scrollIntoViewIfNeeded();
  46 |     const page = locator.page();
  47 | 
  48 |     const overlay = page.locator('.ui-widget-overlay.ui-front');
  49 | 
  50 |     if (await overlay.count() > 0) {
  51 |         await overlay.waitFor({ state: 'hidden', timeout: 1000 }).catch(() => {});
  52 |     }
  53 | 
  54 |    
  55 |     
  56 |     await locator.click();
  57 | }
  58 | 
  59 |      
  60 |  static async EitherOrClick(locator:Locator, locator2:Locator){
  61 | 
  62 |     const success = locator;
  63 |     const error = locator2;
  64 | 
  65 | const result = await Promise.race([
  66 |   success.waitFor({ state: 'visible' }).then(() => 'success'),
  67 |   error.waitFor({ state: 'visible' }).then(() => 'error')
  68 | ]);
  69 | 
  70 | if (result === 'success') {
  71 |   console.log('Success flow');
  72 |   await locator.click();
  73 | } else {
  74 |   await locator2.click();
  75 | }
  76 | 
  77 |  }
  78 | 
  79 | }
```