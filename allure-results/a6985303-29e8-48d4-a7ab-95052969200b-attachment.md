# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:14:5

# Error details

```
Error: Error reading storage state from playwright/.auth/acs-admin-auth.json:
ENOENT: no such file or directory, open 'E:\Playwright ECOM\Github\PlaywrightPractice\playwright\.auth\acs-admin-auth.json'
```

# Test source

```ts
  1   | import { test, expect } from '../../src/fixtures/pages.fixture';
  2   | 
  3   | import { config } from '../../src/config/config';
  4   | import { TestData } from '../../src/utils/TestData';
  5   | import { testDataReader } from '../../src/utils/testDataReader';
  6   | import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
  7   | 
  8   | 
  9   | test.use({
  10  |   storageState: 'playwright/.auth/acs-auth.json'
  11  | });
  12  | 
  13  | 
  14  | test('BIAL AWB End to End Flow', async ({
  15  |   page,
  16  |   loginPage,
  17  |   createAWB,
  18  |   awbListPage,
  19  |   galaxyLoginPage,
  20  |   VCTAcceptancePage,
  21  |   browser
  22  | }) => {
  23  | 
  24  |   test.setTimeout(5 * 60 * 1000);
  25  | 
  26  | 
  27  |   // ==============================
  28  |   // ACS ADMIN - CREATE AWB
  29  |   // ==============================
> 30  | const acsContext = await browser.newContext({
      |                    ^ Error: Error reading storage state from playwright/.auth/acs-admin-auth.json:
  31  |     storageState: 'playwright/.auth/acs-admin-auth.json'
  32  |   });
  33  | 
  34  |   const acsPage = await acsContext.newPage();
  35  | 
  36  |   await acsPage.goto(config.acsHomeURL);
  37  | 
  38  |   console.log('ACS URL:', await page.url());
  39  | 
  40  |   await expect(page).not.toHaveURL(/Login/i);
  41  | 
  42  | 
  43  |   const awbData = testDataReader.getAWBData();
  44  |   const vehicleDetails = testDataReader.getVehicleAndDriverDetails();
  45  | 
  46  |   const awbNo = RandomDataGenerator.randomAWBNo();
  47  | 
  48  |   console.log('Generated AWB:', awbNo);
  49  | 
  50  | 
  51  |   await createAWB.createAWB(
  52  |     awbData,
  53  |     awbNo
  54  |   );
  55  | 
  56  | 
  57  |   await awbListPage.completeAWBProcess(
  58  |     vehicleDetails
  59  |   );
  60  | 
  61  | 
  62  |   const vehicleToken =
  63  |     await awbListPage.getVehicleToken();
  64  | 
  65  | 
  66  |   console.log('Vehicle Token:', vehicleToken);
  67  | 
  68  | 
  69  | 
  70  |   // ==============================
  71  |   // ACS ADMIN LOGOUT
  72  |   // ==============================
  73  | 
  74  |   await awbListPage.logout();
  75  | 
  76  |   await loginPage.verifyLoginPageDisplayed();
  77  | 
  78  | 
  79  | 
  80  |   // ==============================
  81  |   // GALAXY ADMIN - ACCEPT VCT
  82  |   // ==============================
  83  | 
  84  | 
  85  |   await page.goto(config.galaxyURL);
  86  | 
  87  | 
  88  |   const galaxyAdmin =
  89  |     TestData.getUserByRole('GalaxyAdmin');
  90  | 
  91  | 
  92  |   await galaxyLoginPage.login(
  93  |     galaxyAdmin.username,
  94  |     galaxyAdmin.password
  95  |   );
  96  | 
  97  | 
  98  |   await VCTAcceptancePage.acceptVCT(
  99  |     awbData,
  100 |     vehicleToken
  101 |   );
  102 | 
  103 | 
  104 |   console.log(
  105 |     `AWB ${awbNo} accepted successfully in Galaxy`
  106 |   );
  107 | 
  108 | 
  109 | });
```