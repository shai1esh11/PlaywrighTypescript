# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\login.spec.ts >> ACS Login Test @Regression
- Location: tests\smoke\login.spec.ts:31:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx", waiting until "load"

```

# Test source

```ts
  1   | //import { test } from '@playwright/test';
  2   | 
  3   | import { test, expect } from '../../src/fixtures/pages.fixture';
  4   | 
  5   | import { ACSLoginPage } 
  6   | from '../../src/pages/ACS/ACSLoginPage';
  7   | 
  8   | import { ACSCreateAWBPage }
  9   | from '../../src/pages/ACS/ACSCreateAWBPage';
  10  | 
  11  | import { ACSAwbListPage } 
  12  | from '../../src/pages/ACS/ACSAwbListPage';
  13  | 
  14  | 
  15  | import { config } 
  16  | from '../../src/config/config';
  17  | 
  18  | import { TestData } 
  19  | from '../../src/utils/TestData';
  20  | 
  21  | 
  22  | import users 
  23  | from '../../src/data/users.json';
  24  | 
  25  | import { testDataReader } from '../../src/utils/testDataReader';
  26  | import { allure } from 'allure-playwright';
  27  | 
  28  | 
  29  | 
  30  | 
  31  | test('ACS Login Test @Regression', async ({page, loginPage, createAWB,awbListPage})=>{
  32  | 
  33  | 
  34  | //const loginPage =
  35  | //new LoginPage(page);
  36  |  await allure.owner('Automation Team');
  37  | 
  38  | await allure.epic('ACS-Galaxy Integration');
  39  | 
  40  | await allure.feature('ACS Login');
  41  | 
  42  | 
  43  | 
  44  | 
> 45  | await page.goto(config.acsURL);
      |            ^ Error: page.goto: Test timeout of 30000ms exceeded.
  46  | 
  47  | 
  48  | const admin = TestData.getUserByRole('Admin');
  49  | 
  50  | console.log("Admin User : " + admin.username);
  51  | console.log("Admin Password : " + admin.password);
  52  | 
  53  | await loginPage.login(
  54  |       admin.username,
  55  |     admin.password
  56  | );
  57  | 
  58  | //await createAWB.createAWB();
  59  | 
  60  | //await awbListPage.completeAWBProcess();
  61  | });
  62  | 
  63  | 
  64  | 
  65  | 
  66  | test('Galaxy Login Test @Smoke', async ({page,loginPage,galaxyLoginPage}) => {
  67  | 
  68  | 
  69  |    // const loginPage =
  70  |    // new LoginPage(page);
  71  |   // await allure.step(
  72  |   //     'Login into ACS application',
  73  |   //     async () => {
  74  | 
  75  |   await allure.owner('Automation Team');
  76  | 
  77  | await allure.epic('ACS-Galaxy Integration');
  78  | 
  79  | await allure.feature('Galaxy Login');
  80  | 
  81  | 
  82  | 
  83  | //     await page.goto(config.acsURL);
  84  | // const manager = TestData.getUserByRole('Admin');
  85  | 
  86  | 
  87  | //     await loginPage.login(
  88  | //         manager.username,
  89  | //         manager.password
  90  | //     );
  91  | 
  92  |     await page.goto(config.galaxyURL);
  93  | 
  94  | const galaxyAdmin = TestData.getUserByRole('GalaxyAdmin');
  95  | await galaxyLoginPage.login(galaxyAdmin.username,galaxyAdmin.password);
  96  | 
  97  | 
  98  |  // });
  99  | 
  100 |  
  101 | });
```