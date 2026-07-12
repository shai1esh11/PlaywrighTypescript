# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\AWBFlow.spec.ts >> BIAL AWB End to End Flow
- Location: tests\e2e\AWBFlow.spec.ts:15:5

# Error details

```
Error: expect(page).not.toHaveURL(expected) failed

Expected pattern: not /Login/i
Received string: "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx#1000Export"
Timeout: 5000ms

Call log:
  - Expect "not toHaveURL" with timeout 5000ms
    13 × unexpected value "https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/Upliftlogin.aspx#1000Export"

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
  1   | import { test, expect } from '../../src/fixtures/pages.fixture';
  2   | 
  3   | import { config } from '../../src/config/config';
  4   | import { TestData } from '../../src/utils/TestData';
  5   | import { testDataReader } from '../../src/utils/testDataReader';
  6   | import { RandomDataGenerator } from '../../src/utils/RandomDataGenerator';
  7   | import { TestContext } from '../../src/utils/TestContext';
  8   | import { allure } from "allure-playwright";
  9   | 
  10  | test.use({
  11  |   storageState: 'playwright/.auth/acs-auth.json'
  12  | });
  13  | 
  14  | 
  15  | test('BIAL AWB End to End Flow', async ({
  16  |   page,
  17  |   createAWB,
  18  |   awbListPage,
  19  |   galaxyPage,
  20  |   galaxyLoginPage,
  21  |   VCTAcceptancePage
  22  | }) => {
  23  | 
  24  |   test.setTimeout(5 * 60 * 1000);
  25  | 
  26  | 
  27  |   // =====================================
  28  |   // ACS ADMIN - CREATE AWB
  29  |   // =====================================
  30  | 
  31  |   await page.goto(config.acsHomeURL);
  32  | 
  33  |   console.log('ACS URL:', await page.url());
  34  | 
> 35  |   await expect(page).not.toHaveURL(/Login/i);
      |                          ^ Error: expect(page).not.toHaveURL(expected) failed
  36  | 
  37  | 
  38  |   const awbData = testDataReader.getAWBData();
  39  | 
  40  |   const vehicleDetails =
  41  |     testDataReader.getVehicleAndDriverDetails();
  42  | 
  43  | 
  44  |   const awbNo =
  45  |     RandomDataGenerator.randomAWBNo();
  46  | 
  47  |     TestContext.setAWBNo(awbNo);
  48  | 
  49  | 
  50  |   console.log('Generated AWB:', awbNo);
  51  | await allure.parameter("AWB Number", awbNo);
  52  | 
  53  |   await createAWB.createAWB(
  54  |     awbData,
  55  |     awbNo
  56  |   );
  57  | 
  58  | 
  59  |   await awbListPage.completeAWBProcess(
  60  |     vehicleDetails
  61  |   );
  62  | 
  63  | 
  64  |   const vehicleToken =
  65  |     await awbListPage.getVehicleToken();
  66  |     TestContext.setVehicleToken(vehicleToken);
  67  | await allure.parameter("Vehicle Token", vehicleToken);
  68  | 
  69  |   console.log(
  70  |     'Vehicle Token:',
  71  |     vehicleToken
  72  |   );
  73  | 
  74  | 
  75  | 
  76  |   // =====================================
  77  |   // GALAXY ADMIN - ACCEPT VCT
  78  |   // (NEW CONTEXT)
  79  |   // =====================================
  80  | 
  81  | 
  82  |   await galaxyPage.goto(
  83  |     config.galaxyURL
  84  |   );
  85  | 
  86  | 
  87  |   const galaxyAdmin =
  88  |     TestData.getUserByRole('GalaxyAdmin');
  89  | 
  90  | 
  91  |   await galaxyLoginPage.login(
  92  |     galaxyAdmin.username,
  93  |     galaxyAdmin.password
  94  |   );
  95  | 
  96  | 
  97  |   await VCTAcceptancePage.acceptVCT(
  98  |     awbData,
  99  |     vehicleToken
  100 |   );
  101 | 
  102 | 
  103 |   console.log(
  104 |     `AWB ${awbNo} accepted successfully in Galaxy`
  105 |   );
  106 | 
  107 | 
  108 | 
  109 |   // =====================================
  110 |   // RETURN TO ACS ADMIN
  111 |   // SAME CONTEXT
  112 |   // =====================================
  113 | 
  114 | 
  115 |   await page.bringToFront();
  116 | 
  117 |   await page.reload();
  118 | 
  119 | 
  120 |   console.log(
  121 |     'Back to ACS:',
  122 |     await page.url()
  123 |   );
  124 | 
  125 | 
  126 |   // Later add Track & Trace verification here
  127 |   // await awbListPage.verifyTrackAndTrace(awbNo);
  128 | 
  129 | 
  130 | });
```