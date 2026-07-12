# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: smoke\CreateAWB.spec.ts >> BIAL Create AWB Test
- Location: tests\smoke\CreateAWB.spec.ts:33:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export
Call log:
  - navigating to "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | //import { test } from '@playwright/test';
  2  | 
  3  | import { test, expect } from '../../src/fixtures/pages.fixture';
  4  | 
  5  | 
  6  | import { ACSLoginPage } 
  7  | from '../../src/pages/ACS/ACSLoginPage';
  8  | 
  9  | import { ACSCreateAWBPage }
  10 | from '../../src/pages/ACS/ACSCreateAWBPage';
  11 | 
  12 | import { ACSAwbListPage } 
  13 | from '../../src/pages/ACS/ACSAwbListPage';
  14 | 
  15 | 
  16 | import { config } 
  17 | from '../../src/config/config';
  18 | 
  19 | import { TestData } 
  20 | from '../../src/utils/TestData';
  21 | 
  22 | 
  23 | import users 
  24 | from '../../src/data/users.json';
  25 | 
  26 | import { testDataReader } from '../../src/utils/testDataReader';
  27 | import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
  28 | import { GalaxyLoginPage } from '../../src/pages/Galaxy/GalaxyLoginPage';
  29 | import { VCTAcceptancePage } from '../../src/pages/Galaxy/VCTAcceptancePage';
  30 | 
  31 | test.use({ storageState: 'playwright/.auth/acs-auth.json' });
  32 | 
  33 | test('BIAL Create AWB Test', async ({page, loginPage, createAWB,awbListPage, galaxyLoginPage, VCTAcceptancePage})=>{
  34 | 
  35 | test.setTimeout(3 * 60 * 1000);
  36 | //const loginPage =
  37 | //new LoginPage(page);
  38 | 
  39 | 
  40 | 
  41 | //await page.goto(config.acsURL);
  42 | 
  43 | 
  44 | //const admin = TestData.getUserByRole('Admin');
  45 | 
  46 | //await loginPage.login(admin.username,admin.password);
  47 | 
> 48 | await page.goto("https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export");
     |            ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export
  49 | 
  50 | console.log(await page.url());
  51 | 
  52 | console.log(await page.title());
  53 |     
  54 | 
  55 | const awbData = testDataReader.getAWBData();
  56 | const vehicleDetails =  testDataReader.getVehicleAndDriverDetails();
  57 | 
  58 |  const awbNo = RandomDataGenerator.randomAWBNo();
  59 | 
  60 |  //   console.log("Generated AWB : " + awbNo);
  61 | await createAWB.createAWB(awbData, awbNo);
  62 | 
  63 | await awbListPage.completeAWBProcess( vehicleDetails);
  64 | const vehicleToken = await awbListPage.getVehicleToken();
  65 | 
  66 |        
  67 | await awbListPage.logout();
  68 | await loginPage.verifyLoginPageDisplayed();
  69 | 
  70 | await page.goto(config.galaxyURL);
  71 | 
  72 | const galaxyAdmin = TestData.getUserByRole('GalaxyAdmin');
  73 | await galaxyLoginPage.login(galaxyAdmin.username,galaxyAdmin.password);
  74 | 
  75 |     await VCTAcceptancePage.acceptVCT(awbData,vehicleToken);
  76 | 
  77 | 
  78 | });
  79 | 
  80 | 
  81 | 
```