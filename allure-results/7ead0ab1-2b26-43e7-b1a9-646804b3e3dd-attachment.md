# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\login.spec.ts >> Galaxy Login Test @Smoke
- Location: tests\smoke\login.spec.ts:66:5

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('textbox', { name: 'Please Enter User ID' }) to be visible

```

# Test source

```ts
  1  | import { Locator } from '@playwright/test';
  2  | 
  3  | export class BrowserActions {
  4  | 
  5  |     static async click(locator: Locator) {
  6  |         await locator.waitFor({ state: 'visible' });
  7  |         try{
  8  |             await locator.scrollIntoViewIfNeeded();
  9  |         }
  10 |         catch(error)
  11 |         {
  12 |             
  13 |         }
  14 |         
  15 |         await locator.click();
  16 |     }
  17 | 
  18 |     static async doubleClick(locator: Locator) {
  19 |         await locator.waitFor({ state: 'visible' });
  20 |         await locator.dblclick();
  21 |     }
  22 | 
  23 |     static async fill(locator: Locator, value: string) {
> 24 |         await locator.waitFor({ state: 'visible' });
     |                       ^ Error: locator.waitFor: Target page, context or browser has been closed
  25 |         await locator.scrollIntoViewIfNeeded();
  26 |         await locator.fill(value);
  27 |     }
  28 | 
  29 |     static async getText(locator: Locator) {
  30 |         await locator.waitFor({ state: 'visible' });
  31 |         return await locator.textContent();
  32 |     }
  33 |      static async waitForVisible(locator:Locator){
  34 | 
  35 |         await locator.waitFor({
  36 |             state:'visible'
  37 |         });
  38 |     }
  39 |      static async selectOption(locator:Locator, value:string){
  40 |         await locator.waitFor({ state: 'visible' });
  41 |         await locator.selectOption({
  42 |             value:value});
  43 |         }
  44 | 
  45 |      static async scrollIntoElement(locator:Locator){
  46 |         await locator.waitFor({ state: 'visible' });
  47 |         await locator.scrollIntoViewIfNeeded();
  48 |     }
  49 | 
  50 |     static async overlayClick(locator: Locator) {
  51 |          await locator.waitFor({ state: 'visible' });
  52 |          await locator.scrollIntoViewIfNeeded();
  53 |     const page = locator.page();
  54 | 
  55 |     const overlay = page.locator('.ui-widget-overlay.ui-front');
  56 | 
  57 |     if (await overlay.count() > 0) {
  58 |         await overlay.waitFor({ state: 'hidden', timeout: 1000 }).catch(() => {});
  59 |     }
  60 | 
  61 |    
  62 |     
  63 |     await locator.click();
  64 | }
  65 | 
  66 |      
  67 |  static async EitherOrClick(locator:Locator, locator2:Locator){
  68 | 
  69 |     const success = locator;
  70 |     const error = locator2;
  71 | 
  72 | const result = await Promise.race([
  73 |   success.waitFor({ state: 'visible' }).then(() => 'success'),
  74 |   error.waitFor({ state: 'visible' }).then(() => 'error')
  75 | ]);
  76 | 
  77 | if (result === 'success') {
  78 |   console.log('Success flow');
  79 |   await locator.click();
  80 | } else {
  81 |   await locator2.click();
  82 | }
  83 | 
  84 |  }
  85 | 
  86 | }
```